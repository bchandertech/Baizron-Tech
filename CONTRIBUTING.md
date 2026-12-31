# Contributing

This repository uses two permanent branches:

- `main`: production
- `dev`: development/integration

Developers must not directly push to `dev` or `main`. Create a temporary branch from the latest `dev`, implement the change, push the branch, and open a pull request targeting `dev`.

## Branch names

Use:

- `feature/*`
- `bugfix/*`
- `refactor/*`
- `docs/*`
- `test/*`
- `chore/*`
- `hotfix/*` only for an owner-approved exception

## Clone and install

```bash
git clone https://github.com/bchandertech/Baizron-Tech.git
cd Baizron-Tech
git switch dev
git pull --ff-only origin dev
npm ci
```

If you are a collaborator, clone the repository directly. Fork-based contributions are not the normal workflow because the PR policy requires the source branch to remain in this repository.

## Local environment

Copy the safe example:

```bash
cp .env.example .env.local
```

On Windows PowerShell:

```powershell
Copy-Item .env.example .env.local
```

The example contains public build-time values only. Never add production credentials to `.env.local`, `.env.example`, source control, CI logs, or PR descriptions. Server-only production values belong in protected process/build environments and Cloudflare Worker settings.

Start the application:

```bash
npm run dev
```

The development server reports its local URL in the terminal.

## Update dev and create a branch

```bash
git switch dev
git pull --ff-only origin dev
git switch -c feature/short-description
```

Use `bugfix/*`, `refactor/*`, `docs/*`, `test/*`, or `chore/*` as appropriate. A `hotfix/*` branch requires owner approval and is normally created by the owner.

## Implement and validate

Make the smallest complete change, preserve existing behavior, and keep UI, SEO, accessibility, animations, enquiry behavior, and Cloudflare configuration intact unless the task intentionally changes them.

Run local validation before pushing:

```bash
npm ci
npm run format:check
npm run lint
npm run typecheck
npm run test:coverage
npm run audit
npm run build
npm run static:build
npm run static:worker:check
npm run test:e2e:install
npm run test:e2e
```

`npm run build` and `npm run static:build` are credential-free preview builds. Do not replace them with production builds for ordinary development CI. Use `npm run build:production` only with approved production configuration and an authorized production validation environment.

## Commit and push

```bash
git add <files>
git commit -m "type(scope): concise description"
git push -u origin feature/short-description
```

Never use `--force`, delete protected branches, or push directly to `dev`/`main`.

## Open a pull request

Open a PR from the temporary branch to `dev`. Use the PR template and include:

- What changed and why.
- Validation performed.
- Security/deployment impact.
- Screenshots or accessibility evidence when UI changed.

The CI policy rejects:

- PRs to `dev` from branches that do not use the allowed prefixes.
- Fork-source PRs.
- `hotfix/*` PRs from non-owner actors.
- PRs to `main` whose source is not `dev`.
- PRs to targets other than `dev`/`main`.

## Review, conflicts, and cleanup

Resolve every review comment and conversation. Update the branch from the latest dev:

```bash
git switch dev
git pull --ff-only origin dev
git switch feature/short-description
git merge dev
```

Resolve conflicts, rerun validation, and push the branch. Prefer `git rebase dev` only when the branch history is known and the team agrees; never force-push a protected branch.

After the owner merges the PR, delete the temporary branch:

```bash
git push origin --delete feature/short-description
git switch dev
git pull --ff-only origin dev
git branch -d feature/short-description
```

## Owner release workflow

1. Developer branch → PR to `dev`.
2. CI passes.
3. Owner reviews and merges, preferably with squash merge.
4. Integration validation runs on `dev`.
5. Owner opens a release PR from `dev` to `main`.
6. CI passes.
7. Owner reviews and merges with a release merge strategy that keeps `dev` and `main` synchronized.
8. Owner performs the authorized Cloudflare production deployment.
9. Owner runs production smoke testing.

Do not deploy from a developer PR, a temporary branch, or a developer workflow. Only `main` should trigger production deployment when an automated deployment workflow is added.
