export function validatePackageName(name: string) {
    return /^[a-z0-9-_]+$/.test(name);
}
