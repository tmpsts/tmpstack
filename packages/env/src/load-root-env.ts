import { config } from "dotenv";
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

/**
 * Resolve the monorepo root: prefer walking up from cwd until `bun.lock` exists,
 * else three levels up from this file (`packages/env/src` → repo root).
 */
export function resolveRepoRoot(): string {
	let dir = process.cwd();
	for (;;) {
		if (existsSync(join(dir, "bun.lock"))) {
			return dir;
		}
		const parent = dirname(dir);
		if (parent === dir) {
			break;
		}
		dir = parent;
	}

	const here = dirname(fileURLToPath(import.meta.url));
	return join(here, "..", "..", "..");
}

const root = resolveRepoRoot();

const envFile = join(root, ".env");
const localFile = join(root, ".env.local");

if (existsSync(envFile)) {
	config({ path: envFile });
}
if (existsSync(localFile)) {
	config({ path: localFile, override: true });
}
