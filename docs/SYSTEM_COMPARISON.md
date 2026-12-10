# TESS Research - Existing System Comparison

## Objective

Investigate existing software testing tools and identify
potential improvements in test effectiveness analysis.

## 1. Vitest

Purpose:
Execute automated JavaScript and TypeScript tests.

Strengths:
- Automated test execution.
- Multiple assertion matchers.
- Assertion-count verification.
- Configurable assertion requirements.
- Integration with coverage tools.

Experimental observation:
All original experimental tests passed despite known
testing weaknesses.

Limitation observed:
Passing tests did not establish assertion effectiveness
or identify the missing withdrawal validation.

Missing assertion detection is already supported through
appropriate Vitest configuration.

## 2. V8 Coverage

Purpose:
Measure executed statements, branches, functions and lines.

Strengths:
- Identifies unexecuted code.
- Provides measurable coverage information.
- Supports identification of untested branches.

Experimental observation:
Five experimental functions achieved complete coverage
despite known test weaknesses or implementation defects.

Limitation observed:
Coverage did not establish whether executed behavior
was meaningfully verified by assertions.

## 3. ESLint and Vitest ESLint Plugin

Purpose:
Analyze source code and test code using static rules.

Strengths:
- Missing assertion detection.
- Assertion usage validation.
- Conditional assertion detection.
- Configurable testing conventions.
- Extensible rule system.

Experimental observation:
Recommended ESLint detected two missing assertion errors.

The extended configuration identified missing explicit
assertion-count declarations.

Neither investigated configuration directly identified
the constant assertions, contextual weak assertions,
missing boundary values or missing withdrawal validation.

Limitation:
These findings apply to the investigated configurations,
not every available ESLint rule or extension.

## 4. StrykerJS

Purpose:
Evaluate test effectiveness using mutation testing.

Strengths:
- Automatically generates mutations.
- Identifies surviving and uncovered mutants.
- Provides mutation locations and replacement details.
- Supports per-test mutation coverage analysis.
- Produces machine-readable reports.

Experimental observation:
StrykerJS exposed weaknesses in EXP-01 through EXP-05
through surviving or uncovered mutants.

The original withdrawal function killed all eight
generated mutants despite an existing validation defect.

Limitation observed:
Mutation results depend on the generated mutant set.

A perfect mutation score does not guarantee that all
required behavior has been tested.

## 5. Related Testing Approaches

Boundary value analysis identifies important values
around decision boundaries.

Equivalence partitioning groups inputs into categories
that are expected to exhibit similar behavior.

Property-based testing generates inputs to evaluate
developer-defined properties.

These are established testing approaches and are not
new contributions of TESS.

Property-based testing tools were not experimentally
evaluated during this preliminary investigation.

## 6. Comparison

| Capability | Vitest | V8 | ESLint | StrykerJS | Proposed TESS |
|---|---|---|---|---|---|
| Test execution | Yes | No | No | Uses runner | Integrate |
| Code coverage | Integrate | Yes | No | Mutant coverage | Import |
| Missing assertions | Configurable | No | Yes | Indirect | Yes |
| Constant assertions | Not observed | No | Not observed | Indirect | Planned |
| Contextual weak assertions | Not observed | No | Not observed | Indirect | Planned |
| Missing boundary inputs | Not observed | Indirect | Not observed | Indirect | Planned |
| Unexplored input categories | Not observed | Indirect | Not observed | Indirect | Planned |
| Combined diagnostic evidence | Limited | Coverage | Static rules | Mutation evidence | Planned |
| Contextual recommendations | Limited | Coverage gaps | Rule-based | Mutation details | Planned |

Not observed means the capability was not demonstrated
under the investigated configurations.

The TESS column represents proposed functionality.

## 7. Documentation Sources

Reviewed on 10 December 2026.

- Vitest assertion configuration:
  https://vitest.dev/config/expect

- Vitest assertion API:
  https://vitest.dev/api/expect

- Vitest ESLint plugin:
  https://github.com/vitest-dev/eslint-plugin-vitest

- ESLint constant condition rule:
  https://eslint.org/docs/latest/rules/no-constant-condition

- ESLint constant binary expression rule:
  https://eslint.org/docs/latest/rules/no-constant-binary-expression

- StrykerJS configuration:
  https://github.com/stryker-mutator/stryker-js/blob/master/docs/configuration.md

## Conclusion

Existing tools provide important and complementary
software testing capabilities.

TESS proposes to combine selected capabilities with
contextual analysis and test improvement recommendations.

The investigation supports further development but does
not establish exhaustive tool limitations or novelty.
