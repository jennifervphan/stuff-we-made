# Irregular Medusa

A DIY blog built with Next.js and Turborepo monorepo architecture.

## Project Structure

```
apps/
  web/          # Next.js blog application
packages/
  config/       # Shared ESLint and TypeScript configs
  types/        # Shared TypeScript types
  ui/           # Shared UI components
```

## Prerequisites

- Node.js >= 18
- pnpm 9.0.0

## Getting Started

1. Install dependencies:

```bash
pnpm install
```

2. Run the development server:

```bash
pnpm dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Scripts

| Command | Description |
|---------|-------------|
| `pnpm dev` | Start development server |
| `pnpm build` | Build all apps and packages |
| `pnpm lint` | Run linting |
| `pnpm clean` | Clean build artifacts |
