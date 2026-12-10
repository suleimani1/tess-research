# TESS Research - Proposed Contributions

## System Name

Test Effectiveness Scanning System (TESS).

## Main Objective

Design and develop a command-line tool for automated
test effectiveness analysis in JavaScript and
TypeScript projects.

## Contribution 1: Assertion Effectiveness Analysis

Analyze recognized assertions and their relationship
to the behavior being tested.

Identify:

- Missing recognized assertions.
- Constant assertions.
- Self-comparison assertions.
- Potentially weak assertions.

Missing assertion detection is an established capability.

The proposed improvement focuses on contextual analysis
and integration with other test effectiveness evidence.

## Contribution 2: Boundary and Input-Space Analysis

Analyze supported source code conditions, parameter
types and existing test inputs.

Identify potentially missing:

- Exact decision boundaries.
- Neighboring boundary values.
- Zero and negative numeric inputs.
- Empty string inputs.
- String length categories.
- Other relevant supported input categories.

Recommendations must consider known input constraints.

Missing inputs are candidate weaknesses, not automatic
proof of implementation defects.

## Contribution 3: Evidence Correlation

Import available StrykerJS mutation reports.

Optionally import compatible code coverage reports.

Associate findings with relevant source locations,
test files, assertions and input values.

Combine related findings and avoid duplicate warnings.

## Contribution 4: Contextual Recommendations

Explain:

- What weakness was identified.
- Where it was identified.
- Why it may reduce test effectiveness.
- Which evidence supports the finding.
- How the developer could investigate or improve it.

Recommendations must distinguish confirmed findings
from uncertain or heuristic findings.

## Contribution 5: Local Developer Workflow

Provide a command-line interface with readable terminal
reports and structured JSON output.

Support static analysis without mutation reports.

Do not require cloud services or artificial intelligence.

Do not modify source code or tests automatically.

## MVP Scope

- JavaScript and TypeScript.
- Vitest test files.
- Selected statically analyzable functions.
- Rule-based analysis.
- StrykerJS report integration.
- Terminal and JSON reports.

Coverage integration is an optional extension subject
to implementation time and approved project scope.

## Research Status

All contributions are proposed.

The preliminary experiments evaluated manually applied
recommendations rather than an implemented TESS system.

Automated detection accuracy and usefulness remain
subject to future validation.
