import { describe, it, expect, afterEach } from "vitest";
import { detectPackageManager } from "../src/utils/detectPM";

const ORIGINAL_UA = process.env.npm_config_user_agent;

afterEach(() => {
    if (ORIGINAL_UA === undefined) {
        delete process.env.npm_config_user_agent;
    } else {
        process.env.npm_config_user_agent = ORIGINAL_UA;
    }
});

describe("detectPackageManager", () => {
    it("detects bun", () => {
        process.env.npm_config_user_agent = "bun/1.0";
        expect(detectPackageManager()).toBe("bun");
    });

    it("detects pnpm", () => {
        process.env.npm_config_user_agent = "pnpm/9.0.0";
        expect(detectPackageManager()).toBe("pnpm");
    });

    it("falls back to npm when user agent missing", () => {
        delete process.env.npm_config_user_agent;
        expect(detectPackageManager()).toBe("npm");
    });
});
