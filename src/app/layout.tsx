import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { SiteStructuredData } from "@/components/seo/site-structured-data";
import { siteConfig } from "@/config/site";
import { getCmsContent } from "@/lib/cms/content";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.shortName} UAE`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.shortName,
  manifest: "/manifest.webmanifest",
  category: "business",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const content = await getCmsContent();

  return (
    <html
      lang="en-AE"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <SiteStructuredData general={content.general} />
        <noscript>
          <style>{`
            [data-motion-decorative="true"] {
              opacity: 1 !important;
              transform: none !important;
            }
          `}</style>
        </noscript>
        <a
          href="#main-content"
          className="sr-only z-50 bg-white px-4 py-3 text-sm font-semibold text-neutral-950 focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <Header />
        <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
          {children}
        </main>
        <Footer general={content.general} />
      </body>
    </html>
  );
}
