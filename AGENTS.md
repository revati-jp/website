# AGENTS.md Instructions

This project is the official website of REVATI.
REVATI (revati.jp) is a multi-gaming and esports organization based in Japan.

This website supports Japanese, English, and Korean languages.
Localization is managed via `ja.json`, `en.json`, and `ko.json` files located in the `src/lib/scripts/i18n/locales/` directory.

## Technical Stack

- Frontend: Svelte 5, SvelteKit 3, SCSS
- Language: TypeScript 6 (strict mode)
- Hosting: Cloudflare Pages
  - Preview deployments (`https://{branch}.revati.pages.dev`) are protected by Cloudflare Access.
    Requests without its session cookie (e.g., from `curl`) are redirected to the login page.
- Repository: https://github.com/revati-jp/website-dev

## Commands

- Clean install: `pnpm install --frozen-lockfile`
- Install deps: `pnpm install`
- Start dev server: `pnpm run dev`
	- `pnpm run licenses` to update licenses data
- Build: `pnpm run build`
- Check & format & lint: `pnpm run check && pnpm run format && pnpm run lint`

## Code Style

- Use TypeScript strict mode.
  - Use `===` and `!==` (Strict Equality).
  - No implicit booleans in conditionals (e.g., `if (0 < count)` or `if (user !== null)`).
- Use SCSS instead of Vanilla CSS.
  - `src/lib/stylesheets/variables/` directory contains utility SCSS files `_color.scss`, `_mixin.scss`, and `_dimension.scss`.
    To use them in SCSS files or `<style lang="scss">` blocks, import as `@use 'stylesheets/variables/color' as *;`.
- Import from `src/lib/` via the `#lib` subpath import with an explicit file extension
  (e.g., `import { foo } from '#lib/scripts/util.ts';`). `$lib` was removed in SvelteKit 3.
- Follow the Svelte 5 best practices.
  - Use [runes](https://svelte.dev/docs/svelte/what-are-runes) instead of [reactive `$:` statements](https://svelte.dev/docs/svelte/legacy-reactive-assignments).

## Other Instructions

- When using the `z-index` property, ensure you update the Z-Index list in `docs/SPECIFICATION.md`.
- When adding new CSS variables (not Sass variables), ensure you update the CSS Variable list in `docs/SPECIFICATION.md`.
- When a `load` function fetches a prerendered endpoint or a file in `static/`, ensure `handleFetch` in `src/hooks.server.ts` responds to it (as it does for `/api/articles/thumbnail-imgs`).
  During SSR, SvelteKit requests such paths over HTTP without cookies, so Cloudflare Access redirects the request on preview deployments and the page fails with 500 Internal Error.
- Commit messages should follow the **Conventional Commits** specification.
  (`<type>[(optional-scope)]: <description>` with optional body and footer)

## Other Docs

- `docs/SPECIFICATION.md`:
	- Z-Index list
	- CSS Variable list (not Sass variables)
	- Font list
	- API Endpoint list
