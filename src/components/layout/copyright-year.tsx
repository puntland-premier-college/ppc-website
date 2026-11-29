import { cacheLife } from "next/cache";

/** Current year for the copyright line, cached so pages can stay prerendered. */
export async function CopyrightYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}
