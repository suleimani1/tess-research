# TESS Research - Improved Experimental Evidence

## Environment

TESS Research - Improved Experimental Environment
Date: 2026-12-10 20:02:44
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

## Withdrawal Before Fix


[1m[30m[46m RUN [49m[39m[22m [36mv5.1.2 [39m[90mC:/Users/selem/Desktop/projects/tess-research[39m

 [32mΓ£ô[39m tests/withdraw.test.ts[2m > [22mwithdraw[2m > [22mwithdraws a valid amount[32m 12[2mms[22m[39m
 [32mΓ£ô[39m tests/withdraw.test.ts[2m > [22mwithdraw[2m > [22mallows withdrawal of the entire balance[32m 1[2mms[22m[39m
 [32mΓ£ô[39m tests/withdraw.test.ts[2m > [22mwithdraw[2m > [22mrejects an amount greater than the balance[32m 2[2mms[22m[39m
 [31m├ù[39m tests/withdraw.test.ts[2m > [22mwithdraw[2m > [22mrejects a zero withdrawal amount[32m 29[2mms[22m[39m
[31m   ΓåÆ expected [Function] to throw an error[39m
 [31m├ù[39m tests/withdraw.test.ts[2m > [22mwithdraw[2m > [22mrejects a negative withdrawal amount[32m 8[2mms[22m[39m
[31m   ΓåÆ expected [Function] to throw an error[39m
pnpm.exe :
At C:\Users\selem\AppData\Roaming\npm\pnpm.ps1:14 char:3
+   & "$basedir/node_modules/pnpm/pnpm.exe"   $args
+   ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
    + CategoryInfo          : NotSpecified: (:String) [], RemoteException
    + FullyQualifiedErrorId : NativeCommandError

[31mΓÄ»ΓÄ»ΓÄ»ΓÄ»ΓÄ»ΓÄ»ΓÄ»[39m[1m[41m Failed Tests 2 [49m[22m[31mΓÄ»ΓÄ»ΓÄ»ΓÄ»ΓÄ»ΓÄ»ΓÄ»[39m

[41m[1m FAIL [22m[49m tests/withdraw.test.ts[2m > [22mwithdraw[2m > [22mrejects a zero withdrawal amount

[31m[1mAssertionError[22m: expected [Function] to throw an error[39m
[2m Test Files [22m [1m[31m1 failed[39m[22m[90m (1)[39m
[2m      Tests [22m [1m[31m2 failed[39m[22m[2m | [22m[1m[32m3 passed[39m[22m[90m (5)[39m
[2m   Start at [22m 20:04:58
[2m   Duration [22m 3.00s[2m (transform 50%, import 35%, tests 8%, worker 7%)[22m

[36m [2mΓ¥»[22m tests/withdraw.test.ts:[2m19:41[22m[39m
    [90m 17|[39m
    [90m 18|[39m     [34mit[39m([32m"rejects a zero withdrawal amount"[39m[33m,[39m () [33m=>[39m {
    [90m 19|[39m         [34mexpect[39m(() [33m=>[39m [34mwithdraw[39m([34m1000[39m[33m,[39m
[34m0[39m))[33m.[39m[34mtoThrow[39m()[33m;[39m
    [90m   |[39m                                         [31m^[39m
    [90m 20|[39m     })[33m;[39m
    [90m 21|[39m

[31m[2mΓÄ»ΓÄ»ΓÄ»ΓÄ»ΓÄ»ΓÄ»ΓÄ»ΓÄ»ΓÄ»ΓÄ»ΓÄ»ΓÄ»ΓÄ»ΓÄ»ΓÄ»ΓÄ»ΓÄ»ΓÄ»ΓÄ»ΓÄ»ΓÄ»ΓÄ»ΓÄ»ΓÄ»[1/2]ΓÄ»[22m[39m

[41m[1m FAIL [22m[49m tests/withdraw.test.ts[2m > [22mwithdraw[2m > [22mrejects a negative withdrawal amount
[31m[1mAssertionError[22m: expected [Function] to throw an error[39m
[36m [2mΓ¥»[22m tests/withdraw.test.ts:[2m23:44[22m[39m
    [90m 21|[39m
    [90m 22|[39m     [34mit[39m([32m"rejects a negative withdrawal amount"[39m[33m,[39m () [33m=>[39m {
    [90m 23|[39m         [34mexpect[39m(() [33m=>[39m [34mwithdraw[39m([34m1000[39m[33m,[39m
[33m-[39m[34m200[39m))[33m.[39m[34mtoThrow[39m()[33m;[39m
    [90m   |[39m                                            [31m^[39m
    [90m 24|[39m     })[33m;[39m
    [90m 25|[39m })[33m;[39m

[31m[2mΓÄ»ΓÄ»ΓÄ»ΓÄ»ΓÄ»ΓÄ»ΓÄ»ΓÄ»ΓÄ»ΓÄ»ΓÄ»ΓÄ»ΓÄ»ΓÄ»ΓÄ»ΓÄ»ΓÄ»ΓÄ»ΓÄ»ΓÄ»ΓÄ»ΓÄ»ΓÄ»ΓÄ»[2/2]ΓÄ»[22m[39m


## Withdrawal After Fix


[1m[30m[46m RUN [49m[39m[22m [36mv5.1.2 [39m[90mC:/Users/selem/Desktop/projects/tess-research[39m

 [32mΓ£ô[39m tests/withdraw.test.ts[2m > [22mwithdraw[2m > [22mwithdraws a valid amount[32m 8[2mms[22m[39m
 [32mΓ£ô[39m tests/withdraw.test.ts[2m > [22mwithdraw[2m > [22mallows withdrawal of the entire balance[32m 2[2mms[22m[39m
 [32mΓ£ô[39m tests/withdraw.test.ts[2m > [22mwithdraw[2m > [22mrejects an amount greater than the balance[32m 4[2mms[22m[39m
 [32mΓ£ô[39m tests/withdraw.test.ts[2m > [22mwithdraw[2m > [22mrejects a zero withdrawal amount[32m 2[2mms[22m[39m
 [32mΓ£ô[39m tests/withdraw.test.ts[2m > [22mwithdraw[2m > [22mrejects a negative withdrawal amount[32m 1[2mms[22m[39m

[2m Test Files [22m [1m[32m1 passed[39m[22m[90m (1)[39m
[2m      Tests [22m [1m[32m5 passed[39m[22m[90m (5)[39m
[2m   Start at [22m 20:10:13
[2m   Duration [22m 1.23s[2m (transform 60%, import 32%, worker 4%, tests 4%)[22m


## Independent Fault Probe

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
    "actual": "ERROR",
    "passed": true
  },
  {
    "balance": 1000,
    "amount": -200,
    "expected": "ERROR",
    "actual": "ERROR",
    "passed": true
  }
]

## Vitest Results

pnpm.exe : $ vitest run
At C:\Users\selem\AppData\Roaming\npm\pnpm.ps1:14 char:3
+   & "$basedir/node_modules/pnpm/pnpm.exe"   $args
+   ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
    + CategoryInfo          : NotSpecified: ($ vitest run:String) [], RemoteException
    + FullyQualifiedErrorId : NativeCommandError


[1m[30m[46m RUN [49m[39m[22m [36mv5.1.2 [39m[90mC:/Users/selem/Desktop/projects/tess-research[39m

 [32mΓ£ô[39m tests/smoke.test.ts[2m > [22madd[2m > [22madds two positive numbers[32m 6[2mms[22m[39m
 [32mΓ£ô[39m tests/smoke.test.ts[2m > [22madd[2m > [22madds negative numbers[32m 1[2mms[22m[39m
 [32mΓ£ô[39m tests/smoke.test.ts[2m > [22madd[2m > [22madds zero[32m 1[2mms[22m[39m
 [32mΓ£ô[39m tests/has-passed.test.ts[2m > [22mhasPassed[2m > [22mpasses a student with 75 marks[32m 6[2mms[22m[39m
 [32mΓ£ô[39m tests/has-passed.test.ts[2m > [22mhasPassed[2m > [22mfails a student with 30 marks[32m 1[2mms[22m[39m
 [32mΓ£ô[39m tests/has-passed.test.ts[2m > [22mhasPassed[2m > [22mfails a student immediately below the boundary[32m 0[2mms[22m[39m
 [32mΓ£ô[39m tests/has-passed.test.ts[2m > [22mhasPassed[2m > [22mpasses a student at the exact boundary[32m 1[2mms[22m[39m
 [32mΓ£ô[39m tests/has-passed.test.ts[2m > [22mhasPassed[2m > [22mpasses a student immediately above the boundary[32m 1[2mms[22m[39m
 [32mΓ£ô[39m tests/validate-username.test.ts[2m > [22mvalidateUsername[2m > [22maccepts a valid username[32m 7[2mms[22m[39m
 [32mΓ£ô[39m tests/validate-username.test.ts[2m > [22mvalidateUsername[2m > [22mrejects a username with special characters[32m 2[2mms[22m[39m
 [32mΓ£ô[39m tests/validate-username.test.ts[2m > [22mvalidateUsername[2m > [22mrejects an empty username[32m 1[2mms[22m[39m
 [32mΓ£ô[39m tests/validate-username.test.ts[2m > [22mvalidateUsername[2m > [22mrejects a username below the minimum length[32m 1[2mms[22m[39m
 [32mΓ£ô[39m tests/validate-username.test.ts[2m > [22mvalidateUsername[2m > [22maccepts the exact minimum length[32m 1[2mms[22m[39m
 [32mΓ£ô[39m tests/validate-username.test.ts[2m > [22mvalidateUsername[2m > [22maccepts a username above the minimum length[32m 0[2mms[22m[39m
 [32mΓ£ô[39m tests/validate-username.test.ts[2m > [22mvalidateUsername[2m > [22maccepts a username below the maximum length[32m 1[2mms[22m[39m
 [32mΓ£ô[39m tests/validate-username.test.ts[2m > [22mvalidateUsername[2m > [22maccepts the exact maximum length[32m 1[2mms[22m[39m
 [32mΓ£ô[39m tests/validate-username.test.ts[2m > [22mvalidateUsername[2m > [22mrejects a username above the maximum length[32m 2[2mms[22m[39m
 [32mΓ£ô[39m tests/validate-username.test.ts[2m > [22mvalidateUsername[2m > [22mrejects whitespace[32m 1[2mms[22m[39m
 [32mΓ£ô[39m tests/validate-username.test.ts[2m > [22mvalidateUsername[2m > [22maccepts numeric characters[32m 1[2mms[22m[39m
 [32mΓ£ô[39m tests/validate-username.test.ts[2m > [22mvalidateUsername[2m > [22maccepts underscores[32m 0[2mms[22m[39m
 [32mΓ£ô[39m tests/validate-username.test.ts[2m > [22mvalidateUsername[2m > [22maccepts uppercase letters[32m 0[2mms[22m[39m
 [32mΓ£ô[39m tests/withdraw.test.ts[2m > [22mwithdraw[2m > [22mwithdraws a valid amount[32m 5[2mms[22m[39m
 [32mΓ£ô[39m tests/withdraw.test.ts[2m > [22mwithdraw[2m > [22mallows withdrawal of the entire balance[32m 1[2mms[22m[39m
 [32mΓ£ô[39m tests/withdraw.test.ts[2m > [22mwithdraw[2m > [22mrejects an amount greater than the balance[32m 2[2mms[22m[39m
 [32mΓ£ô[39m tests/withdraw.test.ts[2m > [22mwithdraw[2m > [22mrejects a zero withdrawal amount[32m 1[2mms[22m[39m
 [32mΓ£ô[39m tests/withdraw.test.ts[2m > [22mwithdraw[2m > [22mrejects a negative withdrawal amount[32m 1[2mms[22m[39m
 [32mΓ£ô[39m tests/calculate-total.test.ts[2m > [22mcalculateTotal[2m > [22mcalculates the total price[32m 6[2mms[22m[39m
 [32mΓ£ô[39m tests/calculate-total.test.ts[2m > [22mcalculateTotal[2m > [22mcalculates another total price[32m 1[2mms[22m[39m
 [32mΓ£ô[39m tests/calculate-age.test.ts[2m > [22mcalculateAge[2m > [22mcalculates the age of a person[32m 5[2mms[22m[39m
 [32mΓ£ô[39m tests/calculate-age.test.ts[2m > [22mcalculateAge[2m > [22mcalculates another person's age[32m 1[2mms[22m[39m
 [32mΓ£ô[39m tests/calculate-discount.test.ts[2m > [22mcalculateDiscount[2m > [22mcalculates a ten percent discount[32m 6[2mms[22m[39m
 [32mΓ£ô[39m tests/calculate-discount.test.ts[2m > [22mcalculateDiscount[2m > [22mcalculates a twenty percent discount[32m 1[2mms[22m[39m

[2m Test Files [22m [1m[32m7 passed[39m[22m[90m (7)[39m
[2m      Tests [22m [1m[32m32 passed[39m[22m[90m (32)[39m
[2m   Start at [22m 20:12:58
[2m   Duration [22m 4.86s[2m (import 45%, transform 42%, worker 7%, tests 6%)[22m

[2m    Isolate [22m [33m7 workers spawned[39m[2m ┬╖ ~412ms startup each (spawn + environment, per file)[22m
[2m            [22m [2mat least ~2.47s faster with [22m[33misolate: false[39m[2m ΓÇö reuses workers across files instead of one per file[22m


## Coverage Results

pnpm.exe : $ vitest run --coverage
At C:\Users\selem\AppData\Roaming\npm\pnpm.ps1:14 char:3
+   & "$basedir/node_modules/pnpm/pnpm.exe"   $args
+   ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
    + CategoryInfo          : NotSpecified: ($ vitest run --coverage:String) [], RemoteException
    + FullyQualifiedErrorId : NativeCommandError


[1m[30m[46m RUN [49m[39m[22m [36mv5.1.2 [39m[90mC:/Users/selem/Desktop/projects/tess-research[39m
      [2mCoverage enabled with [22m[33mv8[39m

 [32mΓ£ô[39m tests/smoke.test.ts[2m > [22madd[2m > [22madds two positive numbers[32m 9[2mms[22m[39m
 [32mΓ£ô[39m tests/smoke.test.ts[2m > [22madd[2m > [22madds negative numbers[32m 1[2mms[22m[39m
 [32mΓ£ô[39m tests/smoke.test.ts[2m > [22madd[2m > [22madds zero[32m 2[2mms[22m[39m
 [32mΓ£ô[39m tests/withdraw.test.ts[2m > [22mwithdraw[2m > [22mwithdraws a valid amount[32m 7[2mms[22m[39m
 [32mΓ£ô[39m tests/withdraw.test.ts[2m > [22mwithdraw[2m > [22mallows withdrawal of the entire balance[32m 1[2mms[22m[39m
 [32mΓ£ô[39m tests/withdraw.test.ts[2m > [22mwithdraw[2m > [22mrejects an amount greater than the balance[32m 3[2mms[22m[39m
 [32mΓ£ô[39m tests/withdraw.test.ts[2m > [22mwithdraw[2m > [22mrejects a zero withdrawal amount[32m 1[2mms[22m[39m
 [32mΓ£ô[39m tests/withdraw.test.ts[2m > [22mwithdraw[2m > [22mrejects a negative withdrawal amount[32m 1[2mms[22m[39m
 [32mΓ£ô[39m tests/validate-username.test.ts[2m > [22mvalidateUsername[2m > [22maccepts a valid username[32m 6[2mms[22m[39m
 [32mΓ£ô[39m tests/validate-username.test.ts[2m > [22mvalidateUsername[2m > [22mrejects a username with special characters[32m 1[2mms[22m[39m
 [32mΓ£ô[39m tests/validate-username.test.ts[2m > [22mvalidateUsername[2m > [22mrejects an empty username[32m 0[2mms[22m[39m
 [32mΓ£ô[39m tests/validate-username.test.ts[2m > [22mvalidateUsername[2m > [22mrejects a username below the minimum length[32m 0[2mms[22m[39m
 [32mΓ£ô[39m tests/validate-username.test.ts[2m > [22mvalidateUsername[2m > [22maccepts the exact minimum length[32m 0[2mms[22m[39m
 [32mΓ£ô[39m tests/validate-username.test.ts[2m > [22mvalidateUsername[2m > [22maccepts a username above the minimum length[32m 0[2mms[22m[39m
 [32mΓ£ô[39m tests/validate-username.test.ts[2m > [22mvalidateUsername[2m > [22maccepts a username below the maximum length[32m 0[2mms[22m[39m
 [32mΓ£ô[39m tests/validate-username.test.ts[2m > [22mvalidateUsername[2m > [22maccepts the exact maximum length[32m 0[2mms[22m[39m
 [32mΓ£ô[39m tests/validate-username.test.ts[2m > [22mvalidateUsername[2m > [22mrejects a username above the maximum length[32m 0[2mms[22m[39m
 [32mΓ£ô[39m tests/validate-username.test.ts[2m > [22mvalidateUsername[2m > [22mrejects whitespace[32m 1[2mms[22m[39m
 [32mΓ£ô[39m tests/validate-username.test.ts[2m > [22mvalidateUsername[2m > [22maccepts numeric characters[32m 0[2mms[22m[39m
 [32mΓ£ô[39m tests/validate-username.test.ts[2m > [22mvalidateUsername[2m > [22maccepts underscores[32m 0[2mms[22m[39m
 [32mΓ£ô[39m tests/validate-username.test.ts[2m > [22mvalidateUsername[2m > [22maccepts uppercase letters[32m 0[2mms[22m[39m
 [32mΓ£ô[39m tests/calculate-age.test.ts[2m > [22mcalculateAge[2m > [22mcalculates the age of a person[32m 6[2mms[22m[39m
 [32mΓ£ô[39m tests/calculate-age.test.ts[2m > [22mcalculateAge[2m > [22mcalculates another person's age[32m 1[2mms[22m[39m
 [32mΓ£ô[39m tests/has-passed.test.ts[2m > [22mhasPassed[2m > [22mpasses a student with 75 marks[32m 7[2mms[22m[39m
 [32mΓ£ô[39m tests/has-passed.test.ts[2m > [22mhasPassed[2m > [22mfails a student with 30 marks[32m 1[2mms[22m[39m
 [32mΓ£ô[39m tests/has-passed.test.ts[2m > [22mhasPassed[2m > [22mfails a student immediately below the boundary[32m 0[2mms[22m[39m
 [32mΓ£ô[39m tests/has-passed.test.ts[2m > [22mhasPassed[2m > [22mpasses a student at the exact boundary[32m 0[2mms[22m[39m
 [32mΓ£ô[39m tests/has-passed.test.ts[2m > [22mhasPassed[2m > [22mpasses a student immediately above the boundary[32m 0[2mms[22m[39m
 [32mΓ£ô[39m tests/calculate-total.test.ts[2m > [22mcalculateTotal[2m > [22mcalculates the total price[32m 5[2mms[22m[39m
 [32mΓ£ô[39m tests/calculate-total.test.ts[2m > [22mcalculateTotal[2m > [22mcalculates another total price[32m 1[2mms[22m[39m
 [32mΓ£ô[39m tests/calculate-discount.test.ts[2m > [22mcalculateDiscount[2m > [22mcalculates a ten percent discount[32m 5[2mms[22m[39m
 [32mΓ£ô[39m tests/calculate-discount.test.ts[2m > [22mcalculateDiscount[2m > [22mcalculates a twenty percent discount[32m 1[2mms[22m[39m

[2m Test Files [22m [1m[32m7 passed[39m[22m[90m (7)[39m
[2m      Tests [22m [1m[32m32 passed[39m[22m[90m (32)[39m
[2m   Start at [22m 20:13:35
[2m   Duration [22m 5.34s[2m (worker 50%, import 34%, transform 9%, tests 8%)[22m

[2m    Isolate [22m [33m7 workers spawned[39m[2m ┬╖ ~493ms startup each (spawn + environment, per file)[22m
[2m            [22m [2mat least ~2.96s faster with [22m[33misolate: false[39m[2m ΓÇö reuses workers across files instead of one per file[22m

[34m % [39m[2mCoverage report from [22m[33mv8[39m
-------------------|---------|----------|---------|---------|-------------------
File               | % Stmts | % Branch | % Funcs | % Lines | Uncovered Line #s
-------------------|---------|----------|---------|---------|-------------------
All files          |     100 |      100 |     100 |     100 |
 calculate-age.ts  |     100 |      100 |     100 |     100 |
 ...te-discount.ts |     100 |      100 |     100 |     100 |
 ...ulate-total.ts |     100 |      100 |     100 |     100 |
 has-passed.ts     |     100 |      100 |     100 |     100 |
 smoke.ts          |     100 |      100 |     100 |     100 |
 ...te-username.ts |     100 |      100 |     100 |     100 |
 withdraw.ts       |     100 |      100 |     100 |     100 |
-------------------|---------|----------|---------|---------|-------------------

## ESLint Results

pnpm.exe : $ eslint src tests
At C:\Users\selem\AppData\Roaming\npm\pnpm.ps1:14 char:3
+   & "$basedir/node_modules/pnpm/pnpm.exe"   $args
+   ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
    + CategoryInfo          : NotSpecified: ($ eslint src tests:String) [], RemoteException
    + FullyQualifiedErrorId : NativeCommandError


## Extended ESLint Results


C:\Users\selem\Desktop\projects\tess-research\tests\calculate-age.test.ts
  5:5  error  Every test should have either `expect.assertions(<number of assertions>)` or `expect.hasAssertions()` as its first expression  vitest/prefer-expect-assertions
  9:5  error  Every test should have either `expect.assertions(<number of assertions>)` or `expect.hasAssertions()` as its first expression  vitest/prefer-expect-assertions

C:\Users\selem\Desktop\projects\tess-research\tests\calculate-discount.test.ts
  5:5  error  Every test should have either `expect.assertions(<number of assertions>)` or `expect.hasAssertions()` as its first expression  vitest/prefer-expect-assertions
  9:5  error  Every test should have either `expect.assertions(<number of assertions>)` or `expect.hasAssertions()` as its first expression  vitest/prefer-expect-assertions

C:\Users\selem\Desktop\projects\tess-research\tests\calculate-total.test.ts
  5:5  error  Every test should have either `expect.assertions(<number of assertions>)` or `expect.hasAssertions()` as its first expression  vitest/prefer-expect-assertions
  9:5  error  Every test should have either `expect.assertions(<number of assertions>)` or `expect.hasAssertions()` as its first expression  vitest/prefer-expect-assertions

C:\Users\selem\Desktop\projects\tess-research\tests\has-passed.test.ts
   5:5  error  Every test should have either `expect.assertions(<number of assertions>)` or `expect.hasAssertions()` as its first expression  vitest/prefer-expect-assertions
   9:5  error  Every test should have either `expect.assertions(<number of assertions>)` or `expect.hasAssertions()` as its first expression  vitest/prefer-expect-assertions
  13:5  error  Every test should have either `expect.assertions(<number of assertions>)` or `expect.hasAssertions()` as its first expression  vitest/prefer-expect-assertions
  17:5  error  Every test should have either `expect.assertions(<number of assertions>)` or `expect.hasAssertions()` as its first expression  vitest/prefer-expect-assertions
  21:5  error  Every test should have either `expect.assertions(<number of assertions>)` or `expect.hasAssertions()` as its first expression  vitest/prefer-expect-assertions

C:\Users\selem\Desktop\projects\tess-research\tests\smoke.test.ts
   5:3  error  Every test should have either `expect.assertions(<number of assertions>)` or `expect.hasAssertions()` as its first expression  vitest/prefer-expect-assertions
   9:3  error  Every test should have either `expect.assertions(<number of assertions>)` or `expect.hasAssertions()` as its first expression  vitest/prefer-expect-assertions
  13:3  error  Every test should have either `expect.assertions(<number of assertions>)` or `expect.hasAssertions()` as its first expression  vitest/prefer-expect-assertions

C:\Users\selem\Desktop\projects\tess-research\tests\validate-username.test.ts
   5:5  error  Every test should have either `expect.assertions(<number of assertions>)` or `expect.hasAssertions()` as its first expression  vitest/prefer-expect-assertions
   9:5  error  Every test should have either `expect.assertions(<number of assertions>)` or `expect.hasAssertions()` as its first expression  vitest/prefer-expect-assertions
  13:5  error  Every test should have either `expect.assertions(<number of assertions>)` or `expect.hasAssertions()` as its first expression  vitest/prefer-expect-assertions
  17:5  error  Every test should have either `expect.assertions(<number of assertions>)` or `expect.hasAssertions()` as its first expression  vitest/prefer-expect-assertions
  21:5  error  Every test should have either `expect.assertions(<number of assertions>)` or `expect.hasAssertions()` as its first expression  vitest/prefer-expect-assertions
  25:5  error  Every test should have either `expect.assertions(<number of assertions>)` or `expect.hasAssertions()` as its first expression  vitest/prefer-expect-assertions
  29:5  error  Every test should have either `expect.assertions(<number of assertions>)` or `expect.hasAssertions()` as its first expression  vitest/prefer-expect-assertions
  33:5  error  Every test should have either `expect.assertions(<number of assertions>)` or `expect.hasAssertions()` as its first expression  vitest/prefer-expect-assertions
  37:5  error  Every test should have either `expect.assertions(<number of assertions>)` or `expect.hasAssertions()` as its first expression  vitest/prefer-expect-assertions
  41:5  error  Every test should have either `expect.assertions(<number of assertions>)` or `expect.hasAssertions()` as its first expression  vitest/prefer-expect-assertions
  45:5  error  Every test should have either `expect.assertions(<number of assertions>)` or `expect.hasAssertions()` as its first expression  vitest/prefer-expect-assertions
  49:5  error  Every test should have either `expect.assertions(<number of assertions>)` or `expect.hasAssertions()` as its first expression  vitest/prefer-expect-assertions
  53:5  error  Every test should have either `expect.assertions(<number of assertions>)` or `expect.hasAssertions()` as its first expression  vitest/prefer-expect-assertions

C:\Users\selem\Desktop\projects\tess-research\tests\withdraw.test.ts
   5:5  error  Every test should have either `expect.assertions(<number of assertions>)` or `expect.hasAssertions()` as its first expression  vitest/prefer-expect-assertions
   9:5  error  Every test should have either `expect.assertions(<number of assertions>)` or `expect.hasAssertions()` as its first expression  vitest/prefer-expect-assertions
  13:5  error  Every test should have either `expect.assertions(<number of assertions>)` or `expect.hasAssertions()` as its first expression  vitest/prefer-expect-assertions
  18:5  error  Every test should have either `expect.assertions(<number of assertions>)` or `expect.hasAssertions()` as its first expression  vitest/prefer-expect-assertions
  22:5  error  Every test should have either `expect.assertions(<number of assertions>)` or `expect.hasAssertions()` as its first expression  vitest/prefer-expect-assertions

Γ£û 32 problems (32 errors, 0 warnings)


## Mutation Results

pnpm.exe : $ stryker run
At C:\Users\selem\AppData\Roaming\npm\pnpm.ps1:14 char:3
+   & "$basedir/node_modules/pnpm/pnpm.exe"   $args
+   ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
    + CategoryInfo          : NotSpecified: ($ stryker run:String) [], RemoteException
    + FullyQualifiedErrorId : NativeCommandError

[32m20:16:13 (18284) INFO ProjectReader[39m Found 7 of 110 file(s) to be mutated.
[32m20:16:16 (18284) INFO Instrumenter[39m Instrumented 7 source file(s) with 45 mutant(s)
[32m20:16:18 (18284) INFO ConcurrencyTokenProvider[39m Creating 1 test runner process(es).
[32m20:16:22 (18284) INFO BroadcastReporter[39m Detected that current console does not support the "progress" reporter, downgrading to "progress-append-only" reporter
[32m20:16:25 (18284) INFO DryRunExecutor[39m Starting initial test run (vitest test runner with "perTest" coverage analysis). This may take a while.
[32m20:16:32 (18284) INFO DryRunExecutor[39m Initial test run succeeded. Ran 32 tests in 5 seconds (net 80.12900000000445 ms, overhead 5058.870999999996 ms).
Mutation testing 37% (elapsed: <1m, remaining: <1m) 17/45 tested (0 survived, 0 timed out)
Mutation testing 83% (elapsed: <1m, remaining: <1m) 34/45 tested (0 survived, 0 timed out)

All tests
  calculate-age.test.ts
    Γ£ô calculateAge > calculates the age of a person [line 5] (killed 2)
    ~ calculateAge > calculates another person's age [line 9] (covered 2)
  calculate-discount.test.ts
    Γ£ô calculateDiscount > calculates a ten percent discount [line 5] (killed 4)
    ~ calculateDiscount > calculates a twenty percent discount [line 9] (covered 4)
  calculate-total.test.ts
    Γ£ô calculateTotal > calculates the total price [line 5] (killed 2)
    ~ calculateTotal > calculates another total price [line 9] (covered 2)
  has-passed.test.ts
    Γ£ô hasPassed > passes a student with 75 marks [line 5] (killed 3)
    Γ£ô hasPassed > fails a student with 30 marks [line 9] (killed 1)
    ~ hasPassed > fails a student immediately below the boundary [line 13] (covered 5)
    Γ£ô hasPassed > passes a student at the exact boundary [line 17] (killed 1)
    ~ hasPassed > passes a student immediately above the boundary [line 21] (covered 5)
  smoke.test.ts
    Γ£ô add > adds two positive numbers [line 5] (killed 2)
    ~ add > adds negative numbers [line 9] (covered 2)
    ~ add > adds zero [line 13] (covered 2)
  validate-username.test.ts
    Γ£ô validateUsername > accepts a valid username [line 5] (killed 6)
    Γ£ô validateUsername > rejects a username with special characters [line 9] (killed 2)
    Γ£ô validateUsername > rejects an empty username [line 13] (killed 1)
    Γ£ô validateUsername > rejects a username below the minimum length [line 17] (killed 4)
    Γ£ô validateUsername > accepts the exact minimum length [line 21] (killed 1)
    ~ validateUsername > accepts a username above the minimum length [line 25] (covered 14)
    ~ validateUsername > accepts a username below the maximum length [line 29] (covered 14)
    Γ£ô validateUsername > accepts the exact maximum length [line 33] (killed 1)
    Γ£ô validateUsername > rejects a username above the maximum length [line 37] (killed 1)
    ~ validateUsername > rejects whitespace [line 41] (covered 14)
    ~ validateUsername > accepts numeric characters [line 45] (covered 14)
    ~ validateUsername > accepts underscores [line 49] (covered 14)
    ~ validateUsername > accepts uppercase letters [line 53] (covered 14)
  withdraw.test.ts
    Γ£ô withdraw > withdraws a valid amount [line 5] (killed 6)
    Γ£ô withdraw > allows withdrawal of the entire balance [line 9] (killed 1)
    Γ£ô withdraw > rejects an amount greater than the balance [line 13] (killed 3)
    Γ£ô withdraw > rejects a zero withdrawal amount [line 18] (killed 3)
    ~ withdraw > rejects a negative withdrawal amount [line 22] (covered 7)

[Survived] StringLiteral
src/withdraw.ts:6:25
-           throw new Error("Withdrawal amount must be positive");
+           throw new Error("");
Tests ran:
    withdraw > rejects a zero withdrawal amount
    withdraw > rejects a negative withdrawal amount


Ran 1.91 tests per mutant on average.
-----------------------|------------------|----------|-----------|------------|----------|----------|
                       | % Mutation score |          |           |            |          |          |
File                   |  total | covered | # killed | # timeout | # survived | # no cov | # errors |
-----------------------|--------|---------|----------|-----------|------------|----------|----------|
All files              |  97.78 |   97.78 |       44 |         0 |          1 |        0 |        0 |
 calculate-age.ts      | 100.00 |  100.00 |        2 |         0 |          0 |        0 |        0 |
 calculate-discount.ts | 100.00 |  100.00 |        4 |         0 |          0 |        0 |        0 |
 calculate-total.ts    | 100.00 |  100.00 |        2 |         0 |          0 |        0 |        0 |
 has-passed.ts         | 100.00 |  100.00 |        5 |         0 |          0 |        0 |        0 |
 smoke.ts              | 100.00 |  100.00 |        2 |         0 |          0 |        0 |        0 |
 validate-username.ts  | 100.00 |  100.00 |       16 |         0 |          0 |        0 |        0 |
 withdraw.ts           |  92.86 |   92.86 |       13 |         0 |          1 |        0 |        0 |
-----------------------|--------|---------|----------|-----------|------------|----------|----------|
[32m20:16:58 (18284) INFO MutationTestReportHelper[39m Final mutation score of 97.78 is greater than or equal to break threshold 0
[32m20:16:58 (18284) INFO JsonReporter[39m Your report can be found at: file:///C:/Users/selem/Desktop/projects/tess-research/reports/mutation/mutation.json
[32m20:16:58 (18284) INFO HtmlReporter[39m Your report can be found at: file:///C:/Users/selem/Desktop/projects/tess-research/reports/mutation/index.html
[32m20:16:58 (18284) INFO MutationTestExecutor[39m Done in 46 seconds.

## Mutation Comparison

[
    {
        "File":  "validate-username.ts",
        "BaselineMutants":  16,
        "ImprovedMutants":  16,
        "BaselineKilled":  8,
        "ImprovedKilled":  16,
        "BaselineScore":  50,
        "ImprovedScore":  100,
        "Difference":  50,
        "Comparable":  true
    },
    {
        "File":  "calculate-age.ts",
        "BaselineMutants":  2,
        "ImprovedMutants":  2,
        "BaselineKilled":  0,
        "ImprovedKilled":  2,
        "BaselineScore":  0,
        "ImprovedScore":  100,
        "Difference":  100,
        "Comparable":  true
    },
    {
        "File":  "calculate-discount.ts",
        "BaselineMutants":  4,
        "ImprovedMutants":  4,
        "BaselineKilled":  0,
        "ImprovedKilled":  4,
        "BaselineScore":  0,
        "ImprovedScore":  100,
        "Difference":  100,
        "Comparable":  true
    },
    {
        "File":  "calculate-total.ts",
        "BaselineMutants":  2,
        "ImprovedMutants":  2,
        "BaselineKilled":  1,
        "ImprovedKilled":  2,
        "BaselineScore":  50,
        "ImprovedScore":  100,
        "Difference":  50,
        "Comparable":  true
    },
    {
        "File":  "has-passed.ts",
        "BaselineMutants":  5,
        "ImprovedMutants":  5,
        "BaselineKilled":  4,
        "ImprovedKilled":  5,
        "BaselineScore":  80,
        "ImprovedScore":  100,
        "Difference":  20,
        "Comparable":  true
    },
    {
        "File":  "withdraw.ts",
        "BaselineMutants":  8,
        "ImprovedMutants":  14,
        "BaselineKilled":  8,
        "ImprovedKilled":  13,
        "BaselineScore":  100,
        "ImprovedScore":  92.86,
        "Difference":  null,
        "Comparable":  false
    }
]

## Aggregate Comparison

{
    "BaselineDetected":  13,
    "BaselineValidMutants":  29,
    "BaselineScore":  44.83,
    "ImprovedDetected":  29,
    "ImprovedValidMutants":  29,
    "ImprovedScore":  100
}
