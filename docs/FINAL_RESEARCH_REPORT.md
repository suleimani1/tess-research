# PRELIMINARY RESEARCH REPORT

## Test Effectiveness Scanning System (TESS)

Researcher: Selemani Jumaa Ramadhani
Programme: BSc. Computer Science
Institution: University of Dodoma
Date: 10 December 2026

## Abstract

Automated software testing helps developers identify
faults and improve software reliability. However,
passing tests and high code coverage do not necessarily
indicate effective testing.

This study investigated six TypeScript functions using
Vitest, V8 coverage, ESLint and StrykerJS. The original
tests contained selected weaknesses, including missing
assertions, constant assertions, weak assertions,
missing boundary values and unexplored input categories.

For five directly comparable experiments, manually
improving the tests increased the aggregate mutation
score from 44.83% to 100%. Another experiment confirmed
an existing implementation defect despite complete
coverage and a perfect mutation score.

The results support further investigation of TESS,
a proposed command-line tool for contextual test
effectiveness analysis and recommendations.

## 1. Introduction

Automated testing is widely used to verify software
behavior. Test execution, code coverage, static analysis
and mutation testing provide important information
about software quality.

However, these approaches measure different aspects
of testing. Developers may need additional analysis
to identify ineffective assertions, missing inputs
and appropriate test improvements.

## 2. Research Objectives

- Investigate selected existing testing tools.
- Identify test weaknesses under controlled conditions.
- Evaluate manually applied test improvements.
- Establish a preliminary direction for TESS development.

## 3. Research Methodology

A controlled experimental approach was used.

Six TypeScript functions were prepared with documented
behavior and selected testing weaknesses.

The investigated tools were:

- Vitest 5.1.2.
- V8 coverage through Vitest.
- ESLint 9.39.5.
- Vitest ESLint plugin 1.6.28.
- StrykerJS 10.1.1.

The baseline tests were executed before improvements.

Test assertions and inputs were then improved manually
according to the documented requirements.

The experiments were repeated using the same
dependency versions and configurations.

Production code remained unchanged for five experiments.

The withdrawal implementation was corrected separately
after additional tests exposed its existing defect.

## 4. Experimental Results

| Experiment | Baseline Tests | Improved Tests | Baseline Mutation | Improved Mutation |
|---|---:|---:|---:|---:|
| Missing assertions | 2 | 2 | 0% | 100% |
| Constant assertions | 2 | 2 | 0% | 100% |
| Weak assertions | 2 | 2 | 50% | 100% |
| Missing boundary values | 2 | 5 | 80% | 100% |
| Unexplored input categories | 2 | 13 | 50% | 100% |
| Withdrawal defect | 3 | 5 | 100% | 92.86% |

The withdrawal mutation scores are not directly
comparable because the production code changed.

### 4.1 Comparable Mutation Results

Baseline:
13 of 29 mutants killed, giving 44.83%.

Improved:
29 of 29 mutants killed, giving 100%.

Improvement:
55.17 percentage points.

All five comparable mutation sets were verified using
mutation types, replacements and source locations.

### 4.2 Coverage Results

The username validation function originally achieved
66.66% statement coverage and 75% branch coverage.

After improvements, all experimental functions achieved
100% statement, branch, function and line coverage.

### 4.3 Test Execution

All 13 original experimental tests passed.

After improving the tests and correcting the withdrawal
implementation, all 29 experimental tests passed.

Smoke tests were excluded from research statistics.

### 4.4 Static Analysis

Recommended ESLint detected two missing assertions
during the baseline experiments.

After improvements, recommended ESLint reported no errors.

The extended configuration reported missing explicit
assertion-count declarations.

These declarations do not independently establish
meaningful behavioral verification.

## 5. Existing Implementation Defect

The withdrawal function originally achieved 100%
coverage and a 100% mutation score.

All eight generated mutants were killed.

However, the function did not reject zero or negative
withdrawal amounts as required.

An independent runtime probe confirmed:

| Balance | Amount | Expected | Actual |
|---:|---:|---|---|
| 1000 | 0 | Error | 1000 |
| 1000 | -200 | Error | 1200 |

Adding tests for these inputs produced two failures.

After correcting the implementation, all five
withdrawal tests and all five runtime probe cases passed.

This demonstrates that complete coverage and perfect
mutation scores do not guarantee software correctness.

## 6. Remaining Surviving Mutant

The corrected withdrawal implementation generated
14 mutants, of which 13 were killed.

The surviving mutant replaced an error message
with an empty string.

The documented requirement specified rejection of
invalid withdrawal amounts but did not require
a particular error message.

This demonstrates the importance of interpreting
mutation results in relation to software requirements.

## 7. Preliminary Research Gap

The investigated tools provide useful but complementary
information about software test effectiveness.

Under the selected configurations, opportunities
were identified for additional contextual assertion
analysis, missing input identification and combined
test improvement recommendations.

Existing capabilities must be reused where appropriate.

The study does not establish that all existing tools
lack these capabilities.

## 8. Proposed Solution

TESS is proposed as a command-line tool for JavaScript
and TypeScript projects using Vitest.

The proposed system will:

- Analyze missing, constant and potentially weak assertions.
- Identify potentially missing boundary values.
- Identify relevant unexplored input categories.
- Import and correlate StrykerJS mutation evidence.
- Provide contextual test improvement recommendations.
- Produce terminal and JSON reports.

The system will complement existing testing tools.

## 9. Limitations

- Six small controlled experimental functions were used.
- The selected weaknesses were known before testing.
- Recommendations were manually derived.
- Only selected tool configurations were evaluated.
- TESS has not yet been implemented.
- Automated detection accuracy remains unvalidated.
- Academic novelty has not been established.

## 10. Conclusion

The preliminary experiments demonstrate that passing
tests, complete code coverage and high mutation scores
do not necessarily guarantee effective software testing.

Meaningful assertions, boundary testing and exploration
of input categories improved mutation detection in
the selected experiments.

The results support further development and evaluation
of the proposed TESS system.

## 11. Supporting Evidence

- docs/REQUIREMENTS.md
- docs/EXPERIMENTS.md
- docs/FINDINGS.md
- docs/SYSTEM_COMPARISON.md
- docs/RECOMMENDATION_ASSESSMENT.md
- evidence/baseline/
- evidence/improved/

The baseline experiments are preserved in commit 8de598a.

The defect detection stage is preserved in commit cdb2825.

The improved experiments are preserved in commit d04462f.
