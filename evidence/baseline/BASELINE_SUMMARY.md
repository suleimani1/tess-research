# TESS Research - Baseline Evidence

## Environment

TESS Research - Baseline Environment
Date: 2026-12-10 10:07:11
OS: Microsoft Windows NT 10.0.19045.0
Node.js: v22.18.0
pnpm: 12.28.0
Git: git version 2.50.0.windows.1

Installed Dependencies:
Legend: production dependency, optional only, dev only

tess-research@0.1.0 C:\Users\selem\Desktop\projects\tess-research (PRIVATE)
Γöé
Γöé   devDependencies:
Γö£ΓöÇΓöÇ @eslint/js@9.39.5
Γö£ΓöÇΓöÇ @stryker-mutator/core@10.1.1
Γö£ΓöÇΓöÇ @stryker-mutator/vitest-runner@10.1.1
Γö£ΓöÇΓöÇ @types/node@22.20.7
Γö£ΓöÇΓöÇ @vitest/coverage-v8@5.1.2
Γö£ΓöÇΓöÇ @vitest/eslint-plugin@1.6.28
Γö£ΓöÇΓöÇ eslint@9.39.5
Γö£ΓöÇΓöÇ typescript@6.0.3
Γö£ΓöÇΓöÇ typescript-eslint@8.75.0
ΓööΓöÇΓöÇ vitest@5.1.2

10 packages

## Engine Compatibility

No incompatible packages found

## Vitest Results

pnpm.exe : $ vitest run
At C:\Users\selem\AppData\Roaming\npm\pnpm.ps1:14 char:3
+   & "$basedir/node_modules/pnpm/pnpm.exe"   $args
+   ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
    + CategoryInfo          : NotSpecified: ($ vitest run:String) [], RemoteException
    + FullyQualifiedErrorId : NativeCommandError


