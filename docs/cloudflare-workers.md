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

## Verified production investigation (29 December 2026)

The authenticated Wrangler OAuth session could list account, deployment,
version, settings, route and custom-domain data. The account is
`8992a1ab6a6260caeedbb28965935b4e`. The latest deployed version is
`f8d5ec55-49ba-4f29-a959-bf9a1e500b1e`, deployment
`bb3a2714-2a29-4272-b6b6-1b41a9d4c016`, created at
`2026-12-29T16:22:29Z`. The current custom-domain record is enabled for
`baizron.com` on the `baizron-technology` production service. The dashboard
Worker route list was empty; the custom-domain record is the public binding.

The latest version's settings contain `ASSETS`, `IMAGES`,
`WORKER_SELF_REFERENCE`, `RESEND_API_KEY`, `UPSTASH_REDIS_REST_URL`,
`UPSTASH_REDIS_REST_TOKEN` and `ENQUIRY_RATE_LIMIT_SECRET`. They do not
contain `DEPLOY_ENV`, `NEXT_PUBLIC_BUSINESS_EMAIL`,
`NEXT_PUBLIC_BUSINESS_EMAIL_VERIFIED`, `NEXT_PUBLIC_WHATSAPP_VERIFIED` or
`RESEND_FROM_EMAIL`. The prior dashboard-created version `60832833` contained
`DEPLOY_ENV=production`, `NEXT_PUBLIC_BUSINESS_EMAIL=contact@baizron.com`,
`NEXT_PUBLIC_BUSINESS_EMAIL_VERIFIED=true`,
`NEXT_PUBLIC_WHATSAPP_VERIFIED=true` and
`RESEND_FROM_EMAIL=contact@baizron.com`. This is verified configuration drift
between the dashboard-created version and the later Wrangler-uploaded
version. The current `wrangler.jsonc` declares no plain-text variables or
`RESEND_FROM_EMAIL`, so a Wrangler deployment from this repository would
repeat the missing plain-text configuration unless the owner supplies those
values separately.

The missing `RESEND_FROM_EMAIL` is operationally significant: the enquiry
API cannot deliver email when that required sender is absent. The missing
public business email variables hide or change public contact behavior, and
the missing `DEPLOY_ENV` removes an explicit production marker even though
`isIndexableDeployment()` still evaluates the production build as indexable
because `NODE_ENV` is production and `DEPLOY_ENV` is undefined. This is
not evidence that configuration drift is harmless; it is evidence that
different code paths have different fallback behavior.

The authenticated GraphQL Workers analytics API was queried with exact
`scriptName` and full `scriptVersion` filters. The latest version window
from `2026-12-29T16:22:00Z` to `16:35:00Z` contained 573 requests in 112
adaptive rows. It contained 46 `exceededResources` statuses, 65 successes
and 1 `clientDisconnected`. The `exceededResources` status rate was
46 / 573 = 8.03% in that 13-minute window. The adaptive `errors` sum was
232, which is not used as the 1102 count because Cloudflare's adaptive
`errors` sum can include error categories beyond the `exceededResources`
status. The latest-version approximate P99 of the adaptive bucket P99
values was 569.881 ms CPU and 598.811 ms wall. This is not an exact global
invocation P99 because the analytics rows are adaptive buckets, not raw
invocations. An exact global P99 requires raw invocation samples or a
weighted histogram. The `startupCpuTimeUsP99` field was zero/null in this
query, so it cannot prove cold-start CPU behavior.

The production evidence's 588 invocations, 0.85% error rate, CPU P99
437 ms, wall P99 633 ms and 170 cold starts describe a longer/all-version
window. The current exact latest-version 13-minute window is not the same
population. The dashboard metrics currently include all deployed versions,
and the dashboard's version selector is not a substitute for exact
`scriptVersion` filtering.

Version `60832833` deployed before the response-cache patch commit. Its exact
window from `2026-12-29T14:07:00Z` to `16:22:00Z` contained 697 requests,
2 `exceededResources`, approximate CPU P99 491.568 ms and wall P99
826.077 ms.
Version `f8d5ec55` deployed after the patch commit. Its exact 13-minute
window contained 573 requests, 46 `exceededResources`, approximate CPU P99
569.881 ms and wall P99 598.811 ms. The traffic windows and request patterns are not
controlled, so this is not a controlled A/B proof that the patch increases
CPU. It is evidence that the latest patch-bearing burst had a much higher
1102 count and a higher CPU P99 than the earlier low-traffic no-patch
window. The patch intentionally disables shared in-flight Promise joins;
concurrent cache misses may therefore duplicate rendering and consume more
CPU. A controlled same-traffic A/B test is required before attributing the
increase to the patch.

