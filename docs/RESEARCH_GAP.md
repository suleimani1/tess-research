# TESS Research - Preliminary Research Gap

## 1. Problem

Developers use automated test execution, code coverage,
static analysis and mutation testing to evaluate tests.

However, these approaches provide different types of
information about software test effectiveness.

Passing tests and complete code coverage do not
necessarily indicate meaningful verification of behavior.

Mutation testing provides stronger evidence of fault
detection but depends on the generated mutations.

Developers may need additional analysis to identify
missing tests and determine appropriate improvements.

## 2. Experimental Evidence

### Ineffective Assertions

Tests without assertions and tests containing constant
assertions passed with complete code coverage.

Their mutation scores were zero.

Replacing these tests with meaningful assertions
increased their mutation scores to 100%.

### Weak Assertions

A test that checked whether a calculation returned
a defined value failed to detect an arithmetic mutation.

Replacing the assertion with an exact result check
increased the mutation score from 50% to 100%.

### Missing Boundary Values

The passing-mark function achieved complete coverage.

However, a mutation changing the passing condition
from greater-than-or-equal to greater-than survived.

Adding the exact boundary and neighboring inputs
increased the mutation score from 80% to 100%.

### Unexplored Input Categories

The username validation tests omitted important
length boundaries and input categories.

Adding relevant tests increased statement coverage
from 66.66% to 100%.

The mutation score increased from 50% to 100%.

### Existing Implementation Defect

The withdrawal function achieved complete coverage
and killed all eight generated mutants.

Independent runtime testing confirmed that zero
and negative withdrawal amounts were accepted.

Adding the missing tests exposed the defect.

Correcting the implementation resolved the two
observed failures.

## 3. Preliminary Gap Statement

Under the investigated configurations, existing tools
provided complementary but separate evidence about
software test effectiveness.

The experiments identified opportunities for a tool
that combines assertion analysis, boundary analysis,
input category analysis and mutation evidence to
provide contextual test improvement recommendations.

## 4. Proposed Research Direction

Develop a command-line tool that analyzes selected
JavaScript and TypeScript source and test files.

The tool will identify candidate test weaknesses,
correlate available evidence and explain possible
improvements to developers.

## 5. Scope of the Claim

The research does not claim that:

- Existing tools are ineffective.
- Missing assertion detection is a new technique.
- Mutation testing cannot identify missing tests.
- Every surviving mutant represents a defect.
- TESS can discover every possible software fault.
- The proposed combination is academically unique.

Further literature review and system evaluation are
required to establish the final research contribution.

## Conclusion

The experiments demonstrate a practical need for
additional contextual test effectiveness analysis.

They support investigating TESS as a complementary
tool rather than a replacement for existing tools.
