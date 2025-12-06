import chalk from "chalk";

export const BeforeHelpText = `
    ███████████            █████      █████     ███          
   ▒▒███▒▒▒▒▒███          ▒▒███      ▒▒███     ▒▒▒           
    ▒███    ▒███   ██████  ▒███████  ███████   ████   ██████ 
    ▒██████████   ███▒▒███ ▒███▒▒███▒▒▒███▒   ▒▒███  ███▒▒███
    ▒███▒▒▒▒▒███ ▒███ ▒███ ▒███ ▒███  ▒███     ▒███ ▒███ ▒▒▒ 
    ▒███    ▒███ ▒███ ▒███ ▒███ ▒███  ▒███ ███ ▒███ ▒███  ███
    █████   █████▒▒██████  ████████   ▒▒█████  █████▒▒██████ 
   ▒▒▒▒▒   ▒▒▒▒▒  ▒▒▒▒▒▒  ▒▒▒▒▒▒▒▒     ▒▒▒▒▒  ▒▒▒▒▒  ▒▒▒▒▒▒  
          Create ${chalk.blue("Discord")} Bot Applications with Ease
Generate templates for ${chalk.bold("discord.js")}, ${chalk.bold("discord.py")}, ${chalk.bold("Robtic")}, and more!
`;

export const AfterHelpText = `
${chalk.green("Get Started:")}
  ${chalk.cyan("npx robtic create-discord-app my-discord-bot")}
  ${chalk.bold("Need more help? Join our Discord server")}: ${chalk.underline.blue("https://discord.gg/3vfqhtgZM5")}
`;