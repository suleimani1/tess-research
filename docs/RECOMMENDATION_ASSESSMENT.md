# EXP-07: Improvement Recommendation Assessment

## Assessment Scale

0 - No relevant information.
1 - Indirect signal or metric.
2 - Identifies the specific weakness.
3 - Identifies and explains the weakness.
4 - Identifies, explains and recommends an actionable improvement.

## Preliminary Assessment

| Experiment | Vitest | Coverage | ESLint | Extended ESLint | StrykerJS |
|---|---:|---:|---:|---:|---:|
| EXP-01 | 0 | 0 | 2 | 2 | 1 |
| EXP-02 | 0 | 0 | 0 | 0 | 1 |
| EXP-03 | 0 | 0 | 0 | 0 | 1 |
| EXP-04 | 0 | 0 | 0 | 0 | 1 |
| EXP-05 | 0 | 1 | 0 | 0 | 1 |
| EXP-06 | 0 | 0 | 0 | 0 | 0 |

## Evidence

EXP-01:
ESLint explicitly reports missing assertions.
StrykerJS reports four surviving mutants.

EXP-02:
StrykerJS reports two surviving mutants.

EXP-03:
StrykerJS reports a surviving arithmetic mutation.

EXP-04:
StrykerJS reports a surviving equality mutation.

EXP-05:
Coverage reports an uncovered validation branch.
StrykerJS reports surviving and uncovered mutants.

EXP-06:
The investigated tools did not expose the known
missing validation in their baseline reports.

The independent runtime probe confirmed the defect.

## Limitations

The assessment is specific to the selected experiments
and investigated configurations.

The scoring system is a research-specific rubric,
not a standardized software testing metric.

Scores evaluate relevant diagnostic information,
not the overall quality of each tool.

The assessment remains preliminary until additional
relevant configurations and reporting features are reviewed.
