# TESS - Future System Validation Strategy

## 1. Objective

Evaluate the accuracy, effectiveness, performance
and usability of the implemented TESS system.

## 2. Evaluation Dataset

Prepare JavaScript and TypeScript projects containing:

- Known test weaknesses.
- Correct and meaningful tests.
- Missing boundary cases.
- Unexplored input categories.
- Intentionally selected implementation defects.
- Real-world test structures where practical.

Include both positive and negative examples.

Separate development examples from final evaluation
examples to reduce overfitting.

The preliminary research examples may be used for
development but must not be the only evaluation dataset.

## 3. Detection Accuracy

Create independently reviewed expected findings.

Compare TESS findings with the expected findings.

True Positive:
A correctly reported weakness.

False Positive:
A reported weakness that is not supported.

False Negative:
A known weakness that TESS fails to identify.

Precision = TP / (TP + FP)

Recall = TP / (TP + FN)

F1 = 2 * Precision * Recall / (Precision + Recall)

Report undefined metrics explicitly where their
denominators are zero.

Report results for individual detection rules and
the complete evaluated dataset.

## 4. Mutation Testing Evaluation

Execute the original tests using StrykerJS.

Record the original mutation results.

Execute TESS and preserve its recommendations.

Improve tests using the recommendations.

Repeat mutation testing using identical production
code, configurations and dependency versions.

Verify equivalent generated mutation sets.

Compare mutation scores and individual mutant outcomes.

Do not treat a perfect mutation score as proof
of complete software correctness.

## 5. Independent Fault Detection

Prepare a correct reference implementation according
to independently specified requirements.

Create separate faulty implementation versions.

Select realistic defects, including missing validation
and behavior not represented by the evaluated mutants.

Keep the selected faulty versions separate from
recommendation generation.

Run original tests against each faulty version.

Generate TESS recommendations using the reference
implementation and original tests.

Improve the tests according to the recommendations.

Run improved tests against the same faulty versions.

Fault detection rate =
    Detected faulty versions / Total faulty versions * 100

Report results separately for faults represented
and not represented by the evaluated mutation set.

Do not count tool execution failures as fault detection.

## 6. Existing Tool Comparison

Compare TESS with relevant capabilities of:

- Vitest.
- V8 coverage.
- ESLint and Vitest ESLint plugin.
- StrykerJS.

Use documented and appropriate configurations.

Distinguish direct diagnostics from indirect evidence.

Compare combined workflows as well as individual tools
where practical.

## 7. Performance Evaluation

Record:

- Number of analyzed source files.
- Number of analyzed test files.
- Total analysis duration.
- Peak memory consumption.
- Tool configuration and hardware specifications.

Evaluate static analysis separately from external
mutation testing execution.

Repeat performance measurements and report variability.

## 8. Usability Evaluation

Recruit suitable developers or computer science students
subject to institutional approval.

Ask participants to investigate selected test weaknesses
with and without TESS where practical.

Measure:

- Time required to identify weaknesses.
- Understanding of diagnostic explanations.
- Usefulness of recommendations.
- Ease of using the command-line interface.

Obtain consent before collecting participant data.

## 9. Threats to Validity

- Limited evaluation datasets.
- Researcher bias in expected findings.
- Differences between developer skill levels.
- Dependency on supported frameworks.
- Potential false positive recommendations.
- Overlap between development and evaluation examples.
- Dependence on external mutation testing tools.

## Conclusion

The implemented TESS system must be evaluated
independently of the preliminary research results.

Improvement targets must not be reported as actual
system performance before validation.
