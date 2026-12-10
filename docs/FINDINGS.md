# TESS Research - Findings

## Research Status

Baseline experiments completed on 10 December 2026.

## Experimental Environment

- Node.js: 22.18.0
- pnpm: 12.28.0
- TypeScript: 6.0.3
- Vitest: 5.1.2
- ESLint: 9.39.5
- Vitest ESLint Plugin: 1.6.28
- StrykerJS: 10.1.1

## Baseline Results

| Experiment | Tests Passed | Statement Coverage | Branch Coverage | Mutation Score |
|---|---:|---:|---:|---:|
| EXP-01 | 2/2 | 100% | 100% | 0% |
| EXP-02 | 2/2 | 100% | 100% | 0% |
| EXP-03 | 2/2 | 100% | 100% | 50% |
| EXP-04 | 2/2 | 100% | 100% | 80% |
| EXP-05 | 2/2 | 66.66% | 75% | 50% |
| EXP-06 | 3/3 | 100% | 100% | 100% |

Smoke tests are excluded from experimental statistics.

## Mutation Statistics

| Experiment | Total | Killed | Survived | No Coverage |
|---|---:|---:|---:|---:|
| EXP-01 | 4 | 0 | 4 | 0 |
| EXP-02 | 2 | 0 | 2 | 0 |
| EXP-03 | 2 | 1 | 1 | 0 |
| EXP-04 | 5 | 4 | 1 | 0 |
| EXP-05 | 16 | 8 | 6 | 2 |
| EXP-06 | 8 | 8 | 0 | 0 |
| Total | 37 | 21 | 14 | 2 |

Overall experimental mutation score: 56.76%.

## EXP-01: Missing Assertions

ESLint directly detected two tests without assertions
using the vitest/expect-expect rule.

Vitest passed both tests and coverage reached 100%.
All four generated mutants survived.

Missing assertion detection is an existing capability
and is not a novel contribution of TESS.

## EXP-02: Constant Assertions

Both tests passed with 100% coverage.

Both generated mutants survived.

The investigated ESLint configurations did not directly
identify assertions unrelated to the function result.

## EXP-03: Weak Assertions

Both tests passed with 100% coverage.

A multiplication-to-division mutant survived because
the tests only checked whether the result was defined.

The investigated ESLint configurations did not directly
identify this context-specific assertion weakness.

## EXP-04: Missing Boundary Tests

Both tests passed with 100% coverage.

The mutation changing mark >= 50 to mark > 50 survived.

StrykerJS indirectly exposed the missing boundary test.
Testing the value 50 would distinguish these behaviors.

## EXP-05: Unexplored Input Categories

Both tests passed.

Coverage identified an unexecuted validation branch.

Six mutants survived and two were not covered.

Coverage and mutation testing provided evidence of
missing input categories and boundary tests.

## EXP-06: Existing Implementation Defect

All three original tests passed.

Statement, branch, function and line coverage were 100%.

All eight generated mutants were killed.

An independent runtime probe produced these results:

| Balance | Amount | Expected | Actual | Result |
|---:|---:|---|---|---|
| 1000 | 200 | 800 | 800 | Pass |
| 1000 | 1000 | 0 | 0 | Pass |
| 1000 | 1200 | Error | Error | Pass |
| 1000 | 0 | Error | 1000 | Fail |
| 1000 | -200 | Error | 1200 | Fail |

The function fails to reject non-positive withdrawals.

The eight generated mutants did not introduce the
missing non-positive amount validation.

The experiment confirms that complete coverage and
a perfect mutation score do not guarantee correctness.

## Extended ESLint Findings

The extended configuration reported 18 violations,
including three assertion-count violations in smoke tests.

The experimental tests produced:

- Two missing assertion violations.
- Thirteen missing explicit assertion-count declarations.

Assertion-count declarations do not necessarily
guarantee meaningful assertions.

## Preliminary Research Gap

The investigated tools provide valuable but different
information about automated tests.

Potential improvements include:

- Direct identification of ineffective assertions.
- Identification of potentially missing boundary values.
- Identification of unexplored input categories.
- Correlation of static, coverage and mutation evidence.
- Actionable test improvement recommendations.

## Threats to Validity

- Small and deliberately selected experimental programs.
- Limited languages and testing frameworks.
- Dependence on tool versions and configurations.
- Possible overlap between experimental categories.
- Additional existing tools and rules require investigation.
- The withdrawal defect was known before experimentation.

## Conclusion

The baseline experiments support further investigation
and development of TESS.

The results do not establish universal limitations of
existing tools or prove the academic novelty of TESS.

Improved tests and repeated experiments are required
to evaluate the proposed improvements.

## Improved Experimental Results

The original test suites were improved using manually
derived recommendations based on the documented requirements.

### Mutation Score Comparison

| Experiment | Baseline | Improved | Change (pp) |
|---|---:|---:|---:|
| EXP-01 | 0% | 100% | +100 |
| EXP-02 | 0% | 100% | +100 |
| EXP-03 | 50% | 100% | +50 |
| EXP-04 | 80% | 100% | +20 |
| EXP-05 | 50% | 100% | +50 |

For EXP-01 through EXP-05:

- Baseline: 13 of 29 mutants killed.
- Improved: 29 of 29 mutants killed.
- Baseline mutation score: 44.83%.
- Improved mutation score: 100%.
- Improvement: 55.17 percentage points.

Production code and mutation sets remained unchanged
for these five experiments.

### Coverage Results

All improved experimental functions achieved 100%
statement, branch, function and line coverage.

The username validation function improved from
66.66% statement coverage to 100%.

### Test Execution

The original experimental suite contained 13 tests.
The improved experimental suite contained 29 tests.

All 29 improved experimental tests passed after
correcting the withdrawal implementation.

Three smoke tests also passed.

### Static Analysis Results

Recommended ESLint violations decreased from two to zero.

Extended ESLint reported 32 assertion-count violations,
including three smoke test violations.

The increased number of assertion-count violations
reflects the increased number of tests without explicit
assertion-count declarations.

It does not demonstrate reduced test effectiveness.

### Existing Implementation Defect

The withdrawal function originally achieved 100%
coverage and a 100% mutation score.

Adding zero and negative withdrawal tests exposed
the existing missing validation defect.

Before correcting the implementation:

- Three withdrawal tests passed.
- Two withdrawal tests failed.

After correcting the implementation:

- All five withdrawal tests passed.
- All five independent runtime probe cases passed.

### Withdrawal Mutation Results

The corrected withdrawal function generated 14 mutants.

- Killed: 13.
- Survived: 1.
- Mutation score: 92.86%.

The remaining mutant replaces the validation error
message with an empty string.

The tests verify that an error occurs but do not
require a specific error message.

The documented requirement does not specify the
exact error message.

The surviving mutant is therefore not necessarily
a violation of the documented functional requirement.

Withdrawal mutation scores are not directly comparable
because the production implementation changed.

### Overall Improved Mutation Results

Including smoke tests:

- Total mutants: 45.
- Killed: 44.
- Survived: 1.
- Mutation score: 97.78%.

Excluding smoke tests:

- Total mutants: 43.
- Killed: 42.
- Survived: 1.
- Mutation score: 97.67%.

### Interpretation

The experimental results demonstrate that meaningful
assertions, boundary testing and input category
exploration can improve test effectiveness.

They also demonstrate that complete coverage and
a perfect mutation score do not guarantee correctness.

The results support the proposed TESS approach.

However, TESS has not yet been implemented.
The recommendations were manually derived.

Further validation is required to establish automated
detection accuracy, usefulness and academic novelty.
