import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { logger, logStep } from "./logger.js";
import type { TemplateAnswers } from "../types/templates.js";
import { resolveProjectRoot } from "./projectRoot.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const TEMPLATE_ROOT = path.join(resolveProjectRoot(__dirname, 2), "templates");

export interface CopyTemplateOptions {
    answers: TemplateAnswers;
    projectDir: string;
    projectName: string;
}

export async function copyTemplate(options: CopyTemplateOptions) {
    const templateDir = resolveTemplatePath(options.answers);
    if (!fs.existsSync(templateDir)) {
        logger.error(`Template directory not found: ${templateDir}`);
        process.exit(1);
    }

    logStep(`Scaffolding project from ${path.relative(process.cwd(), templateDir) || templateDir}`);
    await copyDirectory(templateDir, options.projectDir);
    await updatePackageName(options);
}

function resolveTemplatePath(answers: TemplateAnswers) {
    if (answers.library === "discord.py") {
        return path.join(TEMPLATE_ROOT, "discord.py");
    }

    const languageDir = answers.language === "javascript" ? "js" : "ts";
    return path.join(TEMPLATE_ROOT, "discord.js", languageDir);
}

async function copyDirectory(source: string, destination: string) {
    const entries = await fs.promises.readdir(source, { withFileTypes: true });
    await fs.promises.mkdir(destination, { recursive: true });

    await Promise.all(
        entries.map(async (entry) => {
            const srcPath = path.join(source, entry.name);
            const destPath = path.join(destination, entry.name);

            if (entry.isDirectory()) {
                await copyDirectory(srcPath, destPath);
                return;
            }

            if (entry.isSymbolicLink()) {
                const link = await fs.promises.readlink(srcPath);
                await fs.promises.symlink(link, destPath);
                return;
            }

            await fs.promises.copyFile(srcPath, destPath);
        })
    );
}

async function updatePackageName({ projectDir, projectName, answers }: CopyTemplateOptions) {
    if (answers.library === "discord.py") return;

    const packageJsonPath = path.join(projectDir, "package.json");
    if (!fs.existsSync(packageJsonPath)) return;

    try {
        const raw = await fs.promises.readFile(packageJsonPath, "utf8");
        const json = raw.trim().length ? JSON.parse(raw) : {};
        json.name = projectName;
        json.version = json.version || "0.1.0";
        json.private = json.private ?? true;

        await fs.promises.writeFile(packageJsonPath, `${JSON.stringify(json, null, 2)}\n`, "utf8");
    } catch (error) {
        logger.warn(`Unable to update package.json: ${(error as Error).message}`);
    }
}
