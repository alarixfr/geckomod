import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";

export const metadata: Metadata = {
  title: "GeckoMod",
  description:
    "Custom crypto trading terminal build on top of CoinGecko API using Nextjs",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased">
        <Header />
        {children}
      </body>
    </html>
  );
}
