# TESS Research Environment

Date: 2026-12-09
OS: Microsoft Windows NT 10.0.19045.0
Node.js: v22.17.1
pnpm: 12.28.0
Git: git version 2.50.0.windows.1

## Installed Dependencies

Legend: production dependency, optional only, dev only

tess-research@0.1.0 C:\Users\selem\Desktop\projects\tess-research (PRIVATE)
Γöé
Γöé   devDependencies:
Γö£ΓöÇΓöÇ @eslint/js@9.39.5
Γö£ΓöÇΓöÇ @stryker-mutator/core@10.1.1
Γö£ΓöÇΓöÇ @stryker-mutator/vitest-runner@10.1.1
Γö£ΓöÇΓöÇ @types/node@22.20.7
Γö£ΓöÇΓöÇ @vitest/coverage-v8@5.1.2
Γö£ΓöÇΓöÇ @vitest/eslint-plugin@1.6.28
Γö£ΓöÇΓöÇ eslint@9.39.5
Γö£ΓöÇΓöÇ typescript@6.0.3
Γö£ΓöÇΓöÇ typescript-eslint@8.75.0
ΓööΓöÇΓöÇ vitest@5.1.2

10 packages

## Known Compatibility Issues

- TypeScript 7.0.2 was incompatible with ESLint and StrykerJS.
- TypeScript 6.0.3 resolved both failures.
- Some dependencies require Node.js 22.18.0 or newer within the 22.x series.
- All smoke tests currently pass on Node.js 22.17.1.
- Node.js compatibility must be resolved before formal experiments.

## Batch 3 Compatibility Resolution

A portable Node.js 22.18.0 installation was used.

The original global Node.js installation was preserved.

Dependency engine verification reported:
No incompatible packages found.

TypeScript compilation and baseline experiments completed.

The exact experimental environment and configurations
are preserved under evidence/baseline/environment.
