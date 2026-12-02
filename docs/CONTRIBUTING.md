# Contributing

1. Conventional commits (`feat:`, `fix:`, `docs:`)
2. No cross-feature deep imports in `apps/web`
3. No Prisma calls outside owning API module
4. Shared types only from `@wareguruji/shared`
5. Mark unfinished client copy in `PLACEHOLDERS.md`
6. Run `pnpm lint` and `pnpm typecheck` before PR
