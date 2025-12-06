import path from "path";
import fs from "fs";
import { validatePackageName } from "./validateName.js";
import { logger } from "./logger.js";

export function resolveDirectory(appName: string) {
    if (appName === ".") {
        const folder = path.basename(process.cwd());
        if (!validatePackageName(folder)) {
            logger.error(`Invalid current folder name: ${folder}`);
            process.exit(1);
        }
        return { dir: process.cwd(), name: folder };
    }

    if (!validatePackageName(appName)) {
        logger.error("Invalid app name.");
        process.exit(1);
    }

    const dir = path.join(process.cwd(), appName);
    if (fs.existsSync(dir)) {
        const contents = fs.readdirSync(dir);
        if (contents.length > 0) {
            logger.error(`Directory \"${appName}\" already exists and is not empty.`);
            process.exit(1);
        }
    } else {
        fs.mkdirSync(dir, { recursive: true });
    }

    return { dir, name: appName };
}
