import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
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
  metadataBase: new URL("https://www.dhetech.com.ng"),
  title: {
    default:
      "DHETech Nigeria Limited — Building Skills. Engineering Solutions. Creating Opportunities",
    template: "%s | DHETech",
  },
  description:
    "Digital Hosting Engineering (DHETech Nigeria Limited) provides technology training, SIWES industrial training, and digital solutions including websites, mobile apps, and software development.",
  keywords: [
    "technology training Nigeria",
    "SIWES industrial training",
    "web development",
    "mobile app development",
    "DHETech Nigeria Limited",
    "Digital Hosting Engineering",
  ],
  openGraph: {
    title:
      "DHETech Nigeria Limited — Building Skills. Engineering Solutions. Creating Opportunities",
    description:
      "Technology training, SIWES industrial training, and digital solutions that bridge education and industry in Nigeria.",
    type: "website",
    siteName: "DHETech Nigeria Limited",
    images: [{ url: "/images/hero-main.png", width: 1192, height: 1408 }],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "DHETech Nigeria Limited — Building Skills. Engineering Solutions. Creating Opportunities",
    description:
      "Technology training, SIWES industrial training, and digital solutions that bridge education and industry in Nigeria.",
    images: ["/images/hero-main.png"],
  },
  icons: {
    icon: "/favicon.png",
    apple: "/apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-white text-ink">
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
