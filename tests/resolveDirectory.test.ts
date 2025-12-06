import fs from "fs";
import os from "os";
import path from "path";
import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { resolveDirectory } from "../src/utils/resolveDirectory";
import { logger } from "../src/utils/logger";

let tempDir: string;

beforeEach(() => {
    tempDir = fs.mkdtempSync(path.join(os.tmpdir(), "robtic-cli-"));
    vi.spyOn(process, "cwd").mockReturnValue(tempDir);
});

afterEach(() => {
    fs.rmSync(tempDir, { recursive: true, force: true });
    vi.restoreAllMocks();
});

describe("resolveDirectory", () => {
    it("creates a project directory when it does not exist", () => {
        const result = resolveDirectory("my-app");
        expect(result.name).toBe("my-app");
        expect(result.dir).toBe(path.join(tempDir, "my-app"));
        expect(fs.existsSync(result.dir)).toBe(true);
    });

    it("exits when directory already exists with contents", () => {
        const folder = path.join(tempDir, "existing-app");
        fs.mkdirSync(folder, { recursive: true });
        fs.writeFileSync(path.join(folder, "file.txt"), "data");

        const exitSpy = vi
            .spyOn(process, "exit")
            .mockImplementation(((code?: number) => {
                throw new Error(`process.exit(${code})`);
            }) as never);
        vi.spyOn(logger, "error").mockImplementation(() => undefined);

        expect(() => resolveDirectory("existing-app")).toThrow(/process\.exit\(1\)/);
        expect(exitSpy).toHaveBeenCalledWith(1);
    });
});
