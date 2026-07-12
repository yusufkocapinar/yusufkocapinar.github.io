import type { Metadata } from "next";
import { Inter, Newsreader } from "next/font/google";

import "./globals.css";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ScrollProgress from "@/components/layout/ScrollProgress";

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
    template: "%s · Yusuf Kocapınar",
  },

  description:
    "Digital home of Yusuf Kocapınar. Research, writing, projects and ideas.",

  icons: {
    icon: "/favicon.ico",
  },

  metadataBase: new URL("https://yusufkocapinar.github.io"),

  openGraph: {
    title: "Yusuf Kocapınar",
    description:
      "Research, writing, projects and ideas.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <body
        className={`
          ${inter.variable}
          ${newsreader.variable}
        `}
      >
        <ScrollProgress />

        <Header />

        <main>{children}</main>

        <Footer />
      </body>
    </html>
  );
}