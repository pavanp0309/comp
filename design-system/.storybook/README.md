# Storybook Conventions

- Keep stories colocated with components (`Component.stories.tsx`).
- Keep stories documentation-focused (variants, props, usage).
- Put interaction and behavior assertions in `.test.tsx` files.
- Run `pnpm storybook` from repo root for Storybook docs/dev UI.
- Run `pnpm storybook:clean` from repo root only when you need to reset Storybook cache.
