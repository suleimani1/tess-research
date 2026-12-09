export function withdraw(
    balance: number,
    amount: number
): number {
    if (amount > balance) {
        throw new Error("Insufficient balance");
    }

    return balance - amount;
}
