import { askQuestions } from "./prompts/questions.js";
import { copyTemplate } from "./utils/copyTemplate.js";
import { detectPackageManager } from "./utils/detectPM.js";
import { resolveDirectory } from "./utils/resolveDirectory.js";
import { logger, logStep } from "./utils/logger.js";
import type { DiscordJsAnswers, TemplateAnswers, SupportedLanguage, SupportedLibrary } from "./types/templates.js";

type FlagOverrides = {
	yes?: boolean;
	library?: string;
	language?: string;
};

type RawAnswers = {
	library?: SupportedLibrary;
	language?: SupportedLanguage;
	eslint?: boolean;
	alias?: boolean;
};

const DEFAULT_DISCORD_JS: DiscordJsAnswers = {
	library: "discord.js",
	language: "typescript",
	eslint: true,
	alias: false
};

export async function runCli(projectName: string, flags: FlagOverrides = {}) {
	const trimmedName = projectName?.trim() || ".";
	const { dir, name } = resolveDirectory(trimmedName);
	const answers = await getAnswers(flags);

	logStep(`Template: ${describeSelection(answers)}`);
	await copyTemplate({ answers, projectDir: dir, projectName: name });

	suggestNextSteps(name, answers);
}

async function getAnswers(flags: FlagOverrides): Promise<TemplateAnswers> {
	const overrides = normalizeOverrides(flags);

	if (flags.yes) {
		return finalizeAnswers({ ...DEFAULT_DISCORD_JS, ...overrides });
	}

	const interactive = await askQuestions();
	return finalizeAnswers({ ...interactive, ...overrides });
}

function normalizeOverrides(flags: FlagOverrides): RawAnswers {
	const overrides: RawAnswers = {};

	if (flags.library) {
		const library = flags.library.toLowerCase() as SupportedLibrary;
		if (library !== "discord.js" && library !== "discord.py") {
			logger.warn(`Unknown library "${flags.library}". Falling back to discord.js.`);
		} else {
			overrides.library = library;
		}
	}

	if (flags.language) {
		const language = flags.language.toLowerCase() as SupportedLanguage;
		if (language !== "javascript" && language !== "typescript") {
			logger.warn(`Unknown language "${flags.language}". Falling back to TypeScript.`);
		} else {
			overrides.language = language;
		}
	}

	return overrides;
}

function finalizeAnswers(raw: RawAnswers): TemplateAnswers {
	const library = raw.library ?? DEFAULT_DISCORD_JS.library;
	if (library === "discord.py") {
		return { library };
	}

	return {
		library: "discord.js",
		language: (raw.language ?? DEFAULT_DISCORD_JS.language) as DiscordJsAnswers["language"],
		eslint: typeof raw.eslint === "boolean" ? raw.eslint : DEFAULT_DISCORD_JS.eslint,
		alias: typeof raw.alias === "boolean" ? raw.alias : DEFAULT_DISCORD_JS.alias
	};
}

function describeSelection(answers: TemplateAnswers) {
	if (answers.library === "discord.py") {
		return "discord.py";
	}

	return `discord.js (${answers.language})`;
}

function suggestNextSteps(projectName: string, answers: TemplateAnswers) {
	if (answers.library === "discord.py") {
		logger.success(`Project ${projectName} is ready!`);
		logger.info(
			[
				"Next steps:",
				`  cd ${projectName}`,
				"  python -m venv .venv",
				"  source .venv/bin/activate (or .venv\\Scripts\\activate on Windows)",
				"  pip install -r requirements.txt"
			].join("\n")
		);
		return;
	}

	const packageManager = detectPackageManager();
	const runCommand = packageManager === "npm" ? "npm run dev" : `${packageManager} run dev`;

	logger.success(`Project ${projectName} is ready!`);
	logger.info(
		[
			"Next steps:",
			`  cd ${projectName}`,
			`  ${packageManager} install`,
			`  ${runCommand}`
		].join("\n")
	);
}
