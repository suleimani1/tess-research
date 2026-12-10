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
