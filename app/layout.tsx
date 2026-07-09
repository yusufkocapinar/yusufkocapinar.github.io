import type { Metadata } from "next";
import { Geist, Instrument_Serif } from "next/font/google";

import "./globals.css";

import Header from "@/components/layout/Header";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "YK",
    template: "%s · YK",
  },
  description: "Digital Archive",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" suppressHydrationWarning>
      <body
        className={`
          ${geist.variable}
          ${instrumentSerif.variable}
          bg-background
          text-primary
          antialiased
        `}
      >
        <Header />

        {children}
      </body>
    </html>
  );
}