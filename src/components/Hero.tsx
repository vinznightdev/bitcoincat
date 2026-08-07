import React, { useState } from 'react';
import { Copy, TrendingUp, Sparkles, ShieldCheck, Flame, HeartHandshake, Award, Send, Twitter } from 'lucide-react';
import { motion } from 'motion/react';
import { CONTRACT_ADDRESSES } from '../data/mockData';
import { NetworkOption } from '../types';

import heroCatImg from '../assets/images/crying_gold_cat_hero_1786079994873.jpg';

interface HeroProps {
  onCopy: (text: string, label: string) => void;
  network: NetworkOption;
}

export const Hero: React.FC<HeroProps> = ({ onCopy, network }) => {
  const [tearsCollected, setTearsCollected] = useState<number>(21000);
  const [showTearEffect, setShowTearEffect] = useState<boolean>(false);

  const handleWipeTear = () => {
    setTearsCollected((prev) => prev + 1);
    setShowTearEffect(true);
    setTimeout(() => setShowTearEffect(false), 800);
  };

  const handleCopyCA = () => {
    const address = CONTRACT_ADDRESSES[network];
    navigator.clipboard.writeText(address);
    onCopy(address, `${network} Contract Address Copied!`);
  };

  const scrollToDex = () => {
    const element = document.getElementById('dexscreener');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative pt-8 pb-20 overflow-hidden bg-gradient-to-b from-neutral-950 via-neutral-900 to-amber-950/40">
      {/* Background Golden Glow & Radial Light */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-amber-500/10 blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute top-12 left-10 w-72 h-72 bg-orange-500/10 blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-amber-600/10 blur-[120px] rounded-full pointer-events-none" />

      {/* Hero Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Tag */}
        <div className="flex justify-center mb-6">
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-amber-500/10 via-yellow-500/20 to-amber-500/10 border border-amber-500/30 text-amber-300 text-xs md:text-sm font-semibold tracking-wide shadow-[0_0_15px_rgba(234,179,8,0.2)]"
          >
            <Sparkles className="w-4 h-4 text-amber-400 animate-spin" style={{ animationDuration: '6s' }} />
            <span>THE ORIGINAL BITCOIN CAT MEMECOIN ($BTCAT)</span>
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
            <span className="text-amber-200/80 font-mono">100% UNRUGGABLE</span>
          </motion.div>
        </div>

        {/* Main Grid: Left Text, Right Bitcoin Cat Image */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Headlines & Action CTA */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-6">
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold tracking-tight text-white leading-[1.08]"
            >
              CRYING ON A <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-yellow-400 to-orange-500 drop-shadow-[0_4px_12px_rgba(234,179,8,0.3)]">
                MOUNTAIN OF BITCOIN
              </span>
            </motion.h1>

            <p className="text-base sm:text-lg lg:text-xl text-neutral-300 font-normal max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Meet <strong>Bitcoin Cat</strong> ($BTCAT) — the viral kitten crying over billions in pure Bitcoin coins! When the market dips or pumps, we stack physical Bitcoin coins and hold tight.
            </p>

            {/* Contract Address Bar */}
            <div className="pt-2 max-w-xl mx-auto lg:mx-0">
              <div className="p-3 rounded-2xl bg-neutral-900/90 border border-amber-500/30 backdrop-blur-md shadow-[0_4px_20px_rgba(0,0,0,0.6)] flex flex-col sm:flex-row items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 w-full sm:w-auto overflow-hidden">
                  <span className="bg-amber-500/20 text-amber-300 font-mono text-xs px-2.5 py-1 rounded-lg border border-amber-500/30 font-bold shrink-0">
                    {network} CA
                  </span>
                  <span className="text-xs sm:text-sm font-mono text-neutral-300 truncate tracking-tight">
                    {CONTRACT_ADDRESSES[network]}
                  </span>
                </div>
                <button
                  onClick={handleCopyCA}
                  className="w-full sm:w-auto shrink-0 flex items-center justify-center gap-1.5 bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 px-4 py-2 rounded-xl text-xs font-semibold font-mono transition-all hover:scale-105 active:scale-95"
                >
                  <Copy className="w-3.5 h-3.5 text-amber-400" />
                  <span>COPY CA</span>
                </button>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-2">
              <button
                onClick={scrollToDex}
                className="w-full sm:w-auto px-7 py-3.5 rounded-2xl bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-600 hover:from-amber-400 hover:to-yellow-500 text-neutral-950 font-black text-sm shadow-[0_0_30px_rgba(234,179,8,0.5)] hover:shadow-[0_0_45px_rgba(234,179,8,0.8)] transition-all transform hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4 fill-neutral-950" />
                <span>BUY $BTCAT ON DEX</span>
              </button>

              <a
                href="https://t.me/bitcoincatRH"
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto px-5 py-3.5 rounded-2xl bg-neutral-900 hover:bg-neutral-800 text-amber-300 border border-amber-500/40 font-bold text-sm transition-all flex items-center justify-center gap-2 hover:border-amber-400 shadow-lg hover:scale-105"
              >
                <Send className="w-4 h-4 text-amber-400" />
                <span>TELEGRAM</span>
              </a>

              <a
                href="https://x.com/i/communities/2029880387883643053"
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto px-5 py-3.5 rounded-2xl bg-neutral-900 hover:bg-neutral-800 text-amber-300 border border-amber-500/40 font-bold text-sm transition-all flex items-center justify-center gap-2 hover:border-amber-400 shadow-lg hover:scale-105"
              >
                <Twitter className="w-4 h-4 text-amber-400" />
                <span>TWITTER</span>
              </a>
            </div>

            {/* Key Trust Signals */}
            <div className="pt-4 flex flex-wrap justify-center lg:justify-start gap-6 text-xs text-neutral-400 font-medium">
              <div className="flex items-center gap-1.5 text-amber-300/90">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Audited Smart Contract</span>
              </div>
              <div className="flex items-center gap-1.5 text-amber-300/90">
                <Flame className="w-4 h-4 text-amber-500" />
                <span>100% LP Burned Forever</span>
              </div>
              <div className="flex items-center gap-1.5 text-amber-300/90">
                <Award className="w-4 h-4 text-yellow-400" />
                <span>0% Buy / Sell Tax</span>
              </div>
            </div>

          </div>

          {/* Right Column: Hero Image with Golden Frame & Interactive Tear Button */}
          <div className="lg:col-span-5 relative flex flex-col items-center justify-center">
            
            {/* Golden Frame Wrap */}
            <div className="relative group w-full max-w-md">
              
              {/* Outer Golden Glow Ring */}
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-amber-500 via-yellow-300 to-amber-600 opacity-75 blur-lg group-hover:opacity-100 transition duration-500 animate-pulse" />

              {/* Main Image Container */}
              <div className="relative rounded-3xl overflow-hidden border-2 border-yellow-400/80 bg-neutral-950 shadow-[0_20px_50px_rgba(0,0,0,0.9)] p-2">
                <img
                  src={heroCatImg}
                  alt="Bitcoin Cat sitting on a mountain of Bitcoin coins"
                  className="w-full h-auto rounded-2xl object-cover transform group-hover:scale-[1.02] transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />

                {/* Floating Bitcoin Coin Badge Top Left */}
                <div className="absolute top-4 left-4 bg-neutral-950/90 backdrop-blur-md border border-amber-500/40 px-3 py-1.5 rounded-xl shadow-xl flex items-center gap-2">
                  <span className="text-xl">😿₿</span>
                  <div>
                    <p className="text-[10px] text-neutral-400 font-mono uppercase">Status</p>
                    <p className="text-xs font-bold text-amber-300">Crying on Bitcoin</p>
                  </div>
                </div>

                {/* Floating Badge Bottom Right */}
                <div className="absolute bottom-4 right-4 bg-gradient-to-r from-amber-950/90 to-neutral-950/90 backdrop-blur-md border border-yellow-400/50 px-3.5 py-2 rounded-xl shadow-2xl flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-emerald-400 animate-ping" />
                  <span className="text-xs font-bold text-amber-200">100% Bitcoin Standard</span>
                </div>
              </div>
            </div>

            {/* Interactive "Wipe Tear for Bitcoin" Game */}
            <div className="mt-6 w-full max-w-md bg-neutral-900/80 border border-amber-500/30 rounded-2xl p-4 backdrop-blur-md text-center shadow-xl">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-amber-300 font-semibold flex items-center gap-1.5">
                  <HeartHandshake className="w-4 h-4 text-amber-400" />
                  Bitcoin Cat Tear Wiper
                </span>
                <span className="text-xs font-mono text-yellow-400 font-bold">
                  {tearsCollected.toLocaleString()} Satoshis Wiped 💧
                </span>
              </div>
              <button
                onClick={handleWipeTear}
                className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-amber-500/20 via-yellow-500/30 to-amber-500/20 hover:from-amber-500/40 hover:to-yellow-500/40 text-amber-200 border border-amber-500/40 font-semibold text-xs transition-all flex items-center justify-center gap-2 active:scale-95"
              >
                <span>💧 Tap to Comfort Bitcoin Cat & Collect Satoshis (+1)</span>
              </button>
              {showTearEffect && (
                <motion.p 
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: -5 }}
                  className="text-[11px] text-yellow-300 font-mono mt-1 font-bold"
                >
                  ✨ Bitcoin Cat purrs! +1 Satoshi added to vault!
                </motion.p>
              )}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

