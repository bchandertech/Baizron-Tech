# Cloudflare canonical host redirect plan

Status: approved, verified prerequisites partially, implementation blocked by unavailable Cloudflare configuration access.

Preferred canonical destination:

- `https://baizron.com`

All alternative protocol/host variants must permanently redirect to the equivalent canonical URL, preserving path and query parameters.

## Verified on 30 December 2026

- Account: `Bchander.tech@gmail.com's Account` (`8992a1ab6a6260caeedbb28965935b4e`)
- Zone: `baizron.com` (`26d7fa96c0cf6f1422f947da73e193bc`)
- Zone status: active; plan: Free Website
- Cloudflare nameservers: `bart.ns.cloudflare.com`, `clara.ns.cloudflare.com`
- Public DNS for both `baizron.com` and `www.baizron.com`: `104.21.16.52`, `172.67.210.29`
- Live responses identify Cloudflare through `Server: cloudflare` and `CF-RAY`; proxy status must still be confirmed in the dashboard.
- Repository Worker configuration routes the apex custom domain `baizron.com` to the `baizron-technology` Worker.
- The live Worker route API returned no route, and account Worker script/domain reads returned `401 Authentication error`.
- Current live behavior before change:
  - `http://baizron.com/` -> `200 OK`; no HTTP-to-HTTPS redirect
  - `http://www.baizron.com/` -> `301` to `https://www.baizron.com/`
  - `https://www.baizron.com/` -> `200 OK`; no redirect to the apex
  - `https://baizron.com/` -> `200 OK`
- Existing redirect rules and DNS records could not be enumerated through the available OAuth token. DNS and ruleset reads returned `403 Authentication error`.
- The available token may inspect account/zone identity but does not authorize the configuration reads or writes needed for this change. Do not attempt implementation until configuration access is granted or the dashboard steps are completed.

## Required redirect matrix

| Source variant                           | Destination                          |
| ---------------------------------------- | ------------------------------------ |
| `http://baizron.com/<path>?<query>`      | `https://baizron.com/<path>?<query>` |
| `http://www.baizron.com/<path>?<query>`  | `https://baizron.com/<path>?<query>` |
| `https://www.baizron.com/<path>?<query>` | `https://baizron.com/<path>?<query>` |
| `https://baizron.com/<path>?<query>`     | No redirect; canonical destination   |

Use permanent `308` redirects. Do not redirect every variant to the homepage.

## Recommended implementation

Use the free-plan-compatible Cloudflare Bulk Redirects approach when the owner approves the change and configuration access is available.

Create three source-to-target wildcard redirects with HTTP status `308`, query-string preservation enabled, subpath matching enabled and path-suffix preservation enabled:

1. `http://baizron.com/*` -> `https://baizron.com/$1`
2. `http://www.baizron.com/*` -> `https://baizron.com/$1`
3. `https://www.baizron.com/*` -> `https://baizron.com/$1`

The source and destination entries are:

1. `http://baizron.com/` -> `https://baizron.com/`
2. `http://www.baizron.com/` -> `https://baizron.com/`
3. `https://www.baizron.com/` -> `https://baizron.com/`

Do not use a catch-all redirect to `/`.

## DNS prerequisite

Before applying redirects:

- Confirm `baizron.com` DNS resolves through the intended Cloudflare zone.
- Confirm `www.baizron.com` has a proxied DNS record that reaches Cloudflare. The available API token cannot read DNS records, so dashboard verification is required.
- If `www` has no record, create only the approved DNS record required for the redirect edge to receive requests.
- Confirm the current DNS records and TTLs are recorded before change.
- Do not modify mail records or unrelated DNS records.

## Pre-change evidence

Record:

- Current DNS records for `baizron.com` and `www.baizron.com`
- Current HTTP response for all four variants
- Current redirect chain or loop for representative paths
- Current query-string behavior
- Current TLS certificate behavior
- Current Cloudflare zone/account and redirect-rule owner
- Rollback method and current redirect-rule IDs/configuration

Before implementation, export or record the existing redirect list/ruleset and rule IDs. If the dashboard cannot export them, record the exact prior rule/list settings in the approved change record.

## Test cases after approval

Test representative URLs:

- `/`
- `/blog/how-ai-automation-can-help-small-businesses`
- `/services/ai-business-automation`
- `/contact?source=test`
- `/blog/technical-seo-checklist-for-business-websites?utm_source=test&utm_campaign=test`
- A URL with a trailing slash
- A URL with a percent-encoded path segment
- A nonexistent path to confirm it redirects to the equivalent nonexistent path, not the homepage

For each source variant, verify:

- One permanent redirect response
- No redirect loop
- No redirect chain
- Exact canonical destination
- Path preserved
- Query parameters preserved
- Fragment behavior is browser-side and not sent to the server
- HTTPS certificate and response are valid

## Rollback

Before change, export or record the current redirect configuration.

If a redirect loop, chain, wrong host, wrong path, lost query, DNS failure or TLS failure occurs:

1. Disable the new redirect rule/list.
2. Restore the previous redirect configuration.
3. Re-test the canonical host and representative paths.
4. Record the incident and owner decision.

Do not remove or alter unrelated DNS, Worker routes, custom domains or mail records.

## Approval gate

Apply only after explicit owner approval.

The owner must approve:

- Redirect method
- DNS prerequisite
- Permanent status code
- Query-preservation behavior
- Test scope
- Change window
- Rollback owner
