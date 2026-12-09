# TESS Research - Experimental Design

## Research Objective

Investigate how existing testing tools identify
weaknesses in automated JavaScript and TypeScript tests.

## Tools Under Investigation

- Vitest
- Vitest V8 Coverage
- ESLint
- Vitest ESLint Plugin
- StrykerJS

## EXP-01: Missing Assertions

Function: calculateDiscount

Known weakness:
Tests execute production code without assertions.

Investigation:
Determine which tools identify missing assertions
or the resulting inability to detect incorrect behavior.

## EXP-02: Constant Assertions

Function: calculateAge

Known weakness:
Assertions compare constant values rather than
the actual function result.

Investigation:
Determine whether existing tools identify
assertions unrelated to production behavior.

## EXP-03: Weak Assertions

Function: calculateTotal

Known weakness:
Tests verify that results are defined but do not
verify their correctness.

Investigation:
Determine whether tools identify weak assertions
or mutations that these assertions fail to detect.

## EXP-04: Missing Boundary Tests

Function: hasPassed

Known weakness:
The passing boundary of 50 is not tested.

Investigation:
Determine whether tools identify the missing
boundary and provide useful improvement guidance.

## EXP-05: Unexplored Input Categories

Function: validateUsername

Known weakness:
Tests omit empty, short, long, whitespace,
numeric and underscore-containing usernames,
as well as exact length boundaries.

Investigation:
Determine which missing categories are exposed
by existing testing and analysis tools.

## EXP-06: Existing Faults and Mutation Limitations

Function: withdraw

Known weakness:
Tests omit zero and negative withdrawal amounts.

Known implementation defect:
The function does not reject these amounts.

Investigation:
Determine whether existing tools expose the defect
or missing validation.

Inspect generated mutants before concluding whether
the defect is represented by the mutation operators.

## EXP-07: Improvement Recommendations

Functions: All experimental functions

Investigation:
Evaluate the usefulness of existing tool diagnostics
and recommendations for improving automated tests.

## Experimental Procedure

1. Record tool versions and configurations.
2. Run the original experimental tests.
3. Collect test execution results.
4. Collect code coverage results.
5. Collect static analysis diagnostics.
6. Collect mutation testing results.
7. Compare findings against known weaknesses.
8. Improve the tests in a separate experimental phase.
9. Repeat the experiments using the same configurations.
10. Compare baseline and improved results.

## Experimental Controls

- Preserve the original experimental code and tests.
- Use the same tool versions for comparable runs.
- Record all configuration changes.
- Investigate relevant ESLint rules beyond defaults.
- Separate tool limitations from configuration limitations.
- Preserve raw reports before running later experiments.
- Keep the smoke test separate from experimental metrics.
- Do not treat execution errors as research findings.
- Do not assume a high mutation score proves correctness.

## Status

Experimental cases prepared.

Formal experimental results have not yet been collected.
