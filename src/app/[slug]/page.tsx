import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageContent } from "@/components/PageContent";
import { getPageContent } from "@/lib/content";
import { pages, type PageKey } from "@/lib/pages";

const routePages = Object.entries(pages).filter(([key]) => key !== "home") as [PageKey, (typeof pages)[PageKey]][];

export function generateStaticParams() { return routePages.map(([, page]) => ({ slug: page.path.slice(1) })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const entry = routePages.find(([, page]) => page.path === `/${slug}`);
  if (!entry) return {};
  return { title: entry[1].title, description: entry[1].description, alternates: { canonical: entry[1].path } };
}

export default async function ContentPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const entry = routePages.find(([, page]) => page.path === `/${slug}`);
  if (!entry) notFound();
  return <PageContent html={getPageContent(entry[0])} />;
}