The current Next.js prerender manifest marks `/`, `/about`, `/blog`,
`/contact`, `/privacy-policy`, `/services`, `/terms-and-conditions`,
`/robots.txt` and `/sitemap.xml` as static. The OpenNext cache contains
prerendered `APP_PAGE` cache entries for the public pages. The current
OpenNext assets directory contains public files and `_next` chunks but no
prerendered HTML. Therefore public-page HTML is currently served from the
OpenNext route cache/Worker path, not directly from Cloudflare static assets.

Direct HTML asset serving is technically possible only if RSC navigation
is preserved. Cloudflare assets `run_worker_first:false` would serve static
HTML before the Worker, but RSC navigation requests to the same public path
would receive HTML instead of the RSC payload. `run_worker_first:true`
would execute the Worker for every request and require a header-aware
wrapper that sends RSC/API requests to OpenNext and HTML GETs to the asset
binding. A pattern-only `run_worker_first` list cannot distinguish RSC
headers on the same path. A safe implementation would also copy the
prerendered HTML/RSC cache payloads into assets with route-aware mapping,
preserve cache headers and metadata, and keep RSC navigation on the Worker.
This has not been implemented because the current assets routing cannot
header-route RSC requests without a custom Worker wrapper.

Public pages now explicitly declare `dynamic = "force-static"` so Next.js
cannot accidentally switch them to runtime rendering. This preserves the
existing metadata, sitemap, robots, JSON-LD, animations and UI while making
the static-generation requirement explicit. The enquiry API remains
runtime-only and is not statically generated.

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

## Response-cache cross-request Promise issue

Next.js response-cache batching stores an in-flight render Promise in a
`this.pending` map. The generated OpenNext Worker bundle is an isolate-wide
runtime, so a pending entry can be reused by a later request. A cancelled
request may leave that entry behind; the later request then joins the cancelled
request's Promise instead of creating a render for its own request. This
cross-request Promise reuse can cause a later request for the route to fail,
even though the route itself is otherwise valid.

The custom build patch in `scripts/patch-cloudflare-response-cache.mjs`
changes the generated Worker handler's batcher lookup so a request does not
join a pending Promise created by another request. It deliberately skips the
cross-request batcher join, while leaving the pending entry available for
normal response-cache bookkeeping. The patch is applied after OpenNext creates
the Worker bundle by `npm run cloudflare:build` and
`npm run cloudflare:preview`.

The patch is a mitigation, not proof of an upstream permanent fix. Do not
remove or bypass it without verifying that the installed Next.js/OpenNext
upstream implementation permanently prevents cross-request Promise reuse
under Cloudflare isolate behavior. A local build that applies the patch is not
proof that production is stable.

### Upgrade and patch compatibility

Whenever Next.js, OpenNext or Wrangler is upgraded:

- Rebuild the generated OpenNext Worker bundle and inspect the handler
  structure around `this.pending.get(...)`, the `batch` method and
  `this.pending.delete(...)`.
- Verify that the patch still matches the intended Next.js response-cache
  batcher implementation and that generated bundle locations are patched.
- Verify the patch marker/count behavior and confirm the build fails when the
  expected structure is absent or changed.
- Re-test the pinned compatibility date and Wrangler/workerd behavior. A
  Wrangler upgrade can change generated bundle structure or runtime behavior
  even if Next.js and OpenNext are unchanged.
- Check upstream Next.js/OpenNext release notes and current implementation for
  a permanent cross-request Promise fix. Do not assume a dependency upgrade
  makes the patch obsolete.

The patch must fail safely if the expected bundle structure changes. Its
AST-based rule must not silently match a different method or a broader
structure, and the build must stop when the expected lookups are absent,
partially patched, or no longer all replaced. A changed bundle shape requires
manual compatibility review before the build can be considered safe.

### Required validation after upgrades

After each dependency upgrade and patch compatibility review, validate:

- Sequential requests to the same cached route, including a request after a
  cancelled request.
- Concurrent requests to the same route during cache misses.
- Warm Worker requests after the isolate has handled earlier requests.
- RSC navigation, including navigation to and from routes that use cached
  response data.
- Live production behavior after deployment, not only local build or preview.

For concurrent cache misses, disabling shared in-flight promises may cause
duplicate rendering. Monitor Cloudflare CPU usage and request latency for
increases. If CPU usage rises materially, investigate whether the duplicate
rendering is expected for the traffic pattern and whether an upstream permanent
fix can safely replace the mitigation.

Do not disable Cloudflare compatibility flags as a speculative workaround.
The `nodejs_compat` and `global_fetch_strictly_public` flags provide required
runtime behavior for this project. Removing them to diagnose this issue can
change unrelated runtime semantics and does not address cross-request Promise
reuse.

