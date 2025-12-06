import chalk from "chalk";

type LogFn = (message: string) => void;

type ColorFn = (value: string) => string;

function write(prefix: string, color: ColorFn): LogFn {
	return (message: string) => {
		const text = typeof message === "string" ? message : String(message);
		console.log(color(prefix), text);
	};
}

export const logger = {
	info: write("ℹ", chalk.cyan),
	warn: write("⚠", chalk.yellow),
	error: write("✖", chalk.red),
	success: write("✔", chalk.green)
};

export function logStep(message: string) {
	console.log(chalk.magenta("➜"), message);
}
