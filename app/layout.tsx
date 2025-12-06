import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "CCMALL - Gestion WhatsApp & Campagnes Publicitaires | Qweedy Labs",
  description: "CCMALL est la plateforme complète pour envoyer et recevoir des messages WhatsApp professionnels, vendre vos produits et services, et piloter vos campagnes publicitaires depuis une interface unique.",
  keywords: "WhatsApp Business, campagnes publicitaires, marketing digital, vente en ligne, communication client, CCMALL, Qweedy Labs",
  authors: [{ name: "Qweedy Labs" }],
  creator: "Qweedy Labs",
  publisher: "Qweedy Labs",
  metadataBase: new URL("https://qweedylabs.com"),
  openGraph: {
    title: "CCMALL - Gestion WhatsApp & Campagnes Publicitaires",
    description: "Plateforme complète pour gérer vos communications WhatsApp et vos campagnes publicitaires",
    url: "https://qweedylabs.com",
    siteName: "CCMALL",
    locale: "fr_FR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "CCMALL - Gestion WhatsApp & Campagnes Publicitaires",
    description: "Plateforme complète pour gérer vos communications WhatsApp et vos campagnes publicitaires",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
