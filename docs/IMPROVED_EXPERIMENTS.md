# TESS Research - Improved Experiments

## Objective

Investigate whether manually applied test improvement
recommendations increase test effectiveness.

## Experimental Controls

- Preserve all baseline evidence.
- Use the same dependency versions and tool configurations.
- Preserve production code for EXP-01 through EXP-05.
- Preserve original test inputs for EXP-01 through EXP-03.
- Exclude smoke tests from research statistics.
- Record withdrawal test failures before correcting the code.
- Evaluate withdrawal mutation results separately.

## Applied Recommendations

| Experiment | Improvement |
|---|---|
| EXP-01 | Add meaningful assertions |
| EXP-02 | Assert actual function results |
| EXP-03 | Replace weak assertions with exact checks |
| EXP-04 | Add boundary values 49, 50 and 51 |
| EXP-05 | Add missing input categories and length boundaries |
| EXP-06 | Test zero and negative withdrawal amounts |

## Expected Outcomes

- Improved assertion effectiveness.
- Increased mutation detection.
- Improved coverage of previously unexplored branches.
- Detection of an existing implementation defect.
- Improved software correctness after defect correction.

## Evaluation

Compare baseline and improved experimental results.

Investigate remaining surviving and uncovered mutants.

Compare mutation scores directly only where production
code and generated mutation sets remain equivalent.

## Limitations

Recommendations were manually derived and implemented.

TESS has not yet been implemented.

The experiments evaluate the proposed improvement
approach, not an automated TESS implementation.

The selected programs are small controlled examples.

## Status

Improved experiments completed.
Results reviewed and documented in FINDINGS.md.
