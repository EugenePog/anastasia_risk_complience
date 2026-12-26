import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

const cases = [
  'responsible-ai-customer-service', 'payment-fraud-prevention', 'risk-function-from-scratch', 'integrated-second-line',
  'b2b-integration', 'financial-crime-governance', 'digital-deal-approval', 'regional-legal-governance',
];
const routes = [
  '/', '/leadership', ...cases.map((slug) => `/leadership/${slug}`), '/expertise', '/about', '/speaking',
  '/insights', '/insights/{first article}', '/contact',
];
const menu = ['Home', 'Leadership & Impact', 'Expertise', 'About', 'Speaking', 'Insights', 'Contact'];

async function openMenu(page: Page) {
  const toggle = page.getByRole('button', { name: 'Menu' });
  if (await toggle.isVisible()) await toggle.click();
}

async function fill(page: Page) {
  await page.getByRole('radio', { name: 'Executive opportunities' }).check();
  await page.getByLabel('Name (required)', { exact: true }).fill('Ada Lovelace');
  await page.getByLabel('Work email').fill('ada@example.com');
  await page.getByLabel('Message').fill('Hello there');
}

for (const route of routes) {
  test(`${route}: one h1, metadata, no overflow, no console errors, accessible`, async ({ page }) => {
    const errors: string[] = [];
    page.on('console', (message) => message.type() === 'error' && errors.push(message.text()));
    page.on('pageerror', (error) => errors.push(error.message));
    let path = route;
    if (route.includes('{')) {
      await page.goto('/insights');
      path = (await page.locator('[data-category] a').first().getAttribute('href'))!;
    }
    await page.goto(path);
    await expect(page.locator('h1')).toHaveCount(1);
    expect((await page.title()).length).toBeLessThan(61);
    const description = await page.locator('meta[name=description]').getAttribute('content');
    expect(description!.length).toBeLessThan(route.startsWith('/insights/') ? 201 : route === '/' ? 230 : 156);
    await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', `https://example.com${path}`);
    const { violations } = await new AxeBuilder({ page }).analyze();
    expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(' | ')}`)).toEqual([]);
    for (const width of [page.viewportSize()!.width, 1024, 360, 320]) {
      await page.setViewportSize({ width, height: 800 });
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
    }
    expect(errors).toEqual([]);
  });
}

test('menu opens the page of the same name and marks it as current', async ({ page }) => {
  for (const label of menu) {
    await page.goto(label === 'Contact' ? '/' : '/contact');
    await openMenu(page);
    await expect(page.locator('#menu a')).toHaveText(menu);
    await page.locator('#menu').getByRole('link', { name: label, exact: true }).click();
    if (label === 'Home') await expect(page).toHaveURL('/');
    else await expect(page.locator('h1')).toHaveText(new RegExp(`^${label}`));
    await expect(page.locator('#menu a[aria-current]')).toHaveText(label);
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

test('home: hero actions, evidence, flagship cases and old deep links', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('link', { name: 'Explore my leadership impact' })).toHaveAttribute('href', '/leadership');
  await expect(page.getByRole('link', { name: 'Invite me to speak' })).toHaveAttribute('href', '/speaking');
  await expect(page.locator('.metrics a')).toHaveCount(6);
  await expect(page.locator('#impact .case .eyebrow')).toContainText(['Booking.com', 'Booking.com', 'SberMarket', 'Mercedes-Benz Bank']);
  await expect(page.locator('#expertise article')).toHaveCount(6);
  for (const id of ['impact', 'expertise', 'about', 'experience', 'speaking']) await expect(page.locator(`#${id}`)).toHaveCount(1);
});

test('leadership: current role first, four flagships, three more cases, eight initiatives', async ({ page }) => {
  await page.goto('/leadership');
  await expect(page.locator('h2').first()).toHaveText('Leading Risk Governance Through Global Business Integration');
  await expect(page.locator('.current')).toContainText('Status: Ongoing strategic initiative');
  await expect(page.getByRole('link', { name: 'Explore the integration case' })).toHaveAttribute('href', '/leadership/b2b-integration');
  await expect(page.locator('#flagship .case')).toHaveCount(4);
  await expect(page.locator('.case')).toHaveCount(7);
  await expect(page.locator('.initiative')).toHaveCount(8);
});

test('leadership: three contact paths', async ({ page }) => {
  await page.goto('/leadership');
  for (const [name, href] of [
    ['Discuss executive opportunities', '/contact?type=exec'],
    ['Explore speaking topics', '/speaking'],
    ['Discuss a collaboration', '/contact?type=collab'],
  ]) await expect(page.locator('.cta').getByRole('link', { name })).toHaveAttribute('href', href);
});

