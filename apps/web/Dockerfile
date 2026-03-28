# ============================================
# Stage 1: Dependencies Installation Stage
# ============================================

# This Dockerfile.bun is specifically configured for projects using Bun
# For npm/pnpm or yarn, refer to the Dockerfile instead

FROM oven/bun:1 AS dependencies

# Set working directory
WORKDIR /app

# Copy workspace manifests so Bun can resolve workspace:* (monorepo root context)
COPY package.json bun.lock* ./
COPY packages ./packages
COPY apps/server/package.json ./apps/server/
COPY apps/web/package.json ./apps/web/

# Install project dependencies with frozen lockfile for reproducible builds
RUN --mount=type=cache,target=/root/.bun/install/cache \
    bun install --no-save --frozen-lockfile --ignore-scripts

# ============================================
# Stage 2: Build Next.js application in standalone mode
# ============================================

FROM oven/bun:1 AS builder

# Set working directory
WORKDIR /app

# Copy project dependencies from dependencies stage
COPY --from=dependencies /app/node_modules ./node_modules

# Copy application source code
COPY . .

ENV NODE_ENV=production
ENV TURBO_TELEMETRY_DISABLED=1

# next.config loads @tmpstack/env/web; root .env is usually not in the image — set public URL at build time
ARG NEXT_PUBLIC_SERVER_URL=http://localhost
ARG SERVER_INTERNAL_URL=http://server:3000
ENV NEXT_PUBLIC_SERVER_URL=${NEXT_PUBLIC_SERVER_URL}
ENV SERVER_INTERNAL_URL=${SERVER_INTERNAL_URL}

# Build only the web app (monorepo root; avoids building other packages unnecessarily)
RUN bunx turbo build -F web

# ============================================
# Stage 3: Run Next.js application
# ============================================

FROM oven/bun:1 AS runner

# Set working directory
WORKDIR /app

# Set production environment variables
ENV NODE_ENV=production
ENV PORT=3001
ENV HOSTNAME="0.0.0.0"

# Next.js collects completely anonymous telemetry data about general usage.
# Learn more here: https://nextjs.org/telemetry
# Uncomment the following line in case you want to disable telemetry during the run time.
# ENV NEXT_TELEMETRY_DISABLED=1

# Monorepo root build: standalone output lives under apps/web (see turborepo with-docker example)
# https://nextjs.org/docs/app/api-reference/config/next-config-js/output
COPY --from=builder --chown=bun:bun /app/apps/web/.next/standalone ./
COPY --from=builder --chown=bun:bun /app/apps/web/.next/static ./apps/web/.next/static
COPY --from=builder --chown=bun:bun /app/apps/web/public ./apps/web/public

USER bun

EXPOSE 3001

CMD ["bun", "apps/web/server.js"]