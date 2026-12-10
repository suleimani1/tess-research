# TESS Research

Preliminary research for the Test Effectiveness
Scanning System (TESS).

## Overview

This repository investigates weaknesses in automated
software tests using controlled TypeScript experiments.

The research evaluates Vitest, V8 coverage, ESLint
and StrykerJS before and after manually applied
test improvements.

## Research Status

Preliminary experimental research completed.

TESS implementation and independent system validation
are planned future activities.

## Key Findings

- Passing tests can contain ineffective assertions.
- Complete code coverage does not guarantee effective tests.
- Perfect mutation scores do not guarantee correctness.
- Meaningful assertions and relevant inputs can improve
  mutation detection.
- Surviving mutants require contextual interpretation.

## Experimental Results

| Metric | Baseline | Improved |
|---|---:|---:|
| Experimental tests | 13 | 29 |
| Comparable mutants killed | 13/29 | 29/29 |
| Comparable mutation score | 44.83% | 100% |
| Username statement coverage | 66.66% | 100% |
| Recommended ESLint errors | 2 | 0 |

The comparable mutation results exclude the withdrawal
and smoke functions.

The withdrawal experiment independently confirmed
an existing validation defect despite complete coverage
and a perfect baseline mutation score.

## Proposed System

TESS is proposed as a command-line tool for analyzing
JavaScript and TypeScript test effectiveness.

The planned system combines static assertion analysis,
boundary analysis, input category analysis and
mutation evidence to produce contextual recommendations.

## Research Documentation

- [Supervisor Report](docs/SUPERVISOR_REPORT.md)
- [Final Research Report](docs/FINAL_RESEARCH_REPORT.md)
- [Experimental Findings](docs/FINDINGS.md)
- [Experimental Requirements](docs/REQUIREMENTS.md)
- [Experimental Methodology](docs/EXPERIMENTS.md)
- [Improved Experiments](docs/IMPROVED_EXPERIMENTS.md)
- [System Comparison](docs/SYSTEM_COMPARISON.md)
- [Research Gap](docs/RESEARCH_GAP.md)
- [Recommendation Assessment](docs/RECOMMENDATION_ASSESSMENT.md)
- [Proposed Contributions](docs/PROPOSED_CONTRIBUTIONS.md)
- [Detection Rules](docs/DETECTION_RULES.md)
- [Validation Strategy](docs/VALIDATION_STRATEGY.md)
- [Reproducibility Guide](docs/REPRODUCIBILITY.md)
- [Experimental Environment](docs/ENVIRONMENT.md)

## Evidence

- evidence/baseline/
- evidence/improved/
- evidence/final/

## Historical Experiments

| Stage | Commit |
|---|---|
| Baseline experiments | 8de598a |
| Existing defect exposed | cdb2825 |
| Improved experiments | d04462f |

## Development Environment

- Node.js 22.18.0
- pnpm 12.28.0
- TypeScript 6.0.3
- Vitest 5.1.2
- ESLint 9.39.5
- StrykerJS 10.1.1

## Limitations

The research uses small controlled experimental programs.

The recommendations were manually derived and applied.

The proposed TESS system has not yet been implemented.

Automated detection accuracy, usability and academic
novelty require further investigation.

## Researcher

Selemani Jumaa Ramadhani

BSc. Computer Science

University of Dodoma
