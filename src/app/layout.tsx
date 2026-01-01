import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SRI WAHYUNI - Metal Fabrication Repair & Meta Ads Services",
  description: "SRI WAHYUNI - Expert metal fabrication repair services in Jember, East Java. Specialized in factory metal product repairs with integrated Meta Ads marketing solutions. Professional, fast, and guaranteed quality service.",
  keywords: ["SRI WAHYUNI", "metal fabrication", "metal repair", "factory products", "Meta Ads", "Jember", "East Java", "industrial repair", "metal fabrication services"],
  authors: [{ name: "SRI WAHYUNI" }],
  icons: {
    icon: "/assets/logo.svg",
  },
  openGraph: {
    title: "SRI WAHYUNI - Metal Fabrication Repair Expert",
    description: "Professional metal fabrication repair services with Meta Ads integration. Located in Jember, East Java.",
    url: "https://sriwahuni.com",
    siteName: "SRI WAHYUNI",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "SRI WAHYUNI - Metal Fabrication Repair",
    description: "Expert metal repair services with Meta Ads marketing solutions in Jember, East Java.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        <meta name="facebook-domain-verification" content="onpe790iulbmjkvqd93jk7b0ale85h" />
        <style>{`
          html {
            scroll-behavior: smooth;
          }
        `}</style>
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
