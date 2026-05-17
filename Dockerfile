# Stage 1: Builder
FROM registry.digitalocean.com/x1core/dev/x1core-base:latest AS builder

ENV XDG_CACHE_HOME=/tmp/.cache
ENV NODE_ENV=development
ENV HUSKY=0

WORKDIR /tmp/app

RUN corepack prepare pnpm@9.15.0 --activate
RUN mkdir -p /tmp/app/design-system /tmp/app/playground

# Copy manifests first so pnpm install only reruns if these change
COPY --chown=1000:1000 package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY --chown=1000:1000 design-system/package.json ./design-system/
COPY --chown=1000:1000 playground/package.json ./playground/

RUN corepack pnpm install --frozen-lockfile

COPY --chown=1000:1000 --chmod=0777 . .

# max-old-space-size prevents out-of-memory during build
RUN NODE_OPTIONS='--max-old-space-size=4096' corepack pnpm -C design-system build
RUN corepack pnpm -C playground build

# pnpm deploy resolves workspace:* deps into real node_modules for production
RUN corepack pnpm deploy --filter=playground --prod /tmp/deploy

# Stage 2: Runner
FROM registry.digitalocean.com/x1core/dev/x1core-base:latest AS runner

ENV NODE_ENV=production

WORKDIR /app

COPY --from=builder /tmp/deploy/node_modules ./node_modules
COPY --from=builder /tmp/deploy/package.json ./package.json
COPY --from=builder /tmp/app/playground/build ./build

EXPOSE 3000

CMD ["node_modules/.bin/react-router-serve", "./build/server/index.js"]
