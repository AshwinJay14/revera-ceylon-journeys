import type { Metadata } from "next";
import { PageContent } from "@/components/PageContent";
import { getPageContent } from "@/lib/content";
import { pages } from "@/lib/pages";

export const metadata: Metadata = { title: pages.home.title, description: pages.home.description, alternates: { canonical: "/" } };
export default function HomePage() { return <PageContent html={getPageContent("home")} />; }
