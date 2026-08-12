import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteEnhancements } from "@/components/SiteEnhancements";

export const metadata: Metadata = {
  metadataBase: new URL("https://reveraceylon.com"),
  title: { default: "Revera Ceylon Journeys", template: "%s" },
  description: "Curated luxury journeys across Sri Lanka.",
  openGraph: { type: "website", siteName: "Revera Ceylon Journeys" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><SiteHeader />{children}<SiteFooter /><SiteEnhancements /></body></html>;
}
