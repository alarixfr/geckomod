import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import { fetcher } from "@/lib/coingecko.actions";

export const metadata: Metadata = {
  title: "GeckoMod",
  description:
    "Custom crypto trading terminal build on top of CoinGecko API using Nextjs",
};

const getTrendingCoins = async (): Promise<TrendingCoin[]> => {
  try {
    const data = await fetcher<{ coins: TrendingCoin[] }>(
      "/search/trending",
      undefined,
      300,
    );

    return data.coins ?? [];
  } catch (error) {
    console.error("Error fetching trending coins:", error);
    return [];
  }
};

const RootLayout = async ({
  children,
}: Readonly<{ children: React.ReactNode }>) => {
  const trendingCoins = await getTrendingCoins();
  return (
    <html lang="en" className="dark">
      <body className="antialiased">
        <Header trendingCoins={trendingCoins} />
        {children}
      </body>
    </html>
  );
};

export default RootLayout;
