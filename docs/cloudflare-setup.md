# Cloudflare setup, free tier

Goal: merging a branch into `main` on GitHub tests the site and publishes it. Checked against the official docs on 16 December 2026. Cloudflare sometimes renames dashboard items; the page links below stay valid.

Click-by-click version with checks after each step: [Cloudflare setup, step by step](https://claude.ai/artifact/G1vLz5fchnUHUC1oLCzpbx).

## What it costs
| Service | Free allowance | This site's use |
|---|---|---|
| Cloudflare Workers Free | Static pages: free and unlimited. Worker requests: 100,000 a day, 10 ms CPU each | Only the contact form, the editor and unknown URLs run the Worker |
| Turnstile (spam check) | 20 widgets, unlimited checks | 1 widget |
| Cloudflare DNS, HTTPS, Web Analytics | Free | 1 domain |
| Resend (sends the contact emails) | 100 emails a day, 3,000 a month, 3 domains | A few a week |
| GitHub Actions | Free for public repos, monthly free minutes for private ones | A few minutes per change |
| **Domain name** | **Not free**: yearly fee to a registrar | 1 domain |

Stay on **Workers Free**; the site does not need the $5 Workers Paid plan. On Free, going over the limit stops requests until the next day and does not create a bill.

## Part A. Get the site online (about 15 minutes, no domain needed)

### 1. Cloudflare account
1. Sign up at <https://dash.cloudflare.com/sign-up>, confirm the email address and turn on two-factor authentication.
2. Open [Workers & Pages](https://dash.cloudflare.com/?to=/:account/workers-and-pages). If asked, choose your `workers.dev` subdomain (for example `kurdiukova`) and the Free plan. It becomes part of the temporary address.
3. Copy the **Account ID** shown on that page.

Do **not** connect the GitHub repository in Cloudflare ("Import a repository"). GitHub Actions does the publishing, and both together would publish twice.

### 2. API token for GitHub
1. Open [Account API tokens](https://dash.cloudflare.com/?to=/:account/api-tokens) and select **Create Token**.
2. Choose the **Edit Cloudflare Workers** template.
3. Limit it to your one account. For zones, choose all zones in that account, or the site's domain if it is already there.
4. Create it and copy the token. It is shown once.

### 3. Give both values to GitHub
In the GitHub repository: **Settings → Secrets and variables → Actions → Secrets → New repository secret**.

| Secret | Value |
|---|---|
| `CLOUDFLARE_ACCOUNT_ID` | Account ID from step 1 |
| `CLOUDFLARE_API_TOKEN` | Token from step 2 |

### 4. Publish
Push the project to `main` (or merge a branch into it) and watch the **Actions** tab. The first run creates the Worker `anastasiia-portfolio`. The address is `https://anastasiia-portfolio.<your-subdomain>.workers.dev`.

If the two secrets were missing, the run still passes but shows a "Not deployed" warning. Add them and choose **Re-run all jobs**.

Search engines are told not to index `workers.dev` addresses, so it is safe to review there. The address is still public to anyone who has it.

To block merges that fail the tests: **Settings → Rules → Rulesets**, require the `site` check on `main`. If the online editor (part D) is used, let its GitHub App bypass the rule, because the editor saves straight to `main`.

## Part B. Contact form

Until this part is done, the form answers "Your message couldn't be sent" and points to LinkedIn. It never pretends that a message was sent.

### 5. Turnstile
1. Open [Turnstile](https://dash.cloudflare.com/?to=/:account/turnstile) and select **Add widget**.
2. Hostnames: `anastasiia-portfolio.<your-subdomain>.workers.dev`, and later the real domain. Mode: **Managed**. No pre-clearance.
3. Copy the **site key** (public) and the **secret key**.
4. In GitHub: **Settings → Secrets and variables → Actions → Variables → New repository variable**: `PUBLIC_TURNSTILE_SITE_KEY` = the site key.

### 6. Resend
1. Sign up at <https://resend.com>.
2. With a domain (after part C): **Domains → Add domain**, for example `send.yourdomain.com`, then **Sign in to Cloudflare** to add the DNS records automatically.
3. Without a domain yet: use the test sender `onboarding@resend.dev`. It can only deliver to the email address of your own Resend account.
4. **API Keys → Create**: permission **Sending access**, limited to that domain when there is one.

### 7. Secrets on the Worker
In [Workers & Pages](https://dash.cloudflare.com/?to=/:account/workers-and-pages) open `anastasiia-portfolio` → **Settings → Variables and Secrets → Add**. Choose type **Secret** for all four. Deploys keep secrets, but remove plain-text variables.

| Secret | Value |
|---|---|
| `TURNSTILE_SECRET_KEY` | Secret key from step 5 |
| `RESEND_API_KEY` | Key from step 6 |
| `CONTACT_TO_EMAIL` | Inbox that receives the messages **[Confirm]** |
| `CONTACT_FROM_EMAIL` | `Website <contact@send.yourdomain.com>`, or `onboarding@resend.dev` for a test |

Then re-run the last workflow in GitHub → Actions, so the site key is built into the page. Send yourself a test message and reply to it: the reply must go to the address typed in the form.

## Part C. Domain

1. **Choose the domain [Confirm].** The requirements name `anastasiia-kurdiukova-risk-compliance-leader.com`; the design brief notes a shorter option. Check the spelling "Anastasiia" with two i's.
2. **Buy it or move it.**
   - New: [Cloudflare Registrar](https://dash.cloudflare.com/?to=/:account/domains/register) puts it straight into the account.
   - Bought elsewhere: in the dashboard add the domain, choose the **Free** plan, then set the two Cloudflare nameservers at your registrar. Wait until it is **Active**.
3. **Connect it.** In GitHub add the repository variable `SITE_DOMAIN` with only the name, such as `yourdomain.com`, and re-run the workflow. The deploy attaches the domain, DNS and HTTPS, and uses it in canonical links and the sitemap. If the API token was limited to certain zones, add this domain to it first. The deploy fails if the domain already has a CNAME record on the same name; delete that record and re-run.
4. **www.** Add a DNS record: type `AAAA`, name `www`, content `100::`, proxied. Then **Rules → Redirect Rules → Redirect from WWW to root** template, and turn on **SSL/TLS → Edge Certificates → Always Use HTTPS**.
5. **Update Turnstile:** add the domain to the widget's hostnames.
6. **Update Resend:** verify the domain (step 6) and change `CONTACT_FROM_EMAIL`.
7. Optional: [Web Analytics](https://dash.cloudflare.com/?to=/:account/web-analytics) → **Add a site**. It uses no cookies and the site's security policy already allows it.

## Part D. Online editor for Anastasiia (optional)

`npm run cms` already gives an editor on a computer that has the project. To let her edit in the browser at `https://yourdomain.com/keystatic`, do this once the domain works. She needs a GitHub account with write access to the repository.

1. Create a GitHub App at <https://github.com/settings/apps/new>:
   - Homepage URL: `https://yourdomain.com/keystatic`
   - Callback URL: `https://yourdomain.com/api/keystatic/github/oauth/callback`
   - Keep **Expire user authorization tokens** on. Turn on **Request user authorization (OAuth) during installation**. Turn **Webhook** off.
   - Repository permissions: **Contents: Read and write**, **Metadata: Read-only**, **Pull requests: Read-only**.
   - Where can it be installed: **Any account**, so that Anastasiia can sign in with hers.
2. Generate a client secret, then use **Install App** to install it on this repository only.
3. Add three more secrets to the Worker, as in step 7: `KEYSTATIC_GITHUB_CLIENT_ID`, `KEYSTATIC_GITHUB_CLIENT_SECRET`, and `KEYSTATIC_SECRET` (a long random value, for example from `openssl rand -hex 32`).
4. In GitHub add the repository variable `PUBLIC_KEYSTATIC_GITHUB_APP_SLUG` with the name at the end of the app's public link (`github.com/apps/<slug>`), and re-run the workflow.

Until that variable exists, `/keystatic` is not part of the live site at all.

## When something goes wrong
| Symptom | Fix |
|---|---|
| "Not deployed" warning | One of the two GitHub secrets is missing |
| Authentication error in the deploy step | Token expired, has the wrong account, or does not cover the domain |
| Form always says it couldn't be sent | Worker → **Logs**: the line names a missing secret or Resend's status code |
| Spam check error under the form | The hostname is not in the Turnstile widget's list |
| A bad change went live | Worker → **Deployments** → roll back, then revert the commit in GitHub |

Never put a token, key or inbox address in the repository. If one leaks, revoke it where it was created and make a new one.

## Sources
[cf in CI](https://developers.cloudflare.com/cf/ci/) · [Workers pricing](https://developers.cloudflare.com/workers/platform/pricing/) · [Workers limits](https://developers.cloudflare.com/workers/platform/limits/) · [Custom domains](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/) · [Turnstile plans](https://developers.cloudflare.com/turnstile/plans/) · [Resend limits](https://resend.com/docs/knowledge-base/account-quotas-and-limits) · [Resend with Cloudflare](https://resend.com/docs/guides/dns/cloudflare)
