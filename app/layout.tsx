import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "TheDailyInfoBlogs.com - Daily Articles & Insights",
  description: "Discover daily articles, trends, and insights for a brighter future. Ideas, trends, and inspiration across lifestyle, travel, design, and more.",
  metadataBase: new URL("https://thedailyinfoblogs.com"),
  openGraph: {
    title: "TheDailyInfoBlogs.com - Daily Articles & Insights",
    description: "Discover daily articles, trends, and insights for a brighter future",
    url: "https://thedailyinfoblogs.com",
    siteName: "TheDailyInfoBlogs.com",
    type: "website",
  },
  icons: {
    icon: "/favicon.svg",
    apple: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased flex flex-col min-h-screen`}
      >
        <Header />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
