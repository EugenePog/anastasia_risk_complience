import { expect, test } from '@playwright/test';
import { handleContact, validate, type ContactEnv } from '../src/lib/contact';

test.beforeEach(({}, info) => test.skip(info.project.name !== 'desktop', 'no browser involved'));

const input = {
  name: 'Ada Lovelace', email: 'ada@example.com', company: '', topic: 'speaking',
  message: 'Hello', website: '', 'cf-turnstile-response': 'token',
};
const env: ContactEnv = {
  TURNSTILE_SECRET_KEY: 'ts', RESEND_API_KEY: 'rs', CONTACT_TO_EMAIL: 'owner@example.com', CONTACT_FROM_EMAIL: 'Website <site@example.com>',
};

function services({ human = true, mailStatus = 200 } = {}) {
  const calls: { url: string; body: any }[] = [];
  const fetcher = (async (url: string, init: RequestInit) => {
    calls.push({ url, body: JSON.parse(init.body as string) });
    return url.includes('siteverify') ? Response.json({ success: human }) : Response.json({}, { status: mailStatus });
  }) as unknown as typeof fetch;
  return { calls, fetcher };
}

test('a valid message is sent with Reply-To set to the visitor', async () => {
  const { calls, fetcher } = services();
  expect(await handleContact(input, '1.2.3.4', env, fetcher)).toEqual({ status: 200, body: { ok: true } });
  expect(calls).toHaveLength(2);
  expect(calls[1].body).toMatchObject({
    to: ['owner@example.com'], reply_to: 'ada@example.com', subject: '[Website] Speaking invitations: Ada Lovelace',
  });
});

test('success is never reported when the mail service refuses', async () => {
  const { fetcher } = services({ mailStatus: 500 });
  expect((await handleContact(input, 'ip', env, fetcher)).status).toBe(502);
});

test('a failed or missing spam check sends nothing', async () => {
  const { calls, fetcher } = services({ human: false });
  expect((await handleContact(input, 'ip', env, fetcher)).status).toBe(400);
  expect((await handleContact({ ...input, 'cf-turnstile-response': '' }, 'ip', env, fetcher)).status).toBe(400);
  expect(calls.filter((call) => call.url.includes('resend'))).toHaveLength(0);
});

test('the honeypot looks successful and sends nothing', async () => {
  const { calls, fetcher } = services();
  expect((await handleContact({ ...input, website: 'spam' }, 'ip', env, fetcher)).status).toBe(200);
  expect(calls).toHaveLength(0);
});

test('rate limit and missing configuration fail closed', async () => {
  const { calls, fetcher } = services();
  const limited = { ...env, CONTACT_LIMITER: { limit: async () => ({ success: false }) } };
  expect((await handleContact(input, 'ip', limited, fetcher)).status).toBe(429);
  expect((await handleContact(input, 'ip', {}, fetcher)).status).toBe(503);
  expect(calls).toHaveLength(0);
});

test('event details are sent for speaking invitations only', async () => {
  const { calls, fetcher } = services();
  const event = { ...input, eventName: 'Risk Forum', eventDate: 'May 2027' };
  await handleContact(event, 'ip', env, fetcher);
  await handleContact({ ...event, topic: 'exec' }, 'ip', env, fetcher);
  const [speaking, exec] = calls.filter((call) => call.url.includes('resend')).map((call) => call.body.text);
  expect(speaking).toContain('Event name: Risk Forum\nEvent date: May 2027');
  expect(speaking).not.toContain('Format:');
  expect(exec).not.toContain('Risk Forum');
  expect(validate({ ...event, eventName: 'x'.repeat(201) }).errors).toHaveProperty('eventName');
});

test('validation', () => {
  expect(Object.keys(validate({}).errors).sort()).toEqual(['email', 'message', 'name', 'topic']);
  expect(validate({ ...input, email: 'nope' }).errors).toHaveProperty('email');
  expect(validate({ ...input, topic: 'constructor' }).errors).toHaveProperty('topic');
  expect(validate({ ...input, message: 'x'.repeat(5001) }).errors).toHaveProperty('message');
  expect(validate({ ...input, name: 'Ada\r\nBcc: x@y.z' }).enquiry.name).toBe('Ada Bcc: x@y.z');
});
