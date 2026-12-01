# CR-Demo

A tiny TypeScript shopping-cart library used to demo [CodeRabbit](https://coderabbit.ai) AI code reviews.

## Setup

```bash
npm install
npm test        # vitest
npm run start   # run the sample script
npm run typecheck
```

## Running the CodeRabbit demo

CodeRabbit reviews **pull requests**, so you need a GitHub repo:

1. `git init && git add . && git commit -m "Initial commit"`
2. Create a GitHub repo and push `main`.
3. Install the CodeRabbit GitHub App (https://github.com/apps/coderabbitai) on that repo.
4. Create a branch and add some code to review:
   ```bash
   git checkout -b feature/user-service
   cp demo/buggy-userService.ts.txt src/userService.ts
   git add . && git commit -m "Add user service" && git push -u origin feature/user-service
   ```
5. Open a PR into `main`. CodeRabbit posts a summary, a walkthrough, and inline comments
   (hardcoded secret, SQL/command injection, off-by-one, missing error handling, `any` types).

Try also commenting on the PR: `@coderabbitai review`, `@coderabbitai generate docstrings`,
or ask it questions about the diff. Review behavior is configured in `.coderabbit.yaml`.

## Layout

- `src/cart.ts` – cart with validation and integer-cent math
- `src/discount.ts` – percent discount
- `src/format.ts` – currency formatting
- `test/` – vitest tests
- `demo/` – intentionally flawed code to use in a demo PR
