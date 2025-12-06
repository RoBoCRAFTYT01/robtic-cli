import { describe, it, expect } from "vitest";
import { validatePackageName } from "../src/utils/validateName";

describe("validatePackageName", () => {
    it("accepts lowercase, numbers, dashes and underscores", () => {
        expect(validatePackageName("valid-name_123")).toBe(true);
    });

    it("rejects uppercase characters", () => {
        expect(validatePackageName("Invalid")).toBe(false);
    });

    it("rejects spaces", () => {
        expect(validatePackageName("bad name")).toBe(false);
    });
});
