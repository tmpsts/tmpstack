# Build context is the monorepo root (see docker-compose.yml).
FROM oven/bun:1 AS base
WORKDIR /app

FROM base AS install
COPY package.json bun.lock ./
COPY packages ./packages
COPY apps/server/package.json ./apps/server/
COPY apps/web/package.json ./apps/web/

RUN bun install --frozen-lockfile --ignore-scripts

RUN mkdir -p /temp/prod \
  && cp package.json bun.lock /temp/prod/ \
  && cp -r packages /temp/prod/ \
  && cp -r apps /temp/prod/ \
  && cd /temp/prod && bun install --frozen-lockfile --production --ignore-scripts

FROM base AS builder
COPY --from=install /app/node_modules ./node_modules
COPY . .

ENV NODE_ENV=production
ENV TURBO_TELEMETRY_DISABLED=1

RUN bunx turbo build -F server

FROM base AS release
WORKDIR /app/apps/server

COPY --from=install --chown=bun:bun /temp/prod/node_modules /app/node_modules
COPY --from=builder --chown=bun:bun /app/apps/server/dist ./dist
COPY --from=builder --chown=bun:bun /app/apps/server/package.json ./package.json

USER bun
EXPOSE 3000/tcp
CMD ["bun", "run", "start"]
