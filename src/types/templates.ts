export type SupportedLibrary = "discord.js" | "discord.py";
export type SupportedLanguage = "javascript" | "typescript";

export type DiscordJsAnswers = {
    library: "discord.js";
    language: SupportedLanguage;
    eslint?: boolean;
    alias?: boolean;
};

export type DiscordPyAnswers = {
    library: "discord.py";
};

export type TemplateAnswers = DiscordJsAnswers | DiscordPyAnswers;
