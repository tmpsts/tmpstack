// Node-only: loads repo root `.env` / `.env.local` before Next reads `process.env` (must not be imported from `env/web.ts` or it ends up in the client bundle).
import "@tmpstack/env/load-root-env";
import "@tmpstack/env/web";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
	output: "standalone",
	typedRoutes: true,
	reactCompiler: true,
};

export default nextConfig;
