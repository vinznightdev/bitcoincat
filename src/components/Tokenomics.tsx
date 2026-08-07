import React from 'react';
import { Flame, Percent, Lock, Coins } from 'lucide-react';

export const Tokenomics: React.FC = () => {

  return (
    <section id="tokenomics" className="py-20 relative bg-neutral-950 border-t border-amber-500/20">
      {/* Background glow accents */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-amber-600/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-orange-500/10 blur-[130px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-mono font-semibold uppercase">
            <Coins className="w-3.5 h-3.5 text-amber-400" />
            <span>Unruggable Tokenomics</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white">
            BITCOIN CATONOMICS & <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-500">
              BITCOIN CAT ALLOCATION
            </span>
          </h2>
          <p className="text-neutral-400 text-base sm:text-lg">
            Designed for long-term sustainability, zero team dumping, 100% LP burn, and pure Bitcoin meme energy.
          </p>
        </div>

        {/* 4 Pillars Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="p-6 rounded-2xl bg-neutral-900/90 border border-amber-500/30 hover:border-amber-400 transition-all shadow-xl group">
            <div className="w-12 h-12 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <Coins className="w-6 h-6 text-amber-400" />
            </div>
            <p className="text-xs text-amber-300/80 font-mono uppercase">Total Supply</p>
            <h3 className="text-2xl font-black text-white mt-1">1,000,000,000</h3>
            <p className="text-xs text-neutral-400 mt-2">1 Billion $BTCAT created at genesis. Fixed forever.</p>
          </div>

          <div className="p-6 rounded-2xl bg-neutral-900/90 border border-amber-500/30 hover:border-amber-400 transition-all shadow-xl group">
            <div className="w-12 h-12 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <Percent className="w-6 h-6 text-yellow-400" />
            </div>
            <p className="text-xs text-amber-300/80 font-mono uppercase">Buy / Sell Tax</p>
            <h3 className="text-2xl font-black text-emerald-400 mt-1">0% / 0%</h3>
            <p className="text-xs text-neutral-400 mt-2">No transfer fees or hidden taxes. Pure trading freedom.</p>
          </div>

          <div className="p-6 rounded-2xl bg-neutral-900/90 border border-amber-500/30 hover:border-amber-400 transition-all shadow-xl group">
            <div className="w-12 h-12 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <Flame className="w-6 h-6 text-amber-500" />
            </div>
            <p className="text-xs text-amber-300/80 font-mono uppercase">Liquidity Pool</p>
            <h3 className="text-2xl font-black text-amber-400 mt-1">100% BURNED</h3>
            <p className="text-xs text-neutral-400 mt-2">LP tokens permanently burned at launch. Zero rug risk.</p>
          </div>

          <div className="p-6 rounded-2xl bg-neutral-900/90 border border-amber-500/30 hover:border-amber-400 transition-all shadow-xl group">
            <div className="w-12 h-12 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <Lock className="w-6 h-6 text-emerald-400" />
            </div>
            <p className="text-xs text-amber-300/80 font-mono uppercase">Contract Status</p>
            <h3 className="text-2xl font-black text-white mt-1">RENOUNCED</h3>
            <p className="text-xs text-neutral-400 mt-2">Ownership revoked. Immutable code on blockchain.</p>
          </div>
        </div>

      </div>
    </section>
  );
};

