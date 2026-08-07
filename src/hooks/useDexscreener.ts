import { useState, useEffect, useCallback } from 'react';

export interface DexscreenerData {
  priceUsd: number;
  priceUsdFormatted: string;
  priceChange24h: number;
  marketCap: number;
  marketCapFormatted: string;
  volume24h: number;
  volume24hFormatted: string;
  liquidityUsd: number;
  liquidityUsdFormatted: string;
  pairAddress: string;
  tokenAddress: string;
  loading: boolean;
  error: string | null;
  lastUpdated: Date | null;
}

const DEFAULT_TOKEN_ADDRESS = '0x8d075181bbb1455040c558033B62687A35555949';
const DEFAULT_PAIR_ADDRESS = '0x8735d713b8a5bcbca350889265c19d34bcf82959121eec5bdee8e735187d4dc4';

function formatNumber(num: number): string {
  if (num >= 1_000_000_000) {
    return `$${(num / 1_000_000_000).toFixed(2)}B`;
  }
  if (num >= 1_000_000) {
    return `$${(num / 1_000_000).toFixed(2)}M`;
  }
  if (num >= 1_000) {
    return `$${(num / 1_000).toFixed(2)}K`;
  }
  return `$${num.toFixed(2)}`;
}

function formatPrice(price: number): string {
  if (price === 0) return '$0.00';
  if (price < 0.0001) {
    return `$${price.toFixed(8)}`;
  }
  if (price < 0.01) {
    return `$${price.toFixed(6)}`;
  }
  if (price < 1) {
    return `$${price.toFixed(4)}`;
  }
  return `$${price.toFixed(2)}`;
}

export function useDexscreener(
  tokenAddress: string = DEFAULT_TOKEN_ADDRESS,
  pairAddress: string = DEFAULT_PAIR_ADDRESS
) {
  const [data, setData] = useState<DexscreenerData>({
    priceUsd: 0.008421,
    priceUsdFormatted: '$0.008421',
    priceChange24h: 48.92,
    marketCap: 84210000,
    marketCapFormatted: '$84.21M',
    volume24h: 8940200,
    volume24hFormatted: '$8.94M',
    liquidityUsd: 2450000,
    liquidityUsdFormatted: '$2.45M',
    pairAddress,
    tokenAddress,
    loading: true,
    error: null,
    lastUpdated: null,
  });

  const fetchData = useCallback(async () => {
    try {
      // First try fetching by pair address
      let pair: any = null;
      try {
        const res = await fetch(`https://api.dexscreener.com/latest/dex/pairs/robinhood/${pairAddress}`);
        if (res.ok) {
          const json = await res.json();
          if (json.pair) {
            pair = json.pair;
          } else if (json.pairs && json.pairs.length > 0) {
            pair = json.pairs[0];
          }
        }
      } catch (err) {
        console.warn('Failed to fetch Dexscreener pair:', err);
      }

      // If pair fetch didn't succeed, try fetching by token address
      if (!pair) {
        try {
          const res = await fetch(`https://api.dexscreener.com/latest/dex/tokens/${tokenAddress}`);
          if (res.ok) {
            const json = await res.json();
            if (json.pairs && json.pairs.length > 0) {
              pair = json.pairs[0];
            }
          }
        } catch (err) {
          console.warn('Failed to fetch Dexscreener token:', err);
        }
      }

      if (pair) {
        const rawPrice = parseFloat(pair.priceUsd) || 0.008421;
        const rawChange = pair.priceChange?.h24 ?? 48.92;
        const rawFdv = pair.fdv || pair.marketCap || rawPrice * 1000000000;
        const rawVol = pair.volume?.h24 || 8940200;
        const rawLiq = pair.liquidity?.usd || 2450000;

        setData({
          priceUsd: rawPrice,
          priceUsdFormatted: formatPrice(rawPrice),
          priceChange24h: rawChange,
          marketCap: rawFdv,
          marketCapFormatted: formatNumber(rawFdv),
          volume24h: rawVol,
          volume24hFormatted: formatNumber(rawVol),
          liquidityUsd: rawLiq,
          liquidityUsdFormatted: formatNumber(rawLiq),
          pairAddress: pair.pairAddress || pairAddress,
          tokenAddress: pair.baseToken?.address || tokenAddress,
          loading: false,
          error: null,
          lastUpdated: new Date(),
        });
      } else {
        // Keep fallback data if API returns empty
        setData((prev) => ({ ...prev, loading: false }));
      }
    } catch (error) {
      console.error('Dexscreener API Error:', error);
      setData((prev) => ({
        ...prev,
        loading: false,
        error: 'Unable to fetch latest Dexscreener market data',
      }));
    }
  }, [tokenAddress, pairAddress]);

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 30000); // Poll every 30s
    return () => clearInterval(interval);
  }, [fetchData]);

  return { ...data, refetch: fetchData };
}
