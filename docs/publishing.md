# Publishing Guide

This repo now ships a **single package**:
`@d4ai/x1compoenents`

The publish scripts below reflect the current single-package setup.

Related docs:
- [Installation Guide](./installation.md)

---

## Quick Publish (Current Version)

Publish the current version without bumping:

```bash
pnpm publish:all
```

This will:
1. Clean `dist/`
2. Build the package
3. Run tests
4. Publish `@d4ai/x1compoenents` to GitHub Packages

---

## Release Workflow (Bump + Publish)

### Patch Release (0.2.0 -> 0.2.1)
```bash
pnpm release:patch
```

### Minor Release (0.2.0 -> 0.3.0)
```bash
pnpm release:minor
```

### Major Release (0.2.0 -> 1.0.0)
```bash
pnpm release:major
```

---

## Manual Version Control

Bump version without publishing:

```bash
pnpm version:patch
pnpm version:minor
pnpm version:major
```

Then publish later:

```bash
pnpm publish:all
```

---

## First Time Setup (GitHub Packages)

Authenticate once:

```bash
npm login --registry=https://npm.pkg.github.com
```

**Credentials:**
- Username: Your GitHub username
- Password: GitHub Personal Access Token (scopes: `write:packages`, `read:packages`)
- Email: Your GitHub email

---

## Install in Other Projects

```bash
# Configure GitHub Packages for the @D4AI scope
echo "@D4AI:registry=https://npm.pkg.github.com" >> .npmrc

# Install
npm install @d4ai/x1compoenents@latest
```

Or add to your project's `.npmrc`:

```
@D4AI:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=YOUR_GITHUB_TOKEN
```

---

## Troubleshooting

### "Failed to publish"
- Verify auth: `npm whoami --registry=https://npm.pkg.github.com`
- Confirm token has `write:packages`
- Ensure package name is `@d4ai/x1compoenents`

### "Version already exists"
- Bump the version: `pnpm version:patch`
- Or update `design-system/package.json` manually

### Tests failing
- Fix tests first, or (not recommended) temporarily skip in `scripts/publish.sh`

---

## What Happens During Publish?

1. **Clean** - remove `dist/`
2. **Build** - run `tsup` (ESM, CJS, types, tokens)
3. **Test** - run Vitest tests
4. **Publish** - `npm publish` from `design-system/`
