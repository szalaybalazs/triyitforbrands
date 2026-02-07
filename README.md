# Triyit for Brands

B2B website for the Triyit organization. Hosted on AWS via SST.

**The project is no longer connected to vercel**

## Tech stack

- **Framework:** Next.js
- **Deployment:** SST → AWS
- **Styling:** Tailwind CSS
- **Tooling:** TypeScript, Biome (lint & format)

## Prerequisites

- Node.js
- [SST CLI](https://sst.dev/docs) (`stt`)
- AWS credentials (profile `triyit`, region `eu-west-1` per `sst.config.ts`)

## Getting started

```bash
# Install dependencies
npm install

# Run dev server (SST dev mode)
npm run dev
```

## Scripts

| Command                     | Description                                |
| --------------------------- | ------------------------------------------ |
| `npm run dev`               | Start dev server (SST dev)                 |
| `npm run build`             | Build for production (Next.js + Turbopack) |
| `npm run start`             | Run production build locally               |
| `npm run deploy:staging`    | Deploy to staging                          |
| `npm run deploy:production` | Deploy to production                       |
| `npm run lint`              | Run Biome check                            |
| `npm run format`            | Format with Biome                          |

## Deployment

Deploy with SST using the commands above. Hosting is on AWS; use the relevant Next.js build and SST deploy commands for your target stage.
