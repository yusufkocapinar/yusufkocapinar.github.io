import type { Metadata } from "next";
import { Inter, Newsreader } from "next/font/google";
import ScrollProgress from "@/components/layout/ScrollProgress";
import "./globals.css";

import Header from "@/components/layout/Header";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
});

export const metadata: Metadata = {
  title: {
    default: "YK",
    template: "%s · YK",
  },
  description:
    "Personal website, archive and digital home of Yusuf Kocapınar.",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${newsreader.variable}`}>
        <ScrollProgress />

<Header />

{children}
        <Header />
        {children}
      </body>
    </html>
  );
}