# Agent Guidelines

## Language Policy

- **Source code and comments**: Write all code, identifiers, commit-ready strings, configuration files, and comments in **English**.
- **UI localization**: Keep user-facing strings in `src/lib/i18n.ts` (`ko`, `en`, `ja`) with exact key parity across all locales.

## Code Style and Comments

- Make intent self-evident through clear naming and well-defined module and function responsibilities.
- Avoid comments whenever possible. If a piece of code feels like it requires an explanation, improve the structure, naming, or decomposition first instead of adding a comment.
- Reserve comments strictly for rare, non-obvious invariants, protocol constraints, or external workarounds that cannot be expressed directly in code—and write them concisely in English.

## Development

When starting the dev server, use background mode:

```sh
mise run astro:dev
```

Manage the background server with `mise run astro dev stop`, `mise run astro dev status`, and `mise run astro dev logs`.

## Documentation and Verification

- **Human-authored post originals**: The original source of every post under `src/content/posts/**/*.mdx` is written by a human; AI agents must not modify original post files.
- **Cohesive document structure**: When updating an existing document, integrate new behavior into the appropriate existing section, table, or list—or reorganize headings when a topic outgrows its current layout—rather than appending ad-hoc paragraphs in the middle or at the end. Keep every document aligned with existing formatting conventions so it reads as if designed cohesively from the start.
- Whenever you update localized counterparts of a Markdown/MDX document (such as translations under `src/content/posts/{ko,en,ja}/*.mdx`), keep every translated locale in sync with the original without modifying the human-authored original post (language-specific typo or phrasing fixes that do not change meaning do not require editing other locales).
- When working with Korean (`src/content/posts/ko`) or Japanese (`src/content/posts/ja`) MDX, run `mise run mdx:check` before finishing to catch bold delimiters that render as literal text. Do not require spaces around valid bold text or inline code: `**성능 관점**에서` and adjacent inline code are valid. Use `mise run mdx:fix` to add only the spaces needed by CommonMark's delimiter rules. Do not change code blocks, frontmatter, or link destinations to satisfy the check.
- Run all repository checks from the root before finishing:

```sh
mise run prettier:format:check
mise run mdx:check
```

- Use `mise run prettier:format:fix` to apply formatting fixes.

### Astro References

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