[1m[30m[46m RUN [49m[39m[22m [36mv5.1.2 [39m[90mC:/Users/selem/Desktop/projects/tess-research[39m

 [32mΓ£ô[39m tests/withdraw.test.ts[2m > [22mwithdraw[2m > [22mwithdraws a valid amount[32m 4[2mms[22m[39m
 [32mΓ£ô[39m tests/withdraw.test.ts[2m > [22mwithdraw[2m > [22mallows withdrawal of the entire balance[32m 1[2mms[22m[39m
 [32mΓ£ô[39m tests/withdraw.test.ts[2m > [22mwithdraw[2m > [22mrejects an amount greater than the balance[32m 2[2mms[22m[39m
 [32mΓ£ô[39m tests/has-passed.test.ts[2m > [22mhasPassed[2m > [22mpasses a student with 75 marks[32m 8[2mms[22m[39m
 [32mΓ£ô[39m tests/has-passed.test.ts[2m > [22mhasPassed[2m > [22mfails a student with 30 marks[32m 1[2mms[22m[39m
 [32mΓ£ô[39m tests/calculate-age.test.ts[2m > [22mcalculateAge[2m > [22mcalculates the age of a person[32m 5[2mms[22m[39m
 [32mΓ£ô[39m tests/calculate-age.test.ts[2m > [22mcalculateAge[2m > [22mcalculates another person's age[32m 1[2mms[22m[39m
 [32mΓ£ô[39m tests/validate-username.test.ts[2m > [22mvalidateUsername[2m > [22maccepts a valid username[32m 5[2mms[22m[39m
 [32mΓ£ô[39m tests/validate-username.test.ts[2m > [22mvalidateUsername[2m > [22mrejects a username with special characters[32m 1[2mms[22m[39m
 [32mΓ£ô[39m tests/calculate-total.test.ts[2m > [22mcalculateTotal[2m > [22mcalculates the total price[32m 4[2mms[22m[39m
 [32mΓ£ô[39m tests/calculate-total.test.ts[2m > [22mcalculateTotal[2m > [22mcalculates another total price[32m 1[2mms[22m[39m
 [32mΓ£ô[39m tests/smoke.test.ts[2m > [22madd[2m > [22madds two positive numbers[32m 5[2mms[22m[39m
 [32mΓ£ô[39m tests/smoke.test.ts[2m > [22madd[2m > [22madds negative numbers[32m 1[2mms[22m[39m
 [32mΓ£ô[39m tests/smoke.test.ts[2m > [22madd[2m > [22madds zero[32m 1[2mms[22m[39m
 [32mΓ£ô[39m tests/calculate-discount.test.ts[2m > [22mcalculateDiscount[2m > [22mcalculates a ten percent discount[32m 5[2mms[22m[39m
 [32mΓ£ô[39m tests/calculate-discount.test.ts[2m > [22mcalculateDiscount[2m > [22mcalculates a twenty percent discount[32m 1[2mms[22m[39m

[2m Test Files [22m [1m[32m7 passed[39m[22m[90m (7)[39m
[2m      Tests [22m [1m[32m16 passed[39m[22m[90m (16)[39m
[2m   Start at [22m 10:12:13
[2m   Duration [22m 10.28s[2m (transform 52%, import 37%, worker 9%, tests 2%)[22m

[2m    Isolate [22m [33m7 workers spawned[39m[2m ┬╖ ~927ms startup each (spawn + environment, per file)[22m
[2m            [22m [2mat least ~5.56s faster with [22m[33misolate: false[39m[2m ΓÇö reuses workers across files instead of one per file[22m


## Coverage Results

pnpm.exe : $ vitest run --coverage
At C:\Users\selem\AppData\Roaming\npm\pnpm.ps1:14 char:3
+   & "$basedir/node_modules/pnpm/pnpm.exe"   $args
+   ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
    + CategoryInfo          : NotSpecified: ($ vitest run --coverage:String) [], RemoteException
    + FullyQualifiedErrorId : NativeCommandError


[1m[30m[46m RUN [49m[39m[22m [36mv5.1.2 [39m[90mC:/Users/selem/Desktop/projects/tess-research[39m
      [2mCoverage enabled with [22m[33mv8[39m

 [32mΓ£ô[39m tests/withdraw.test.ts[2m > [22mwithdraw[2m > [22mwithdraws a valid amount[32m 10[2mms[22m[39m
 [32mΓ£ô[39m tests/withdraw.test.ts[2m > [22mwithdraw[2m > [22mallows withdrawal of the entire balance[32m 1[2mms[22m[39m
 [32mΓ£ô[39m tests/withdraw.test.ts[2m > [22mwithdraw[2m > [22mrejects an amount greater than the balance[32m 4[2mms[22m[39m
 [32mΓ£ô[39m tests/validate-username.test.ts[2m > [22mvalidateUsername[2m > [22maccepts a valid username[32m 6[2mms[22m[39m
 [32mΓ£ô[39m tests/validate-username.test.ts[2m > [22mvalidateUsername[2m > [22mrejects a username with special characters[32m 1[2mms[22m[39m
 [32mΓ£ô[39m tests/calculate-age.test.ts[2m > [22mcalculateAge[2m > [22mcalculates the age of a person[32m 7[2mms[22m[39m
 [32mΓ£ô[39m tests/calculate-age.test.ts[2m > [22mcalculateAge[2m > [22mcalculates another person's age[32m 1[2mms[22m[39m
 [32mΓ£ô[39m tests/calculate-discount.test.ts[2m > [22mcalculateDiscount[2m > [22mcalculates a ten percent discount[32m 4[2mms[22m[39m
 [32mΓ£ô[39m tests/calculate-discount.test.ts[2m > [22mcalculateDiscount[2m > [22mcalculates a twenty percent discount[32m 0[2mms[22m[39m
 [32mΓ£ô[39m tests/smoke.test.ts[2m > [22madd[2m > [22madds two positive numbers[32m 7[2mms[22m[39m
 [32mΓ£ô[39m tests/smoke.test.ts[2m > [22madd[2m > [22madds negative numbers[32m 1[2mms[22m[39m
 [32mΓ£ô[39m tests/smoke.test.ts[2m > [22madd[2m > [22madds zero[32m 1[2mms[22m[39m
 [32mΓ£ô[39m tests/has-passed.test.ts[2m > [22mhasPassed[2m > [22mpasses a student with 75 marks[32m 5[2mms[22m[39m
 [32mΓ£ô[39m tests/has-passed.test.ts[2m > [22mhasPassed[2m > [22mfails a student with 30 marks[32m 1[2mms[22m[39m
 [32mΓ£ô[39m tests/calculate-total.test.ts[2m > [22mcalculateTotal[2m > [22mcalculates the total price[32m 6[2mms[22m[39m
 [32mΓ£ô[39m tests/calculate-total.test.ts[2m > [22mcalculateTotal[2m > [22mcalculates another total price[32m 0[2mms[22m[39m

[2m Test Files [22m [1m[32m7 passed[39m[22m[90m (7)[39m
[2m      Tests [22m [1m[32m16 passed[39m[22m[90m (16)[39m
[2m   Start at [22m 10:13:35
[2m   Duration [22m 5.35s[2m (worker 58%, import 28%, transform 7%, tests 7%)[22m

[2m    Isolate [22m [33m7 workers spawned[39m[2m ┬╖ ~436ms startup each (spawn + environment, per file)[22m
[2m            [22m [2mat least ~2.61s faster with [22m[33misolate: false[39m[2m ΓÇö reuses workers across files instead of one per file[22m

[34m % [39m[2mCoverage report from [22m[33mv8[39m
-------------------|---------|----------|---------|---------|-------------------
File               | % Stmts | % Branch | % Funcs | % Lines | Uncovered Line #s
-------------------|---------|----------|---------|---------|-------------------
All files          |    90.9 |    83.33 |     100 |    90.9 |
 calculate-age.ts  |     100 |      100 |     100 |     100 |
 ...te-discount.ts |     100 |      100 |     100 |     100 |
 ...ulate-total.ts |     100 |      100 |     100 |     100 |
 has-passed.ts     |     100 |      100 |     100 |     100 |
 smoke.ts          |     100 |      100 |     100 |     100 |
 ...te-username.ts |   66.66 |       75 |     100 |   66.66 | 3
 withdraw.ts       |     100 |      100 |     100 |     100 |
-------------------|---------|----------|---------|---------|-------------------

## ESLint Results

pnpm.exe : $ eslint src tests
At C:\Users\selem\AppData\Roaming\npm\pnpm.ps1:14 char:3
+   & "$basedir/node_modules/pnpm/pnpm.exe"   $args
+   ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
    + CategoryInfo          : NotSpecified: ($ eslint src tests:String) [], RemoteException
    + FullyQualifiedErrorId : NativeCommandError


C:\Users\selem\Desktop\projects\tess-research\tests\calculate-discount.test.ts
  5:5  error  Test has no assertions  vitest/expect-expect
  9:5  error  Test has no assertions  vitest/expect-expect

Γ£û 2 problems (2 errors, 0 warnings)

[ELIFECYCLE] Command failed with exit code 1.

## Extended ESLint Results


C:\Users\selem\Desktop\projects\tess-research\tests\calculate-age.test.ts
   5:5  error  Every test should have either `expect.assertions(<number of assertions>)` or `expect.hasAssertions()` as its first expression  vitest/prefer-expect-assertions
  11:5  error  Every test should have either `expect.assertions(<number of assertions>)` or `expect.hasAssertions()` as its first expression  vitest/prefer-expect-assertions

C:\Users\selem\Desktop\projects\tess-research\tests\calculate-discount.test.ts
  5:5  error  Every test should have either `expect.assertions(<number of assertions>)` or `expect.hasAssertions()` as its first expression  vitest/prefer-expect-assertions
  5:5  error  Test has no assertions                                                                                                         vitest/expect-expect
  9:5  error  Every test should have either `expect.assertions(<number of assertions>)` or `expect.hasAssertions()` as its first expression  vitest/prefer-expect-assertions
  9:5  error  Test has no assertions                                                                                                         vitest/expect-expect

C:\Users\selem\Desktop\projects\tess-research\tests\calculate-total.test.ts
  5:5  error  Every test should have either `expect.assertions(<number of assertions>)` or `expect.hasAssertions()` as its first expression  vitest/prefer-expect-assertions
  9:5  error  Every test should have either `expect.assertions(<number of assertions>)` or `expect.hasAssertions()` as its first expression  vitest/prefer-expect-assertions

C:\Users\selem\Desktop\projects\tess-research\tests\has-passed.test.ts
  5:5  error  Every test should have either `expect.assertions(<number of assertions>)` or `expect.hasAssertions()` as its first expression  vitest/prefer-expect-assertions
  9:5  error  Every test should have either `expect.assertions(<number of assertions>)` or `expect.hasAssertions()` as its first expression  vitest/prefer-expect-assertions

C:\Users\selem\Desktop\projects\tess-research\tests\smoke.test.ts
   5:3  error  Every test should have either `expect.assertions(<number of assertions>)` or `expect.hasAssertions()` as its first expression  vitest/prefer-expect-assertions
   9:3  error  Every test should have either `expect.assertions(<number of assertions>)` or `expect.hasAssertions()` as its first expression  vitest/prefer-expect-assertions
  13:3  error  Every test should have either `expect.assertions(<number of assertions>)` or `expect.hasAssertions()` as its first expression  vitest/prefer-expect-assertions

C:\Users\selem\Desktop\projects\tess-research\tests\validate-username.test.ts
  5:5  error  Every test should have either `expect.assertions(<number of assertions>)` or `expect.hasAssertions()` as its first expression  vitest/prefer-expect-assertions
  9:5  error  Every test should have either `expect.assertions(<number of assertions>)` or `expect.hasAssertions()` as its first expression  vitest/prefer-expect-assertions

C:\Users\selem\Desktop\projects\tess-research\tests\withdraw.test.ts
   5:5  error  Every test should have either `expect.assertions(<number of assertions>)` or `expect.hasAssertions()` as its first expression  vitest/prefer-expect-assertions
   9:5  error  Every test should have either `expect.assertions(<number of assertions>)` or `expect.hasAssertions()` as its first expression  vitest/prefer-expect-assertions
  13:5  error  Every test should have either `expect.assertions(<number of assertions>)` or `expect.hasAssertions()` as its first expression  vitest/prefer-expect-assertions

Γ£û 18 problems (18 errors, 0 warnings)


## Mutation Results

pnpm.exe : $ stryker run
At C:\Users\selem\AppData\Roaming\npm\pnpm.ps1:14 char:3
+   & "$basedir/node_modules/pnpm/pnpm.exe"   $args
+   ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
    + CategoryInfo          : NotSpecified: ($ stryker run:String) [], RemoteException
    + FullyQualifiedErrorId : NativeCommandError

[32m10:25:02 (17664) INFO ProjectReader[39m Found 7 of 87 file(s) to be mutated.
[32m10:25:09 (17664) INFO Instrumenter[39m Instrumented 7 source file(s) with 39 mutant(s)
[32m10:25:13 (17664) INFO ConcurrencyTokenProvider[39m Creating 1 test runner process(es).
[32m10:25:18 (17664) INFO BroadcastReporter[39m Detected that current console does not support the "progress" reporter, downgrading to "progress-append-only" reporter
[32m10:25:23 (17664) INFO DryRunExecutor[39m Starting initial test run (vitest test runner with "perTest" coverage analysis). This may take a while.
[32m10:25:32 (17664) INFO DryRunExecutor[39m Initial test run succeeded. Ran 16 tests in 8 seconds (net 56.41299999999865 ms, overhead 8294.587000000001 ms).
Mutation testing 43% (elapsed: <1m, remaining: <1m) 19/39 tested (8 survived, 0 timed out)
Mutation testing 97% (elapsed: <1m, remaining: n/a) 38/39 tested (14 survived, 0 timed out)

All tests
  calculate-age.test.ts
    ~ calculateAge > calculates the age of a person [line 5] (covered 2)
    ~ calculateAge > calculates another person's age [line 11] (covered 2)
  calculate-discount.test.ts
    ~ calculateDiscount > calculates a ten percent discount [line 5] (covered 4)
    ~ calculateDiscount > calculates a twenty percent discount [line 9] (covered 4)
  calculate-total.test.ts
    Γ£ô calculateTotal > calculates the total price [line 5] (killed 1)
    ~ calculateTotal > calculates another total price [line 9] (covered 2)
  has-passed.test.ts
    Γ£ô hasPassed > passes a student with 75 marks [line 5] (killed 3)
    Γ£ô hasPassed > fails a student with 30 marks [line 9] (killed 1)
  smoke.test.ts
    Γ£ô add > adds two positive numbers [line 5] (killed 2)
    ~ add > adds negative numbers [line 9] (covered 2)
    ~ add > adds zero [line 13] (covered 2)
  validate-username.test.ts
    Γ£ô validateUsername > accepts a valid username [line 5] (killed 6)
    Γ£ô validateUsername > rejects a username with special characters [line 9] (killed 2)
  withdraw.test.ts
    Γ£ô withdraw > withdraws a valid amount [line 5] (killed 4)
    Γ£ô withdraw > allows withdrawal of the entire balance [line 9] (killed 1)
    Γ£ô withdraw > rejects an amount greater than the balance [line 13] (killed 3)

[Survived] BlockStatement
src/calculate-age.ts:4:11
-   ): number {

-       return currentYear - birthYear;

-   }

+   ): number {}

Tests ran:
    calculateAge > calculates the age of a person
    calculateAge > calculates another person's age


[Survived] ArithmeticOperator
src/calculate-age.ts:5:12
-       return currentYear - birthYear;

+       return currentYear + birthYear;

Tests ran:
    calculateAge > calculates the age of a person
    calculateAge > calculates another person's age


[Survived] BlockStatement
src/calculate-discount.ts:4:11
-   ): number {

-       return price - (price * discount / 100);

-   }

+   ): number {}

Tests ran:
    calculateDiscount > calculates a ten percent discount
    calculateDiscount > calculates a twenty percent discount


[Survived] ArithmeticOperator
src/calculate-discount.ts:5:12
-       return price - (price * discount / 100);

+       return price + price * discount / 100;

Tests ran:
    calculateDiscount > calculates a ten percent discount
    calculateDiscount > calculates a twenty percent discount


[Survived] ArithmeticOperator
src/calculate-discount.ts:5:21
-       return price - (price * discount / 100);

+       return price - (price * discount * 100);

Tests ran:
    calculateDiscount > calculates a ten percent discount
    calculateDiscount > calculates a twenty percent discount


[Survived] ArithmeticOperator
src/calculate-discount.ts:5:21
-       return price - (price * discount / 100);

+       return price - (price / discount / 100);

Tests ran:
    calculateDiscount > calculates a ten percent discount
    calculateDiscount > calculates a twenty percent discount


[Survived] ArithmeticOperator
src/calculate-total.ts:5:12
-       return price * quantity;

+       return price / quantity;

Tests ran:
    calculateTotal > calculates the total price
    calculateTotal > calculates another total price


[Survived] EqualityOperator
src/has-passed.ts:2:12
-       return mark >= 50;

+       return mark > 50;

Tests ran:
    hasPassed > passes a student with 75 marks
    hasPassed > fails a student with 30 marks


[NoCoverage] BlockStatement
src/validate-username.ts:2:54
-       if (username.length < 3 || username.length > 20) {

-           return false;

-       }

+       if (username.length < 3 || username.length > 20) {}


[NoCoverage] BooleanLiteral
src/validate-username.ts:3:16
-           return false;

+           return true;


[Survived] ConditionalExpression
src/validate-username.ts:2:9
-       if (username.length < 3 || username.length > 20) {

+       if (false) {

Tests ran:
    validateUsername > accepts a valid username
    validateUsername > rejects a username with special characters


[Survived] LogicalOperator
src/validate-username.ts:2:9
-       if (username.length < 3 || username.length > 20) {

+       if (username.length < 3 && username.length > 20) {

Tests ran:
    validateUsername > accepts a valid username
    validateUsername > rejects a username with special characters


[Survived] ConditionalExpression
src/validate-username.ts:2:9
-       if (username.length < 3 || username.length > 20) {

+       if (false || username.length > 20) {

Tests ran:
    validateUsername > accepts a valid username
    validateUsername > rejects a username with special characters


[Survived] EqualityOperator
src/validate-username.ts:2:9
-       if (username.length < 3 || username.length > 20) {

+       if (username.length <= 3 || username.length > 20) {

Tests ran:
    validateUsername > accepts a valid username
    validateUsername > rejects a username with special characters


[Survived] ConditionalExpression
src/validate-username.ts:2:32
-       if (username.length < 3 || username.length > 20) {

+       if (username.length < 3 || false) {

Tests ran:
    validateUsername > accepts a valid username
    validateUsername > rejects a username with special characters


[Survived] EqualityOperator
src/validate-username.ts:2:32
-       if (username.length < 3 || username.length > 20) {

+       if (username.length < 3 || username.length >= 20) {

Tests ran:
    validateUsername > accepts a valid username
    validateUsername > rejects a username with special characters


Ran 1.46 tests per mutant on average.
-----------------------|------------------|----------|-----------|------------|----------|----------|
                       | % Mutation score |          |           |            |          |          |
File                   |  total | covered | # killed | # timeout | # survived | # no cov | # errors |
-----------------------|--------|---------|----------|-----------|------------|----------|----------|
All files              |  58.97 |   62.16 |       23 |         0 |         14 |        2 |        0 |
 calculate-age.ts      |   0.00 |    0.00 |        0 |         0 |          2 |        0 |        0 |
 calculate-discount.ts |   0.00 |    0.00 |        0 |         0 |          4 |        0 |        0 |
 calculate-total.ts    |  50.00 |   50.00 |        1 |         0 |          1 |        0 |        0 |
 has-passed.ts         |  80.00 |   80.00 |        4 |         0 |          1 |        0 |        0 |
 smoke.ts              | 100.00 |  100.00 |        2 |         0 |          0 |        0 |        0 |
 validate-username.ts  |  50.00 |   57.14 |        8 |         0 |          6 |        2 |        0 |
 withdraw.ts           | 100.00 |  100.00 |        8 |         0 |          0 |        0 |        0 |
-----------------------|--------|---------|----------|-----------|------------|----------|----------|
[32m10:25:53 (17664) INFO MutationTestReportHelper[39m Final mutation score of 58.97 is greater than or equal to break threshold 0
[32m10:25:53 (17664) INFO JsonReporter[39m Your report can be found at: file:///C:/Users/selem/Desktop/projects/tess-research/reports/mutation/mutation.json
[32m10:25:54 (17664) INFO HtmlReporter[39m Your report can be found at: file:///C:/Users/selem/Desktop/projects/tess-research/reports/mutation/index.html
[32m10:25:54 (17664) INFO MutationTestExecutor[39m Done in 1 minute and 2 seconds.

## Withdrawal Fault Probe

[
  {
    "balance": 1000,
    "amount": 200,
    "expected": 800,
    "actual": 800,
    "passed": true
  },
  {
    "balance": 1000,
    "amount": 1000,
    "expected": 0,
    "actual": 0,
    "passed": true
  },
  {
    "balance": 1000,
    "amount": 1200,
    "expected": "ERROR",
    "actual": "ERROR",
    "passed": true
  },
  {
    "balance": 1000,
    "amount": 0,
    "expected": "ERROR",
    "actual": 1000,
    "passed": false
  },
  {
    "balance": 1000,
    "amount": -200,
    "expected": "ERROR",
    "actual": 1200,
    "passed": false
  }
]
