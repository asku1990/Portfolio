import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { portfolioData } from "@/data/portfolio";
import { QueryProvider } from "@/lib/query-client";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const { hero } = portfolioData;
const pageTitle = `${hero.name} - ${hero.role}`;
const description =
  "Software engineer based in Oulu, Finland, building web and mobile applications, modernizing legacy systems, and integrating data and services.";

export const metadata: Metadata = {
  title: {
    default: pageTitle,
    template: `%s - ${hero.name}`,
  },
  description,
  openGraph: {
    title: pageTitle,
    description,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <QueryProvider>{children}</QueryProvider>
      </body>
    </html>
  );
}
