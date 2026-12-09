export function validateUsername(username: string): boolean {
    if (username.length < 3 || username.length > 20) {
        return false;
    }

    return /^[a-zA-Z0-9_]+$/.test(username);
}
