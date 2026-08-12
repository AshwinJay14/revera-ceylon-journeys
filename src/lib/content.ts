import "server-only";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { pages, type PageKey } from "./pages";

export function getPageContent(page: PageKey): string {
  return readFileSync(join(process.cwd(), "src", "content", pages[page].file), "utf8");
}
