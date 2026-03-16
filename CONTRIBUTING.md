# Contributing to GREVO

Thanks for your interest in contributing.

## Development Setup

1. Fork and clone the repository.
2. Install dependencies:

```bash
npm install
```

3. Copy environment variables:

```bash
cp .env.example .env.local
```

4. Start local development:

```bash
npm run dev
```

## Pull Request Checklist

- Keep changes focused and small.
- Run checks before opening a PR:

```bash
npm run lint
npm run build
```

- Add or update docs when behavior changes.
- Include screenshots for UI changes.

## Commit Messages

Use clear, descriptive commits. Example format:

- `feat: add telemetry chart thresholds`
- `fix: prevent control page crash on reconnect`

## Reporting Issues

Use the issue templates and include:

- Steps to reproduce
- Expected behavior
- Actual behavior
- Browser/device details
