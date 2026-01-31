# ITPM Assignment 01 (Playwright)

Simple Playwright test project.

## Prerequisites
- Node.js (LTS recommended)

## Setup
```bash
npm install
```

Install Playwright browsers (first time only):
```bash
npx playwright install
```

## Run tests
```bash
npm test
```

Run tests with UI mode:
```bash
npm run test:ui
```

## View HTML report
```bash
npm run report
```

## Project structure
- `tests/` — Playwright tests (example: `singlishToSinhala.spec.js`)
- `playwright.config.js` — Playwright configuration
- `playwright-report/` — HTML report output
- `test-results/` — test artifacts (screenshots, traces, etc.)