test('leadership: initiative links open the exact section of a case', async ({ page }) => {
  await page.goto('/leadership');
  const links = await page.locator('.initiative .links a').evaluateAll((all) => all.map((link) => link.getAttribute('href')!));
  expect(links).toHaveLength(6);
  for (const href of links) {
    await page.goto(href);
    await expect(page.locator(`#${href.split('#')[1]} h2`)).toBeInViewport();
    await expect(page.getByRole('link', { name: 'Back to leadership' })).toHaveAttribute('href', '/leadership');
  }
});

test('about: portrait and credentials', async ({ page }) => {
  await page.goto('/about');
  await expect(page.getByAltText('Portrait of Anastasiia Kurdiukova')).toBeInViewport();
  await expect(page.getByText('Certified Internal Auditor')).toBeVisible();
});

test('speaking: six topics with takeaways', async ({ page }) => {
  await page.goto('/speaking');
  await expect(page.locator('.talk')).toHaveCount(6);
  for (const talk of await page.locator('.talk').all()) expect(await talk.locator('li').count()).toBeGreaterThan(1);
});

test('every internal link and anchor works, and the experience figure is the same everywhere', async ({ page, request }, info) => {
  test.skip(info.project.name !== 'desktop', 'same markup at every width');
  const seen = new Set(['/']);
  const years = new Set<string>();
  for (const path of seen) {
    const response = await request.get(path);
    expect(response.status(), path).toBe(200);
    await page.setContent(await response.text());
    const text = (await page.locator('body').innerText()) + (await page.locator('meta[name=description]').getAttribute('content'));
    for (const [, figure] of text.matchAll(/(\d+\+?)\s+years/gi)) years.add(figure);
    for (const href of await page.locator('a[href]').evaluateAll((links) => links.map((link) => link.getAttribute('href')!))) {
      if (href.startsWith('/')) seen.add(href.split(/[?#]/)[0]);
      const [target, id] = href.split('#');
      if (id && target.startsWith('/')) expect(await (await request.get(target)).text(), href).toContain(`id="${id}"`);
    }
  }
  expect(seen.size).toBeGreaterThan(15);
  expect([...years]).toEqual(['18+']);
});

test('Instagram links open the current account', async ({ page }) => {
  for (const path of ['/', '/about', '/insights', '/contact']) {
    await page.goto(path);
    const links = await page.locator('a[href*="instagram.com"]').evaluateAll((all) => all.map((link) => link.getAttribute('href')));
    expect(new Set(links)).toEqual(new Set(['https://www.instagram.com/pro_compliance_blog/']));
    expect(await page.locator('body').innerText()).not.toMatch(/@pro_compliance(?!_blog)/);
  }
});

test('old blog addresses redirect to insights', async ({ request }) => {
  for (const [from, to] of [['/blog', '/insights'], ['/blog/some-article', '/insights/some-article']]) {
    const response = await request.get(from, { maxRedirects: 0 });
    expect(response.status()).toBe(301);
    expect(response.headers().location).toMatch(new RegExp(`${to}$`));
  }
});

test('insights: topic filter works from the keyboard', async ({ page }) => {
  await page.goto('/insights');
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

test('contact: links preselect the enquiry, and event fields show for speaking only', async ({ page }) => {
  await page.goto('/contact');
  await expect(page.locator('input[name=topic]:checked')).toHaveCount(0);
  await expect(page.locator('#event')).toBeHidden();
  for (const [query, value] of [['type=speaking', 'speaking'], ['topic=speaking', 'speaking'], ['type=exec', 'exec'], ['type=collab', 'collab']]) {
    await page.goto(`/contact?${query}`);
    await expect(page.locator('input[name=topic]:checked')).toHaveValue(value);
    await expect(page.locator('#event')).toBeVisible({ visible: value === 'speaking' });
  }
});

test('contact: invalid input is explained, kept and accessible', async ({ page }) => {
  await page.goto('/contact');
  await page.getByLabel('Name (required)', { exact: true }).fill('Ada');
  await page.getByLabel('Work email').fill('not-an-email');
  await page.getByRole('button', { name: 'Send message' }).click();
  await expect(page.locator('#invalid')).toBeFocused();
  await expect(page.locator('#email-error')).toHaveText('Enter a valid email address.');
  await expect(page.getByLabel('Name (required)', { exact: true })).toHaveValue('Ada');
  await page.locator('#invalid a').first().click();
  await expect(page.getByRole('radio').first()).toBeFocused();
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
  for (const path of ['contact', 'leadership', 'speaking', 'insights']) expect(sitemap).toContain(`/${path}</loc>`);
  expect(sitemap).not.toMatch(/keystatic|\/api\//);
  expect(await (await request.get('/robots.txt')).text()).toContain('Disallow: /keystatic');
  expect((await request.get('/no-such-page')).status()).toBe(404);
});
