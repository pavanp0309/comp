# X1 Design System

Single-package React design system published as `@d4ai/x1compoenents`.

This workspace contains:
- `design-system/` -> publishable packaged source
- `playground/` -> manual sandbox app
- `e2e/` -> Playwright smoke tests (against Storybook)
- `docs/` -> architecture, installation, and publishing docs

## Requirements

- Node.js `>=20.0.0`
- pnpm `>=9.0.0`

## Install Workspace

```bash
pnpm install
```

## Daily Commands (Run From Root)

```bash
# package build/dev
pnpm build
pnpm dev
pnpm clean

# docs + storybook
pnpm storybook
pnpm build-storybook
pnpm storybook:serve
pnpm storybook:preview
pnpm storybook:clean

# tests
pnpm test:unit
pnpm test:run
pnpm test:e2e

# quality
pnpm typecheck
pnpm lint
```

Static Storybook URLs:
- `pnpm storybook:serve` -> serves existing static build at `http://localhost:6007`
- `pnpm storybook:preview` -> builds Storybook, then serves it at `http://localhost:6007`

## Package Usage

Install from GitHub Packages:

```bash
pnpm add @d4ai/x1compoenents
```

Example imports:

```tsx
import { Button } from '@d4ai/x1compoenents';
import { ComponentErrorBoundary } from '@d4ai/x1compoenents/core';
import { DataTable } from '@d4ai/x1compoenents/data-table';
import { SimpleDataTable } from '@d4ai/x1compoenents/data-table/simple';
import { Dialog } from '@d4ai/x1compoenents/overlays';
import '@d4ai/x1compoenents/tokens';
```

See full setup: `docs/usage.md`.

## Testing Model

- Unit tests: Vitest `unit` project
- E2E smoke tests: Playwright (`e2e/`) against Storybook server

## Repo Structure

```text
X1Compoenents/
  design-system/
    .storybook/
    components/
      core/
      overlays/
      data-display/
      navigation/
      app-shell/
    modules/
      form/
      layout/
      charts/
      data-table/
    utils/
    tokens/
    package.json
    vitest.config.ts
  playground/
    app/
    package.json
  e2e/
    storybook-smoke.spec.ts
  docs/
    component_categories.md
    publishing.md
    usage.md
  playwright.config.ts
  package.json
```

## Documentation

- `docs/usage.md` -> consumer installation, quick start, and usage patterns
- `docs/component_categories.md` -> target category model and current alignment
- `docs/publishing.md` -> release and publish workflow
- `design-system/components/docs/add_new_component.md` -> guide for adding new component categories

## Publish

See `docs/PUBLISHING.md`.
