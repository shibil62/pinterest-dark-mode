# Contributing

Thanks for your interest in improving Pinterest Dark Mode.

## Getting started

1. Fork the repository and create a branch: `git checkout -b feat/my-change`
2. Load `src/` as an unpacked extension (`chrome://extensions` > Developer mode > Load unpacked).
3. Make your changes and test on the home feed, search results, pin pages, boards and profiles.
4. After editing, click the reload icon on the extension card.

## Guidelines

- Keep the extension dependency-free and permission-minimal.
- Prefer robust selectors. Pinterest class names are hashed and unstable, so use `data-test-id` attributes or structural selectors.
- Use [Conventional Commits](https://www.conventionalcommits.org/) (`feat:`, `fix:`, `docs:`, `chore:`).
- Update `CHANGELOG.md` for user-facing changes.

## Reporting bugs

Open an issue with the bug template and include a screenshot, the page URL type (feed, pin, board) and your browser version.
