import type { Metadata } from "next";
import { Plus_Jakarta_Sans, DM_Sans, Caveat } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://vayora.fortpixel.com"),
  title: {
    default: "VAYORA — Travel & Experiences | Go further. Feel more.",
    template: "%s | VAYORA — Travel & Experiences",
  },
  description:
    "Discover extraordinary destinations, curated tour packages, illustrative flights and stays, and interactive trip planning with VAYORA by FortPixel.",
  openGraph: {
    title: "VAYORA — Travel & Experiences",
    description:
      "Go further. Feel more. Extraordinary places and meaningful journeys.",
    url: "https://vayora.fortpixel.com/",
    siteName: "VAYORA",
    images: [{ url: "/og/vayora-og.webp", width: 1200, height: 630 }],
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${jakarta.variable} ${dmSans.variable} ${caveat.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-white text-[#142534] antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
