import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/header";
import Footer from "@/components/footer";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://solensaenterprise.com"),
  title: { default: "Solensa Enterprise | Technology Built Around Your Ambition", template: "%s | Solensa Enterprise" },
  description: "Solensa Enterprise builds thoughtful digital experiences, intelligent software, AI solutions, and business systems that help organizations move forward.",
  openGraph: { title: "Solensa Enterprise", description: "Technology built around your ambition.", type: "website" },
  robots: { index: true, follow: true }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><Header />{children}<Footer /></body></html>;
}