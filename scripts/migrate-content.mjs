import { readFileSync, writeFileSync } from "node:fs";
import { basename, join } from "node:path";

const source = process.argv[2];
if (!source) throw new Error("Usage: node scripts/migrate-content.mjs /path/to/original-revera-site");
const destination = join(process.cwd(), "src", "content");
const pages = ["index.html", "tours.html", "destinations.html", "about.html", "contact.html"];

for (const page of pages) {
  const document = readFileSync(join(source, page), "utf8");
  const headStyles = [...document.matchAll(/<style>([\s\S]*?)<\/style>/gi)].map((match) => match[1]).join("\n");
  let body = document.match(/<body[^>]*>([\s\S]*?)<\/body>/i)?.[1] ?? "";
  body = body
    .replace(/<!-- Splash Screen -->[\s\S]*?<!-- Navigation -->/i, "")
    .replace(/<nav[\s\S]*?<\/nav>/i, "")
    .replace(/<!-- Footer -->[\s\S]*?<\/footer>/i, "")
    .replace(/<!-- WhatsApp Float -->[\s\S]*?<\/a>/i, "")
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/(?:\.\/)?assets\//g, "/images/")
    .replace(/src="sri_lanka_from_above\.mp4"/g, 'src="/media/sri_lanka_from_above.mp4"')
    .replace(/href="index\.html"/g, 'href="/"')
    .replace(/href="tours\.html"/g, 'href="/tours"')
    .replace(/href="destinations\.html"/g, 'href="/destinations"')
    .replace(/href="about\.html"/g, 'href="/about"')
    .replace(/href="contact\.html"/g, 'href="/contact"')
    .trim();
  const content = `${headStyles ? `<style>${headStyles}</style>\n` : ""}${body}\n`;
  writeFileSync(join(destination, basename(page)), content);
}
