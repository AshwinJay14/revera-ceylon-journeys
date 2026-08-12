import type { MetadataRoute } from "next";
import { pages } from "@/lib/pages";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap { return Object.values(pages).map((page) => ({ url: `https://reveraceylon.com${page.path}`, changeFrequency: "monthly", priority: page.path === "/" ? 1 : 0.8 })); }
