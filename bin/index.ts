#!/usr/bin/env node

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { Command } from "commander";
import { runCli } from "../src/cli.js";
import { AfterHelpText, BeforeHelpText } from "../src/utils/helpText.js";
import { logger } from "../src/utils/logger.js";
import { resolveProjectRoot } from "../src/utils/projectRoot.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = resolveProjectRoot(__dirname, 1);
const packageJsonPath = path.join(projectRoot, "package.json");
const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, "utf8"));

const program = new Command();

program
    .name(packageJson.name)
    .description(packageJson.description)
    .version(packageJson.version)
    .argument("<project-name>", "Name of the project to create")
    .option("-l, --library <library>", "Force a specific library (discord.js | discord.py)")
    .option("-L, --language <language>", "Force language for discord.js templates (javascript | typescript)")
    .option("-y, --yes", "Skip interactive prompts and use defaults", false)
    .helpOption("-h, --help", "Display help for command")
    .showHelpAfterError(true)
    .allowUnknownOption(false)
    .addHelpText("before", BeforeHelpText)
    .addHelpText("after", AfterHelpText)
    .action(async (projectName: string, options: { yes?: boolean; library?: string; language?: string }) => {
        await runCli(projectName, options);
    });

void program.parseAsync(process.argv).catch((error: unknown) => {
    logger.error(error instanceof Error ? error.message : String(error));
    process.exit(1);
});