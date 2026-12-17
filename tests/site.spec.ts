import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

const routes = ['/', '/blog', '/blog/{first own article}', '/contact'];
const menu = ['Home', 'Leadership & Impact', 'Expertise', 'About', 'Blog', 'Contact'];

async function openMenu(page: Page) {
  const toggle = page.getByRole('button', { name: 'Menu' });
  if (await toggle.isVisible()) await toggle.click();
}

async function fill(page: Page) {
  await page.getByLabel('First name').fill('Ada');
  await page.getByLabel('Last name').fill('Lovelace');
  await page.getByLabel('Email address').fill('ada@example.com');
  await page.getByLabel('What are you getting in touch about?').selectOption('exec');
  await page.getByLabel('Message').fill('Hello there');
}

for (const route of routes) {
  test(`${route}: one h1, metadata, no overflow, no console errors, accessible`, async ({ page }) => {
    const errors: string[] = [];
    page.on('console', (message) => message.type() === 'error' && errors.push(message.text()));
    page.on('pageerror', (error) => errors.push(error.message));
    let path = route;
    if (route.includes('{')) {
      await page.goto('/blog');
      const own = page.locator('[data-category] a[href^="/blog/"]').first();
      test.skip((await own.count()) === 0, 'every article is on LinkedIn');
      path = (await own.getAttribute('href'))!;
    }
    await page.goto(path);
    await expect(page.locator('h1')).toHaveCount(1);
    expect((await page.title()).length).toBeLessThan(61);
    const description = await page.locator('meta[name=description]').getAttribute('content');
    expect(description!.length).toBeLessThan(route.startsWith('/blog/') ? 201 : 156);
    await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', `https://example.com${path}`);
    const { violations } = await new AxeBuilder({ page }).analyze();
    expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(' | ')}`)).toEqual([]);
    for (const width of [page.viewportSize()!.width, 320]) {
      await page.setViewportSize({ width, height: 800 });
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
    }
    expect(errors).toEqual([]);
  });
}

test('menu labels lead to headings with the same name, from a subpage', async ({ page }) => {
  for (const label of menu) {
    await page.goto('/contact');
    await openMenu(page);
    await expect(page.locator('#menu a')).toHaveText(menu);
    await page.locator('#menu').getByRole('link', { name: label, exact: true }).click();
    if (label === 'Home') await expect(page).toHaveURL('/');
    else await expect(page.getByRole('heading', { name: label, exact: true }).first()).toBeInViewport();
  }
});

test('compact menu: aria-expanded, Escape and focus', async ({ page }) => {
  await page.goto('/');
  const toggle = page.getByRole('button', { name: 'Menu' });
  test.skip(!(await toggle.isVisible()), 'full menu at this width');
  await expect(page.locator('#menu')).toBeHidden();
  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');
  await page.keyboard.press('Escape');
  await expect(page.locator('#menu')).toBeHidden();
  await expect(toggle).toBeFocused();
});

test('home: hero actions, featured cases and deep links', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('link', { name: 'View leadership & impact' })).toHaveAttribute('href', '/#impact');
  await expect(page.locator('main').getByRole('link', { name: 'Get in touch' }).first()).toHaveAttribute('href', '/contact');
  await expect(page.locator('.case')).toHaveCount(3);
  await expect(page.locator('.case .eyebrow')).toContainText(['Booking.com', 'SberMarket', 'Mercedes-Benz Bank']);
  for (const id of ['impact', 'expertise', 'about', 'experience', 'speaking']) await expect(page.locator(`#${id}`)).toHaveCount(1);
  await expect(page.getByRole('link', { name: 'Speaking enquiry' })).toHaveAttribute('href', '/contact?topic=speaking');
});

test('blog: series first, filter, destinations', async ({ page, request }) => {
  await page.goto('/blog');
  await expect(page.locator('.group h2').first()).toHaveText('AI Risk Series');
  const cards = page.locator('[data-category] a');
  for (const card of await cards.all()) {
    const href = (await card.getAttribute('href'))!;
    if (href.startsWith('https://')) await expect(card).toContainText('↗');
    else expect((await request.get(href)).status()).toBe(200);
  }
  const filter = page.locator('#filters button').nth(2);
  test.skip((await filter.count()) === 0, 'only one topic so far');
  const topic = (await filter.getAttribute('data-topic'))!;
  await filter.focus();
  await page.keyboard.press('Enter');
  await expect(filter).toHaveAttribute('aria-pressed', 'true');
  for (const card of await page.locator('[data-category]:visible').all()) {
    await expect(card).toHaveAttribute('data-category', topic);
  }
});

test('contact: speaking link preselects the topic and shows the hint', async ({ page }) => {
  await page.goto('/contact');
  await expect(page.locator('#speaking-hint')).toBeHidden();
  await page.goto('/contact?topic=speaking');
  await expect(page.getByLabel('What are you getting in touch about?')).toHaveValue('speaking');
  await expect(page.locator('#speaking-hint')).toBeVisible();
});

test('contact: invalid input is explained, kept and accessible', async ({ page }) => {
  await page.goto('/contact');
  await page.getByLabel('First name').fill('Ada');
  await page.getByLabel('Email address').fill('not-an-email');
  await page.getByRole('button', { name: 'Send message' }).click();
  await expect(page.locator('#invalid')).toBeFocused();
  await expect(page.locator('#email-error')).toHaveText('Enter a valid email address.');
  await expect(page.getByLabel('First name')).toHaveValue('Ada');
  const { violations } = await new AxeBuilder({ page }).analyze();
  expect(violations.map((v) => v.id)).toEqual([]);
});

test('contact: success only after the server accepts', async ({ page }) => {
  await page.route('**/api/contact', (route) => route.fulfill({ json: { ok: true } }));
  await page.goto('/contact');
  await fill(page);
  await page.getByRole('button', { name: 'Send message' }).click();
  await expect(page.getByText('Thank you for getting in touch. Your message has been sent.')).toBeVisible();
});

test('contact: rate limit message', async ({ page }) => {
  await page.route('**/api/contact', (route) => route.fulfill({ status: 429, json: { ok: false, error: 'rate' } }));
  await page.goto('/contact');
  await fill(page);
  await page.getByRole('button', { name: 'Send message' }).click();
  await expect(page.locator('#failed')).toContainText('Too many messages');
});

test('contact: delivery failure from the real endpoint keeps the text', async ({ page }) => {
  // Nothing is configured in this build, so the endpoint must refuse rather than pretend.
  await page.goto('/contact');
  await fill(page);
  await page.getByRole('button', { name: 'Send message' }).click();
  await expect(page.locator('#failed')).toBeFocused();
  await expect(page.locator('#failed')).toContainText('couldn’t be sent');
  await expect(page.getByLabel('Message')).toHaveValue('Hello there');
});

test('contact endpoint: rejects bad requests', async ({ request }) => {
  const headers = { 'Content-Type': 'application/json' };
  expect((await request.get('/api/contact')).status()).toBe(405);
  expect((await request.post('/api/contact', { headers, data: '{' })).status()).toBe(400);
});

test('headers, sitemap, robots and 404', async ({ request }) => {
  const home = await request.get('/');
  expect(home.headers()['content-security-policy']).toContain("default-src 'self'");
  const sitemap = await (await request.get('/sitemap-0.xml')).text();
  expect(sitemap).toContain('/contact</loc>');
  expect(sitemap).not.toMatch(/keystatic|\/api\//);
  expect(await (await request.get('/robots.txt')).text()).toContain('Disallow: /keystatic');
  expect((await request.get('/no-such-page')).status()).toBe(404);
});
