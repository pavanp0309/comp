# Adding a New Component Category (Quick Guide)

Use this when adding a new top-level category like `navigation`.

## 1) Create category folder + barrel

Create:

- `design-system/components/<category>/index.ts`

Example (`navigation`):

```ts
// design-system/components/navigation/index.ts
export * from './Tabs';
```

## 2) Place component files under the category

Example:

- `design-system/components/navigation/Tabs/index.tsx`
- `design-system/components/navigation/Tabs/Tabs.tsx`
- `design-system/components/navigation/Tabs/Tabs.types.ts`
- `design-system/components/navigation/Tabs/Tabs.stories.tsx`
- `design-system/components/navigation/Tabs/Tabs.test.tsx`

Storybook files should follow the shared authoring pattern:

- [Storybook Authoring Guide](./storybook_authoring_guide.md)

## 3) Export category from root entry

Update `design-system/index.ts`:

```ts
export * from './components/navigation';
```

## 4) Add build entry (tsup)

Update `design-system/tsup.config.ts` `entry`:

```ts
'components/navigation/index': 'components/navigation/index.ts',
```

## 5) Add package subpath export

Update `design-system/package.json` `exports`:

```json
"./navigation": {
  "import": {
    "types": "./dist/components/navigation/index.d.ts",
    "default": "./dist/components/navigation/index.js"
  },
  "require": {
    "types": "./dist/components/navigation/index.d.cts",
    "default": "./dist/components/navigation/index.cjs"
  }
}
```

## 6) Verify from repo root

```bash
pnpm --filter @d4ai/x1compoenents exec biome check components/navigation
pnpm --filter @d4ai/x1compoenents exec vitest run components/navigation/**/*.test.tsx --project=unit
pnpm --filter @d4ai/x1compoenents build
```

## 7) Consumer import example

```ts
import { Tabs } from '@d4ai/x1compoenents/navigation';
```
