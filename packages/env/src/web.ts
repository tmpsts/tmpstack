import { createEnv } from "@t3-oss/env-nextjs";
import { z } from "zod";

export const env = createEnv({
  server: {
    /** Docker / SSR: reach the API by service name (browser still uses NEXT_PUBLIC_SERVER_URL) */
    SERVER_INTERNAL_URL: z.url().optional(),
  },
  client: {
    NEXT_PUBLIC_SERVER_URL: z.url(),
  },
  runtimeEnv: {
    SERVER_INTERNAL_URL: process.env.SERVER_INTERNAL_URL,
    NEXT_PUBLIC_SERVER_URL: process.env.NEXT_PUBLIC_SERVER_URL,
  },
  emptyStringAsUndefined: true,
});
