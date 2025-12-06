import prompts from "prompts";

export async function askQuestions() {
    const { library } = await prompts({
        type: "select",
        name: "library",
        message: "Select library:",
        choices: [
            { title: "discord.js", value: "discord.js" },
            { title: "discord.py", value: "discord.py" }
        ],
        initial: 0
    });

    if (library === "discord.py") {
        return { library };
    }

    const { language } = await prompts({
        type: "select",
        name: "language",
        message: "Use JavaScript or TypeScript?",
        choices: [
            { title: "JavaScript", value: "javascript" },
            { title: "TypeScript", value: "typescript" }
        ],
        initial: 1
    });

    if (language === "javascript") {
        return { library, language };
    }

    const tsAnswers = await prompts([
        {
            type: "toggle",
            name: "eslint",
            message: "Enable ESLint?",
            initial: true,
            active: "yes",
            inactive: "no"
        },
        {
            type: "toggle",
            name: "alias",
            message: "Enable @ alias?",
            initial: false,
            active: "yes",
            inactive: "no"
        }
    ]);

    return { library, language, ...tsAnswers };
}
