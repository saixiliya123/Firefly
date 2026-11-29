import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, cpSync, rmSync } from "node:fs";
import { join } from "node:path";

import { bilingualEnabled } from "../src/config/languageConfig.ts";

if (!bilingualEnabled) process.exit(0);

const staging = mkdtempSync(".english-build-");
const output = join(staging, "site");
const env = { ...process.env, PUBLIC_SITE_LANG: "en" };
function run(command, args) {
	const result = spawnSync(command, args, { env, stdio: "inherit", shell: process.platform === "win32" });
	if (result.error || result.status !== 0) throw result.error ?? new Error(command + " failed");
}

try {
	run("astro", ["build", "--force", "--outDir", output]);
	const site = existsSync(join(output, "client")) ? join(output, "client") : output;
	run("pagefind", ["--site", site]);
	const root = existsSync("dist/client") ? "dist/client" : "dist";
	mkdirSync(root, { recursive: true });
	cpSync(site, join(root, "en"), { recursive: true });
} finally {
	rmSync(staging, { recursive: true, force: true });
}
