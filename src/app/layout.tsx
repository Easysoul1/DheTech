import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import {
  SITE_ADDRESS,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_OG_ALT,
  SITE_PHONE,
  SITE_URL,
} from "@/lib/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "DHETech Nigeria Limited | Building Skills. Engineering Solutions.",
    template: "%s | DHETech",
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "technology training Nigeria",
    "SIWES industrial training",
    "web development",
    "mobile app development",
    "DHETech Nigeria Limited",
    "Digital Hosting Engineering",
  ],
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title:
      "DHETech Nigeria Limited | Building Skills. Engineering Solutions.",
    description:
      "Technology training, SIWES industrial training, and digital solutions that bridge education and industry in Nigeria.",
    url: "/",
    siteName: SITE_NAME,
    locale: "en_NG",
    type: "website",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: SITE_OG_ALT,
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "DHETech Nigeria Limited | Building Skills. Engineering Solutions.",
    description:
      "Technology training, SIWES industrial training, and digital solutions that bridge education and industry in Nigeria.",
    images: ["/images/og-image.jpg"],
  },
  // Icons are owned by file conventions (app/favicon.ico, app/icon.png,
  // app/apple-icon.png) so /favicon.ico also serves the company mark.
  // Regenerate all icon sizes with .shot/make-icons.py.
};

export const viewport: Viewport = {
  themeColor: "#003B2D",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

const organizationId = `${SITE_URL}/#organization`;

// sameAs is intentionally omitted until real social profile URLs are
// supplied (socialLinks in lib/content.ts still point to platform homepages).
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "LocalBusiness"],
      "@id": organizationId,
      name: SITE_NAME,
      alternateName: "Digital Hosting Engineering (DHETech Nigeria Limited)",
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/favicon.png`,
      email: "info@dhetech.com.ng",
      telephone: SITE_PHONE,
      address: {
        "@type": "PostalAddress",
        ...SITE_ADDRESS,
      },
      description: SITE_DESCRIPTION,
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: SITE_NAME,
      publisher: { "@id": organizationId },
      inLanguage: "en-NG",
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-NG"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-white text-ink">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-pill focus:bg-green focus:px-5 focus:py-3 focus:text-white"
        >
          Skip to content
        </a>
        <Header />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
