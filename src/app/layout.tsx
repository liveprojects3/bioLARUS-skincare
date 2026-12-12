import type { Metadata, Viewport } from "next";
import { DM_Sans } from "next/font/google";
import { CartProvider } from "@/components/cart/CartProvider";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { SiteChrome } from "@/components/layout/SiteChrome";
import { TabBar } from "@/components/layout/TabBar";
import { siteConfig } from "@/config/site";
import { jsonLdString } from "@/lib/utils";
import "./globals.css";

/** DM Sans for everything. The optical size axis picks a clearer cut for small text. */
const dmSans = DM_Sans({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-dm-sans",
  display: "swap",
});

const defaultTitle = `${siteConfig.name} | ${siteConfig.tagline}`;

const shareImage = {
  url: "/images/brand/social-share.jpg",
  width: 1200,
  height: 630,
  alt: "Biolarus Health cleanser, serums, moisturizer and sunscreen on a stone ledge.",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: defaultTitle,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    locale: siteConfig.locale,
    url: "/",
    title: defaultTitle,
    description: siteConfig.description,
    images: [shareImage],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: siteConfig.description,
    images: [shareImage.url],
  },
  // Not public yet: keep the whole site out of search results and don't follow its links.
  // (Also sent as an X-Robots-Tag header from next.config.ts.)
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: { index: false, follow: false, noimageindex: true },
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
};

const siteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteConfig.url}/#organization`,
      name: siteConfig.name,
      url: siteConfig.url,
      logo: `${siteConfig.url}/images/brand/biolarus-health-logo.webp`,
      email: siteConfig.supportEmail,
    },
    {
      "@type": "WebSite",
      "@id": `${siteConfig.url}/#website`,
      url: siteConfig.url,
      name: siteConfig.name,
      description: siteConfig.description,
      inLanguage: "en-US",
      publisher: { "@id": `${siteConfig.url}/#organization` },
      potentialAction: {
        "@type": "SearchAction",
        target: `${siteConfig.url}/shop?q={search_term_string}`,
        "query-input": "required name=search_term_string",
      },
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={dmSans.variable}
      data-scroll-behavior="smooth"
    >
      <body className="flex min-h-svh flex-col bg-canvas text-ink">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdString(siteJsonLd) }}
        />
        <CartProvider>
          <a href="#main" className="skip-link">
            Skip to content
          </a>
          <SiteChrome
            announcement={<AnnouncementBar />}
            header={<Header />}
            footer={<Footer />}
            tabBar={<TabBar />}
            cartDrawer={<CartDrawer />}
          >
            {children}
          </SiteChrome>
        </CartProvider>
      </body>
    </html>
  );
}
