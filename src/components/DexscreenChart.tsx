import React from 'react';
import { ExternalLink, Copy, TrendingUp, RefreshCw, Flame } from 'lucide-react';
import { CONTRACT_ADDRESSES } from '../data/mockData';
import { NetworkOption } from '../types';
import { useDexscreener } from '../hooks/useDexscreener';

interface DexscreenChartProps {
  onCopy: (text: string, label: string) => void;
  network: NetworkOption;
  setNetwork: (net: NetworkOption) => void;
}

export const DexscreenChart: React.FC<DexscreenChartProps> = ({ onCopy, network }) => {
  const {
    priceUsdFormatted,
    priceChange24h,
    marketCapFormatted,
    volume24hFormatted,
    liquidityUsdFormatted,
    loading,
    refetch,
  } = useDexscreener();

  const handleRefresh = async () => {
    await refetch();
  };

  const handleCopyCA = () => {
    const address = CONTRACT_ADDRESSES[network];
    navigator.clipboard.writeText(address);
    onCopy(address, `${network} Contract Address Copied!`);
  };

  const PAIR_URL = "https://dexscreener.com/robinhood/0x8735d713b8a5bcbca350889265c19d34bcf82959121eec5bdee8e735187d4dc4";
  const IFRAME_SRC = "https://dexscreener.com/robinhood/0x8735d713b8a5bcbca350889265c19d34bcf82959121eec5bdee8e735187d4dc4?embed=1&loadChartSettings=0&chartLeftToolbar=0&chartTheme=dark&theme=dark&chartStyle=0&chartType=usd&interval=15";

  const isPositive = priceChange24h >= 0;

  return (
    <section id="dexscreener" className="py-20 bg-neutral-900 border-t border-amber-500/20 relative overflow-hidden">
      {/* Background Lighting */}
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-amber-500/10 blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-orange-500/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-400 text-xs font-mono font-semibold mb-3">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>DEXSCREENER LIVE BITCOIN CAT CHART</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
              DEXSCREENER CHART & <br className="hidden sm:inline" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-500">
                REALTIME BITCOIN CAT MARKET
              </span>
            </h2>
          </div>

          {/* Action buttons */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={handleRefresh}
              className="px-4 py-2.5 rounded-xl bg-neutral-950 text-amber-300 border border-amber-500/30 text-xs font-mono font-bold hover:border-amber-400 transition-all flex items-center gap-2"
            >
              <RefreshCw className={`w-3.5 h-3.5 text-amber-400 ${loading ? 'animate-spin' : ''}`} />
              <span>Refresh Chart</span>
            </button>

            <a
              href={PAIR_URL}
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-600 text-neutral-950 text-xs font-mono font-extrabold shadow-[0_0_15px_rgba(234,179,8,0.3)] hover:shadow-[0_0_25px_rgba(234,179,8,0.6)] transition-all flex items-center gap-1.5"
            >
              <span>Dexscreener.com Terminal</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Live Market Bar Header */}
        <div className="bg-neutral-950 border border-amber-500/30 rounded-2xl p-4 mb-8 shadow-xl grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 font-mono text-xs">
          <div>
            <span className="text-neutral-400 uppercase text-[10px]">Pair:</span>
            <p className="font-bold text-amber-300 text-sm mt-0.5">$BTCAT / ROBINHOOD</p>
          </div>
          <div>
            <span className="text-neutral-400 uppercase text-[10px]">Price USD:</span>
            <p className="font-extrabold text-amber-400 text-sm mt-0.5">{priceUsdFormatted}</p>
          </div>
          <div>
            <span className="text-neutral-400 uppercase text-[10px]">24h Change:</span>
            <p className={`font-bold text-sm mt-0.5 flex items-center gap-1 ${isPositive ? 'text-emerald-400' : 'text-red-400'}`}>
              <TrendingUp className={`w-3.5 h-3.5 inline ${!isPositive ? 'rotate-180' : ''}`} />
              {isPositive ? '+' : ''}{priceChange24h.toFixed(2)}%
            </p>
          </div>
          <div>
            <span className="text-neutral-400 uppercase text-[10px]">Market Cap / FDV:</span>
            <p className="font-bold text-amber-300 text-sm mt-0.5">{marketCapFormatted}</p>
          </div>
          <div>
            <span className="text-neutral-400 uppercase text-[10px]">24h Volume:</span>
            <p className="font-bold text-neutral-200 text-sm mt-0.5">{volume24hFormatted}</p>
          </div>
          <div>
            <span className="text-neutral-400 uppercase text-[10px]">Contract:</span>
            <button 
              onClick={handleCopyCA}
              className="font-bold text-amber-300 hover:text-amber-200 text-xs mt-0.5 flex items-center gap-1"
            >
              <span>{CONTRACT_ADDRESSES[network].slice(0, 6)}...</span>
              <Copy className="w-3 h-3 text-amber-400" />
            </button>
          </div>
        </div>

        {/* Full-width Embedded Dexscreener Chart */}
        <div className="w-full rounded-3xl overflow-hidden border-2 border-amber-500/40 bg-neutral-950 shadow-[0_20px_50px_rgba(0,0,0,0.8)]">
          <style>{`
            #dexscreener-embed{position:relative;width:100%;padding-bottom:125%;}
            @media(min-width:1400px){#dexscreener-embed{padding-bottom:65%;}}
            #dexscreener-embed iframe{position:absolute;width:100%;height:100%;top:0;left:0;border:0;}
          `}</style>
          <div id="dexscreener-embed">
            <iframe
              src={IFRAME_SRC}
              title="Bitcoin Cat Dexscreener Live Chart"
            ></iframe>
          </div>
        </div>

        {/* Bottom Status Bar */}
        <div className="mt-4 p-4 rounded-2xl bg-neutral-950/80 border border-amber-500/20 backdrop-blur-md flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono text-neutral-400">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
            <span className="text-emerald-300 font-bold">Bitcoin Cat Dexscreener API Connected</span>
          </div>
          <div className="flex items-center gap-4 text-amber-300/80">
            <span>Market Cap: {marketCapFormatted}</span>
            <span>Liquidity: {liquidityUsdFormatted}</span>
            <span className="hidden md:inline flex items-center gap-1">
              <Flame className="w-3 h-3 text-amber-400 inline" /> 100% LP Burned
            </span>
          </div>
        </div>

      </div>
    </section>
  );
};
