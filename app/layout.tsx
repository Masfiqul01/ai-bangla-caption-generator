import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://caption.masfiqul.me";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "CaptionBD — AI Bangla Caption Generator for F-Commerce Sellers",
    template: "%s | CaptionBD",
  },
  description:
    "Generate Bangla, English and Banglish sales captions, price posts and hashtags for your Facebook page or online shop in seconds. Free tool for Bangladeshi f-commerce sellers.",
  keywords: [
    "Bangla caption generator",
    "f-commerce caption",
    "Facebook caption Bangladesh",
    "AI caption generator",
    "price post generator",
    "Banglish caption",
  ],
  openGraph: {
    type: "website",
    locale: "bn_BD",
    siteName: "CaptionBD",
    title: "CaptionBD — AI Bangla Caption Generator",
    description:
      "Bangla, English ar Banglish sales caption ek click-e. F-commerce seller-der jonno free caption generator.",
  },
  twitter: {
    card: "summary_large_image",
    title: "CaptionBD — AI Bangla Caption Generator",
    description:
      "Generate ready-to-post Bangla sales captions, price posts and hashtags in seconds.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="bn">
      <body className="flex min-h-screen flex-col antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
