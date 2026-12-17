// Contact form rules and delivery. No Astro or Cloudflare imports, so tests can call it directly.

export const topics = {
  exec: 'Executive opportunity',
  speaking: 'Speaking invitation',
  collab: 'Professional collaboration',
  other: 'Other',
} as const;

export const limits = { firstName: 100, lastName: 100, email: 254, company: 200, message: 5000 } as const;

export type FieldErrors = Partial<Record<'firstName' | 'lastName' | 'email' | 'company' | 'topic' | 'message', string>>;

export interface Enquiry {
  firstName: string;
  lastName: string;
  email: string;
  company: string;
  topic: keyof typeof topics;
  message: string;
}

export interface ContactEnv {
  CONTACT_LIMITER?: { limit: (options: { key: string }) => Promise<{ success: boolean }> };
  TURNSTILE_SECRET_KEY?: string;
  RESEND_API_KEY?: string;
  CONTACT_TO_EMAIL?: string;
  CONTACT_FROM_EMAIL?: string;
}

export interface ContactResult {
  status: number;
  body: { ok: true } | { ok: false; error: 'invalid' | 'spam' | 'rate' | 'delivery' | 'request'; errors?: FieldErrors };
}

const fail = (status: number, error: 'spam' | 'rate' | 'delivery' | 'request'): ContactResult => ({ status, body: { ok: false, error } });

export function validate(input: Record<string, unknown>): { enquiry: Enquiry; errors: FieldErrors } {
  const text = (key: string) => (typeof input[key] === 'string' ? (input[key] as string).trim() : '');
  // One-line fields reach the email subject and headers, so control characters are removed.
  const line = (key: string) => text(key).replace(/[\u0000-\u001f\u007f]+/g, ' ');

  const enquiry = {
    firstName: line('firstName'),
    lastName: line('lastName'),
    email: line('email'),
    company: line('company'),
    topic: line('topic') as Enquiry['topic'],
    message: text('message'),
  };
  const errors: FieldErrors = {};
  if (!enquiry.firstName) errors.firstName = 'Enter your first name.';
  if (!enquiry.lastName) errors.lastName = 'Enter your last name.';
  if (!/^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]+$/.test(enquiry.email)) errors.email = 'Enter a valid email address.';
  if (!Object.hasOwn(topics, enquiry.topic)) errors.topic = 'Choose what your message is about.';
  if (!enquiry.message) errors.message = 'Enter your message.';
  for (const [key, max] of Object.entries(limits) as [keyof typeof limits, number][]) {
    if (enquiry[key].length > max) errors[key] = `Use ${max} characters or fewer.`;
  }
  return { enquiry, errors };
}

/** Checks run cheapest first. `fetcher` is replaced in tests. */
export async function handleContact(
  input: Record<string, unknown>,
  ip: string,
  env: ContactEnv,
  fetcher: typeof fetch = fetch,
): Promise<ContactResult> {
  // Honeypot: people never see this field. Answer as if it worked and send nothing.
  if (input.website) return { status: 200, body: { ok: true } };

  if (env.CONTACT_LIMITER && !(await env.CONTACT_LIMITER.limit({ key: ip })).success) return fail(429, 'rate');

  const { enquiry, errors } = validate(input);
  if (Object.keys(errors).length > 0) return { status: 422, body: { ok: false, error: 'invalid', errors } };

  const { TURNSTILE_SECRET_KEY, RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL } = env;
  if (!TURNSTILE_SECRET_KEY || !RESEND_API_KEY || !CONTACT_TO_EMAIL || !CONTACT_FROM_EMAIL) {
    console.error('Contact form is not configured: a secret is missing. See docs/cloudflare-setup.md.');
    return fail(503, 'delivery');
  }

  const token = input['cf-turnstile-response'];
  if (typeof token !== 'string' || !token) return fail(400, 'spam');

  try {
    // The widget's own hostname list in Cloudflare limits where tokens can be issued.
    const check = await fetcher('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ secret: TURNSTILE_SECRET_KEY, response: token, remoteip: ip }),
    });
    const { success } = (await check.json()) as { success?: boolean };
    if (success !== true) return fail(400, 'spam');

    const sent = await fetcher('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        'Content-Type': 'application/json',
        'Idempotency-Key': crypto.randomUUID(),
      },
      body: JSON.stringify({
        from: CONTACT_FROM_EMAIL,
        to: [CONTACT_TO_EMAIL],
        reply_to: enquiry.email,
        subject: `[Website] ${topics[enquiry.topic]}: ${enquiry.firstName} ${enquiry.lastName}`,
        text: [
          `Name: ${enquiry.firstName} ${enquiry.lastName}`,
          `Email: ${enquiry.email}`,
          `Company: ${enquiry.company || '-'}`,
          `About: ${topics[enquiry.topic]}`,
          '',
          enquiry.message,
        ].join('\n'),
      }),
    });
    if (!sent.ok) {
      console.error(`Contact email was not accepted: Resend returned ${sent.status}`);
      return fail(502, 'delivery');
    }
    return { status: 200, body: { ok: true } };
  } catch (error) {
    console.error('Contact form request failed', error instanceof Error ? error.message : 'unknown error');
    return fail(502, 'delivery');
  }
}
