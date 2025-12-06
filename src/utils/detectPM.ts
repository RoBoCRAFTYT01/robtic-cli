export function detectPackageManager() {
    const agent = process.env.npm_config_user_agent || "";
    if (agent.startsWith("bun")) return "bun";
    if (agent.startsWith("pnpm")) return "pnpm";
    if (agent.startsWith("yarn")) return "yarn";
    return "npm";
}
