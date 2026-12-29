# Baizron Technology

Next.js App Router website and server-side enquiry endpoint.

## Local development

```bash
npm ci
npm run dev
```

## Project checks

```bash
npm run format:check
npm run lint
npm run typecheck
npm test -- --runInBand
npm run build
npm run build:production
```

`npm run build` creates an optimized local/preview build without production
credentials and keeps it noindex. `npm run start` runs that build in local
production mode. Use `npm run build:production` only for a production build;
it strictly validates the required configuration before building.

## Documentation

- [Homepage specification](docs/homepage-spec.md)
- [Cloudflare Workers deployment and IP trust boundary](docs/cloudflare-workers.md)