Successful local build, local preview and local request tests do not guarantee
production stability. After deployment, verify live production sequential,
concurrent, warm and RSC navigation behavior, and monitor Cloudflare CPU usage
and errors.

## Build and local preview

`npm run cloudflare:build` first runs the existing strict production
configuration checks and creates the standalone Next.js output required by
OpenNext, then adapts that build for Workers. It will remain blocked until the
existing production prerequisites are genuinely configured.

After OpenNext creates the Worker bundle, the build applies the custom
response-cache mitigation described in
[Response-cache cross-request Promise issue](#response-cache-cross-request-promise-issue).
The patch fails the build if the expected Next.js bundle shape is no longer
present.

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

## Static export and API-only Worker (dev implementation)

The static-export path is built with `npm run static:build` for a preview or
`npm run static:build:production` with the existing public site build values.
The export is written to `out/`. `wrangler.static.jsonc` serves that directory
through Workers Static Assets and invokes `workers/enquiry.ts` only for
`/api/*`. Static asset matches are served before Worker code. The existing
`wrangler.jsonc`, OpenNext build commands, and response-cache patch remain in
place as the current production rollback path.

The API Worker reuses `src/server/enquiry-http.ts` and the existing
`src/server/enquiries.ts` validation, idempotency, Upstash rate limiting and
Resend delivery. It reads `BUSINESS_EMAIL` from a non-secret Worker variable.
Configure `RESEND_FROM_EMAIL` and `UPSTASH_REDIS_REST_URL` as Worker variables;
configure `RESEND_API_KEY`, `UPSTASH_REDIS_REST_TOKEN`, and
`ENQUIRY_RATE_LIMIT_SECRET` as Worker secrets. Never provide runtime secrets to
the static export build. The production build still needs
`NEXT_PUBLIC_BUSINESS_EMAIL`, `NEXT_PUBLIC_BUSINESS_EMAIL_VERIFIED`, and
`NEXT_PUBLIC_WHATSAPP_VERIFIED` as build-time variables.

Workers Static Assets applies the existing `public/_headers` rules to static
responses, including the CSP and preview noindex rules. The API attaches its
own security headers. A preview build uses `DEPLOY_ENV=preview`; a production
export uses `DEPLOY_ENV=production` so canonical, robots and sitemap output is
indexable. Blog articles are emitted only for visible articles at build time.
When none are published, an unadvertised generated not-found page satisfies
Next.js static export's non-empty dynamic route requirement without exposing
draft content.

Review the static architecture against the production account before changing
the Worker configuration in Cloudflare. Production activation requires
approving the `wrangler.static.jsonc` config for the existing Worker name and
custom domain, setting the API variables/secrets above, and confirming the
domain route remains on the currently deployed OpenNext version until the
approved cutover. The required API route must be worker-first; all other
matching paths must be asset-first. Do not run `wrangler deploy` as part of
local validation.

`wrangler.static.jsonc` sets `keep_vars: true` so dashboard-configured runtime
variables such as `RESEND_FROM_EMAIL` and `UPSTASH_REDIS_REST_URL` are retained
when the new version is uploaded. Wrangler preserves existing secrets across
deployments. Confirm the three required API secrets listed in the config are
present before the deploy; `wrangler deploy` validates them without revealing
their values. The `baizron.com` custom-domain route is declared in the config
and will be applied to the new version.

The approved deployment sequence is:

```powershell
npm ci
$env:DEPLOY_ENV = "production"
$env:NEXT_PUBLIC_BUSINESS_EMAIL = "contact@baizron.com"
$env:NEXT_PUBLIC_BUSINESS_EMAIL_VERIFIED = "true"
$env:NEXT_PUBLIC_WHATSAPP_VERIFIED = "true"
npm run static:build:production
npm run static:worker:check
npx wrangler deploy --config wrangler.static.jsonc
```

Before deployment, confirm the production public flags and email in the
protected build environment, and confirm the API Worker variables and secrets
are present in the target Worker environment. Do not copy secret values into
the build shell, repository, or deployment log. Capture the active known-good
OpenNext version ID before the deployment.

For rollback after a separately approved cutover, use Cloudflare's Worker
Versions and Deployments history to restore the last known-good version and
its associated route configuration. Keep the existing OpenNext build path and
response-cache patch until the static version has passed production
verification. The Wrangler rollback command is
`npx wrangler rollback <known-good-version-id> --name baizron-technology`; use
the version ID captured before cutover, inspect the proposed rollback, then
confirm it. Re-run route, static asset, security header and enquiry checks
after rollback.
