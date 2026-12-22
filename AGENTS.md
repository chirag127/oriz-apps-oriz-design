# Oriz Design: agent instructions

## Commands

Run in `site`; commands come from `site/package.json`.

- Install: `pnpm install`.
- dev: `pnpm run dev`.
- build: `pnpm run build`.
- typecheck: `pnpm run typecheck`.
- check: `pnpm run check`.
- lint: `pnpm run lint`.
- test: `pnpm run test`.
- check:budget: `pnpm run check:budget`.
- preview: `pnpm run preview`.

## Ownership

- This scope is `subs/oriz-apps/subs/oriz-apps-oriz-design` inside the ORIZ family.
- Repository knowledge: [okf/index.md](./okf/index.md).
- Family instructions: [oriz-site AGENTS.md](../../../../AGENTS.md).
- Workspace standards: [C:/ws/AGENTS.md](../../../../../../../../AGENTS.md).
- Parent instructions: [AGENTS.md](../../AGENTS.md).
- Parent bundle: [okf/index.md](../../okf/index.md).
- Parent instructions: [AGENTS.md](../../AGENTS.md).
- Put implementation details and review lessons in the owning repository bundle. Work in the child first, then update parent Git pointers bottom-up.
- This checkout still uses Next.js according to its manifest. That is a retained implementation, not the family's current Astro direction.

## Rules

- Every page stays at or under 220 KB of gzipped first-load JS. Pages sit at about 201 to 216 KB: add heavy code only with dynamic `import()`.
- Tool copy (intro, steps, FAQs) lives in `lib/tools.ts`. Sidebar, home page, sitemap and e2e routes read it.
- Pure logic lives in `lib/` and has unit tests. Components in `components/design/tools/` only render.
- No AI is required for any tool. The brand kit AI assist is optional and uses `@chirag127/ai-settings`.
- No ads on AI answer areas (`ads: false` on the brand kit tool).
- Deploy only to `*.workers.dev`. Do not add `oriz.in` routes or DNS records here.
- To update a kit package: copy the new tarball from `C:/ws/repos/own/public/oriz-kit/.tarballs/` (from this folder: `../../../oriz-misc/subs/oriz-kit/.tarballs/`) into `vendor/`, update the `file:` path in `package.json`, then `pnpm install`.
- Keep credentials out of tracked files. Preserve existing child work. Do not create CLAUDE.md or log.md.
