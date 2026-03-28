import { env } from "@tmpstack/env/web";

/** Public URL for the browser; internal Docker URL for Next.js server (RSC, Route Handlers). */
export function getApiBaseUrl(): string {
  if (typeof window !== "undefined") {
    return env.NEXT_PUBLIC_SERVER_URL;
  }
  return env.SERVER_INTERNAL_URL ?? env.NEXT_PUBLIC_SERVER_URL;
}
