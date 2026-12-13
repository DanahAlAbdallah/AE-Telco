import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.aetelco.com"),

  title: {
    default: "AE Telco | Global Messaging & Telecommunications",
    template: "%s | AE Telco",
  },

  description:
    "AE Telco connects businesses and communication networks worldwide through global SMS, A2P messaging, RCS, WhatsApp Business, and telecommunications solutions.",

  applicationName: "AE Telco",

  keywords: [
    "AE Telco",
    "global telecommunications",
    "A2P messaging",
    "SMS solutions",
    "SMS wholesale",
    "RCS Business Messaging",
    "WhatsApp Business API",
    "global messaging",
    "telecom operators",
  ],

  openGraph: {
    title: "AE Telco | Global Messaging & Telecommunications",
    description:
      "Connecting businesses and communication networks through global messaging and telecommunications solutions.",
    url: "https://www.aetelco.com",
    siteName: "AE Telco",
    type: "website",
    locale: "en_GB",
  },

  twitter: {
    card: "summary_large_image",
    title: "AE Telco | Global Messaging & Telecommunications",
    description:
      "Global messaging and telecommunications solutions connecting businesses worldwide.",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <body>{children}</body>
    </html>
  );
}
