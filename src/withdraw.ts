export function withdraw(
    balance: number,
    amount: number
): number {
    if (amount <= 0) {
        throw new Error("Withdrawal amount must be positive");
    }

    if (amount > balance) {
        throw new Error("Insufficient balance");
    }

    return balance - amount;
}
