# Cloudflare Workers deployment

The site uses the OpenNext Cloudflare adapter to run the Next.js App Router
application as a Cloudflare Worker. Resend and Upstash are called through HTTPS
`fetch`, so the enquiry path does not need provider SDKs.

## Client IP trust boundary

The enquiry rate limiter accepts an IP only when all of the following hold:

- The route is executing with an OpenNext Cloudflare Worker context.
- The request has no `CF-Worker` header. Cloudflare adds this header to Worker
  subrequests, which are not accepted as visitor traffic.
- `CF-Connecting-IP` contains exactly one syntactically valid IPv4 or IPv6
  address and is not Cloudflare's cross-zone Worker sentinel
  (`2a06:98c0:3600::103`).

The application ignores `X-Real-IP` and `X-Forwarded-For`. Local Next.js
development and local previews use one fixed local rate-limit identity and
ignore all client-supplied IP headers. A production process without a Worker
context fails closed instead of trusting proxy headers.

Cloudflare documents that direct incoming requests receive the connecting
visitor address in `CF-Connecting-IP`. It also documents that same-zone Worker
subrequests derive this value from `x-real-ip`, while cross-zone subrequests use
the sentinel above. `CF-Worker` identifies Worker subrequests. The code rejects
both Worker-subrequest cases rather than trusting their header values.

This boundary assumes the Worker is the public origin. Do not place a
same-zone Worker proxy, another CDN, or a separately reachable application
server in front of this endpoint. Cloudflare IP headers are not authentication
credentials for a separate origin.

## Cloudflare configuration

`wrangler.jsonc` and `open-next.config.ts` define the OpenNext Worker,
enable public-only outbound fetches, disable the `workers.dev` hostname and
hosted version preview URLs, and define the OpenNext asset, image, and
self-reference bindings. Compatibility date `2026-12-06` is verified with the
pinned local Wrangler/workerd release and enables Cloudflare's Node.js
compatibility behavior used by `node:crypto` and `node:net`. Re-test and
advance this date when updating Wrangler.

`wrangler.jsonc` currently declares `baizron.com` as a custom domain, but no
deployment has been performed. Before any deployment, verify the active
Cloudflare zone and domain ownership and confirm that this Worker should be the
public origin. Keep `workers_dev` and `preview_urls` disabled. Do not enable
public preview URLs; if remote previews are needed, protect them with
Cloudflare Access and a separate preview configuration.

## Build and local preview

`npm run cloudflare:build` first runs the existing strict production
configuration checks and creates the standalone Next.js output required by
OpenNext, then adapts that build for Workers. It will remain blocked until the
existing production prerequisites are genuinely configured.

After OpenNext creates the Worker bundle, the build disables Next.js response
cache batcher joins across requests. A cancelled request can otherwise leave an
isolate-wide pending render promise that causes later requests for that route
to fail. Concurrent cache misses may render more than once; stale responses
remain available during background revalidation. The patch fails the build if
the expected Next.js bundle shape is no longer present.

`npm run cloudflare:preview` keeps the project's existing noindex preview build
behavior, creates the standalone output, and runs it locally in the Workers
runtime. The build mode is embedded in the Next.js server bundle so its
indexability decision does not depend on a public runtime variable. The
production build embeds `production` only after the existing production
configuration checks pass. For local OpenNext configuration, create an
ignored `.dev.vars` file:

```dotenv
NEXTJS_ENV=development
DEPLOY_ENV=local-preview
```

The form endpoint remains unavailable unless its required local environment
values are configured. Use development-only Resend and Redis credentials in
`.dev.vars` if local Worker preview must exercise delivery; never reuse
production credentials there.

OpenNext reads Next.js `.env` files and writes their values into the generated
Worker environment helper. Keep `.env.local` limited to public build-time
`NEXT_PUBLIC_*` settings; do not place server-only values in any Next.js env
file. The production guard requires server settings in the protected build
process environment, while the deployed Worker separately needs its runtime
secrets/configuration.

`npm run dev` does not load `.dev.vars`. Next.js loads `.env.local` and inherits
the process environment, so testing the enquiry API with `next dev` requires
development-only server settings supplied to that process. Without them, the
endpoint intentionally reports unavailable. Do not load production credentials
into local Next.js development or preview.

## Production environment and owner checklist

1. Verify the Cloudflare zone and custom-domain ownership and confirm the
   `baizron.com` route in `wrangler.jsonc` is approved. Keep the Worker as the
   public origin; do not make a separate origin publicly reachable.
2. Create and test the `contact@baizron.com` mailbox. Do not mark the mailbox
   verified before confirming that it receives and can reply to mail.
3. Configure the Resend domain and authorized sender. Store `RESEND_API_KEY`
   as a Worker secret and set `RESEND_FROM_EMAIL` only to a sender that Resend
   has verified. Do not change the sender based on an assumption.
4. Create an Upstash Redis database and set
   `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` as Worker secrets.
   The URL must use HTTPS.
5. Generate a unique `ENQUIRY_RATE_LIMIT_SECRET` with at least 32 characters
   and store it as a Worker secret. Keep all secrets out of Git and logs.
6. For the guarded production build, provide the existing required environment
   values to the protected build job. Set
   `NEXT_PUBLIC_BUSINESS_EMAIL=contact@baizron.com` and
   `NEXT_PUBLIC_BUSINESS_EMAIL_VERIFIED=true` only after the mailbox has been
   verified. The verification value is build-time public configuration, not
   proof of mailbox delivery.
7. Keep production `DEPLOY_ENV` unset or set to `production`; never set it to
   `preview` or `local-preview` on the production Worker.
8. After the owner authorizes a deployment, submit a real contact-form enquiry
   and verify its delivery to the mailbox, its visitor `Reply-To`, its
   idempotent retry behavior, the Upstash rate-limit counter, and a `429` after
   the configured limit. Also test a rejected cross-origin request and confirm
   no public preview hostname is enabled.

OpenNext supports this project's Next.js version range. The pinned Wrangler
4.172.1 satisfies the adapter's Wrangler peer range and supports the repository
Node version (22.18.0); newer Wrangler 4.177.0 requires Node 22.19.0 or later.
Cloudflare Workers support the Node crypto/net APIs and runtime environment
secrets used here. Production build/deployment, account settings, DNS, mailbox
receipt, and live end-to-end delivery remain owner-controlled and have not
been performed.
