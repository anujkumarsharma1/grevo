# GREVO Smart Farming Robot Control

GREVO is a mobile-first smart farming dashboard built with Next.js. It provides real-time telemetry, robot control actions, alerts, automation rules, and PWA install support for field usage.

## Tech Stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Zustand
- Recharts
- next-pwa

## Features

- Live telemetry for battery, soil moisture, temperature, and humidity
- Robot controls (movement + field actions)
- Alerts and logs views
- Rule-based automation page
- Device health view
- Multi-language UI support
- PWA install support (Android and iOS web app mode)

## Prerequisites

- Node.js 18.18+ (Node.js 20 recommended)
- npm 9+

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Configure environment variables:

```bash
cp .env.example .env.local
```

3. Start development server:

```bash
npm run dev
```

4. Open the app:

- http://localhost:3000

## Environment Variables

Defined in [.env.example](.env.example):

- `OPENAI_API_KEY`: API key used for chatbot integrations.

## Scripts

- `npm run dev` - start local development server
- `npm run lint` - run ESLint
- `npm run build` - production build (includes type checks)
- `npm run start` - run production build locally

## Project Structure

```text
src/
	app/            # Next.js routes and layouts
	components/     # Reusable UI and providers
	lib/            # Utilities, i18n, mock telemetry
	store/          # Zustand state store
public/           # PWA and static assets
```

## PWA Notes

- PWA is enabled in production mode via `next-pwa`.
- Use `npm run build && npm run start` to test install flow.

## GitHub Workflow

This repository uses GitHub Actions CI to run:

- `npm ci`
- `npm run lint`
- `npm run build`

on push and pull requests.

## Contributing

Please read [CONTRIBUTING.md](CONTRIBUTING.md) before opening pull requests.

## License

MIT License. See [LICENSE](LICENSE).
