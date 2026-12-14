<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Project (studiospace)

- Single-package Next.js 16.5.1 (App Router) + React 19 + TypeScript (`strict: true`). App code is under `src/`; import alias `@/*` -> `./src/*` (`tsconfig.json`).
- Auth API is a separate Express app in `../server` (default `http://localhost:5000`). Client calls live in `src/lib/api.ts` and use `NEXT_PUBLIC_API_URL`; `NEXT_PUBLIC_*` is inlined, so restart `next dev` after changing it. Login/register state is localStorage-only (`src/lib/demo-session.ts`), with no token.
- Commands (`package.json`): `npm run dev` (`next dev`), `npm run build` (`next build`), `npm run start` (`next start`), `npm run lint` (`eslint`). No test script/config is defined.

## Structure / conventions

- `src/app/`: App Router entrypoints (`layout.tsx`, `page.tsx`, `globals.css`). `layout.tsx` uses the typed `LayoutProps<"/">` signature and loads Geist via `next/font/google`.
- `src/components/ui/`: shadcn/Base UI components; `src/lib/utils.ts` re-exports `cn` from the `cn` package. Follow `components.json` when adding UI (style `base-nova`, `rsc: true`, lucide icons, aliases `@/components`, `@/components/ui`, `@/lib/utils`, `@/hooks`).
- Existing UI pattern: `@base-ui/react` + `class-variance-authority` + `cn(...)` (see `src/components/ui/button.tsx`).

## Tooling quirks

- `next.config.ts`: `reactCompiler: true` and a Turbopack rule loading `*.css` via `@tailwindcss/turbopack` (Tailwind v4). Global styles are composed in `src/app/globals.css` (`tailwindcss` + `tw-animate-css` + `shadcn/tailwind.css`).
- ESLint uses flat config (`eslint.config.mjs`) extending `eslint-config-next` core-web-vitals + TypeScript.
- `.env*` is gitignored (`.gitignore`); `next-env.d.ts` is generated/ignored by lint—don’t hand-edit it.
