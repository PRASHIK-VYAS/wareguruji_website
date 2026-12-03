FROM node:22-alpine AS build
WORKDIR /app
RUN corepack enable
COPY package.json pnpm-workspace.yaml pnpm-lock.yaml tsconfig.base.json ./
COPY apps/api/package.json apps/api/package.json
COPY packages/shared/package.json packages/shared/package.json
RUN pnpm install --filter @wareguruji/api...
COPY packages/shared packages/shared
COPY apps/api apps/api
RUN pnpm --filter @wareguruji/shared build \
  && pnpm --filter @wareguruji/api exec prisma generate

FROM node:22-alpine
WORKDIR /app
ENV NODE_ENV=production
COPY --from=build /app /app
WORKDIR /app/apps/api
EXPOSE 4000
CMD ["./node_modules/.bin/tsx", "src/http/server.ts"]
