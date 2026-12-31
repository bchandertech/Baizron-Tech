## Summary

Describe the problem, implementation, and user-visible impact.

## Branch policy

- [ ] The source branch follows `feature/*`, `bugfix/*`, `refactor/*`, `docs/*`, `test/*`, `chore/*`, or owner-approved `hotfix/*`.
- [ ] Normal changes target `dev`.
- [ ] Production releases originate from `dev` and target `main`.
- [ ] This PR does not directly push or merge to `dev`/`main`.

## Validation

- [ ] `npm ci`
- [ ] `npm run format:check`
- [ ] `npm run lint`
- [ ] `npm run typecheck`
- [ ] `npm run test:coverage`
- [ ] `npm run audit`
- [ ] `npm run build`
- [ ] `npm run static:build`
- [ ] `npm run static:worker:check`
- [ ] `npm run test:e2e:install`
- [ ] `npm run test:e2e`

## Security and deployment

- [ ] No secrets, credentials, tokens, or private environment values were added.
- [ ] No production credentials are used by developer/PR workflows.
- [ ] Cloudflare bindings, runtime configuration, deployment configuration, and production guards were reviewed when affected.
- [ ] UI, animations, SEO, accessibility, and enquiry behavior were preserved or intentionally updated.

## Review

- [ ] All review comments are resolved.
- [ ] Conflicts are resolved.
- [ ] The owner has reviewed and approved the change.
