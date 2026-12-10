# PRELIMINARY RESEARCH REPORT

**Project:** Test Effectiveness Scanning System (TESS)  
**Researcher:** Selemani Jumaa Ramadhani  
**Programme:** BSc. Computer Science, University of Dodoma  
**Date:** 10 December 2026

### 1. Research Background and Problem

Automated software testing helps developers identify faults and improve software reliability. However, passing tests, complete code coverage and high mutation scores do not necessarily indicate effective testing. Tests may contain ineffective assertions or miss important input values. This study investigated how existing tools identify these weaknesses.

### 2. Research Methodology

Controlled experiments were conducted using six TypeScript functions with selected testing weaknesses. Vitest, V8 Coverage, ESLint and StrykerJS were used to evaluate the original tests. The tests were then manually improved and evaluated again using the same tool configurations.

### 3. Experimental Results

| Experimental weakness | Original coverage* | Original mutation score | Improved mutation score |
|---|---:|---:|---:|
| Missing assertions | 100% | 0% | 100% |
| Constant assertions | 100% | 0% | 100% |
| Weak assertions | 100% | 50% | 100% |
| Missing boundary tests | 100% | 80% | 100% |
| Unexplored inputs | 66.66% | 50% | 100% |

*Statement coverage.

For the five comparable experiments, the mutation score increased from **44.83% (13/29 mutants) to 100% (29/29 mutants)** without changing the production code or generated mutation sets.

**Significant finding:** A withdrawal function achieved 100% code coverage and a 100% mutation score despite missing validation for zero and negative withdrawal amounts. Runtime testing confirmed that a negative withdrawal of 200 increased the balance from 1,000 to 1,200. Adding two missing tests exposed the defect, which was then corrected.

### 4. Preliminary Research Gap

The investigated tools provide valuable but different information about test effectiveness. Under the selected configurations, opportunities were identified for additional contextual analysis of ineffective assertions, missing boundary values and unexplored input categories.

### 5. Proposed Solution

TESS is proposed as a command-line tool that will analyze JavaScript and TypeScript tests, identify potential weaknesses, combine available mutation evidence and provide clear test improvement recommendations.

### 6. Conclusion

The experiments demonstrate that complete coverage and perfect mutation scores do not guarantee software correctness. The findings support further development of TESS. However, the recommendations were manually applied, and further evaluation is required to establish automated detection accuracy and the final research contribution.