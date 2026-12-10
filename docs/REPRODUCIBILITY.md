# TESS Research - Reproducibility Guide

## Environment

Use the dependency versions recorded in
evidence/baseline/environment.

The experiments used Node.js 22.18.0 and pnpm 12.28.0.

Use the preserved lockfile when installing dependencies.

## Experimental Commits

Baseline experiments:
8de598a

Improved tests exposing the withdrawal defect:
cdb2825

Completed improved experiments:
d04462f

## Available Commands

pnpm typecheck
pnpm test
pnpm coverage
pnpm lint
pnpm mutation

Extended static analysis:

pnpm exec eslint --config eslint.research.config.mjs src tests

Independent withdrawal probe:

node --experimental-strip-types scripts/probe-withdraw.ts

Mutation comparison:

powershell -File scripts/compare-mutation.ps1

## Expected Differences

The baseline contains intentionally ineffective tests.

Recommended ESLint reports missing assertions
during the baseline experiment.

The defect detection commit contains two intentionally
failing withdrawal tests.

The completed improved experiment contains passing tests.

The extended ESLint configuration reports assertion-count
declaration violations.

## Preservation

Raw baseline and improved reports must remain unchanged.

Use a separate Git worktree or research branch when
repeating historical experiments.

Do not overwrite the preserved evidence directories.

## Limitations

Experimental results depend on the recorded environment,
tool versions, configurations and selected programs.

The preliminary research does not evaluate an
implemented TESS system.
