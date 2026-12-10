import { withdraw } from "../src/withdraw.ts";

const cases = [
    { balance: 1000, amount: 200, expected: 800 },
    { balance: 1000, amount: 1000, expected: 0 },
    { balance: 1000, amount: 1200, expected: "ERROR" },
    { balance: 1000, amount: 0, expected: "ERROR" },
    { balance: 1000, amount: -200, expected: "ERROR" },
];

const results = cases.map((testCase) => {
    let actual: number | string;

    try {
        actual = withdraw(testCase.balance, testCase.amount);
    } catch {
        actual = "ERROR";
    }

    return {
        ...testCase,
        actual,
        passed: actual === testCase.expected,
    };
});

console.log(JSON.stringify(results, null, 2));
