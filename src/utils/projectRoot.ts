import path from "path";

export function resolveProjectRoot(fromDir: string, depthFromProjectRoot: number) {
    let current = fromDir;
    for (let i = 0; i < depthFromProjectRoot; i += 1) {
        current = path.dirname(current);
    }

    if (path.basename(current) === "dist") {
        current = path.dirname(current);
    }

    return current;
}
