<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Language

- Use English for all project content, including UI text, documentation, comments, and tests. Do not add Hindi content.
- Respond to the user in English, even if they write in another language, unless they explicitly request a translation.

## Cloudflare response-cache patch maintenance

- The generated OpenNext Worker bundle contains a custom response-cache patch that prevents cross-request Promise reuse.
- Do not remove or bypass the patch without verifying an upstream permanent fix.
- Whenever Next.js, OpenNext or Wrangler is upgraded, verify patch compatibility and the generated bundle structure.
- The patch must fail safely when the expected bundle structure changes.
- After upgrades, validate sequential requests, concurrent requests, warm Worker requests and RSC navigation.
- Monitor Cloudflare CPU usage because disabling shared in-flight promises may increase duplicate rendering during concurrent cache misses.
- Do not disable Cloudflare compatibility flags as a speculative workaround.
- A successful local build does not guarantee production stability; verify live production behavior after deployment.
- See [docs/cloudflare-workers.md](docs/cloudflare-workers.md) for the issue, patch behavior, validation and production checks.

## Repository Owner and Branch Policy

These rules apply to all developers and AI coding assistants.

- The repository owner is `bchandertech`.
- The owner's primary working branch is `dev`.
- All changes requested by the owner must be implemented on the existing `dev` branch.
- Never create a new branch or worktree without the owner's explicit permission.
- Feature branches and mandatory pull requests are intended for Prachi and other contributors.
- The owner may push directly to `dev`; CI must run on every push.
- Direct pushes to `main` are prohibited.
- Contributors must create their own working branches, pass CI, create pull requests targeting `dev`, and obtain the owner's approval before merging.
- Automatic merging is disabled.
- Never delete branches without the owner's explicit approval.
- Do not merge unrelated feature changes.
- Preserve this policy in repository instructions for future tasks.
