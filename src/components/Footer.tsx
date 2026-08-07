import React from 'react';
import { Copy, ExternalLink, ArrowUp, Send, Twitter, Coins, Flame, ShieldCheck } from 'lucide-react';
import { CONTRACT_ADDRESSES } from '../data/mockData';
import { NetworkOption } from '../types';

import mascotImg from '../assets/images/gold_coin_mascot_1786080010352.jpg';

interface FooterProps {
  onCopy: (text: string, label: string) => void;
  network: NetworkOption;
}

export const Footer: React.FC<FooterProps> = ({ onCopy, network }) => {
  const handleCopyCA = () => {
    const address = CONTRACT_ADDRESSES[network];
    navigator.clipboard.writeText(address);
    onCopy(address, `${network} Contract Address Copied!`);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-neutral-950 border-t border-amber-500/30 text-neutral-400 pt-16 pb-12 relative overflow-hidden">
      {/* Glow background */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-64 bg-amber-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main Footer Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-neutral-800">
          
          {/* Brand Info (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="relative w-12 h-12 rounded-full p-0.5 bg-gradient-to-tr from-amber-600 via-yellow-300 to-amber-500 shadow-[0_0_15px_rgba(234,179,8,0.5)]">
                <img
                  src={mascotImg}
                  alt="Bitcoin Cat Mascot"
                  className="w-full h-full rounded-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <span className="absolute -bottom-1 -right-1 bg-amber-500 text-neutral-950 font-black text-[9px] rounded-full w-5 h-5 flex items-center justify-center border border-neutral-950 shadow">
                  ₿
                </span>
              </div>
              <div>
                <span className="font-extrabold text-2xl text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-500">
                  BITCOIN CAT
                </span>
                <p className="text-xs text-amber-200/70 font-mono">Crying on a mountain of Bitcoin 😿₿</p>
              </div>
            </div>

            <p className="text-xs text-neutral-400 leading-relaxed max-w-md">
              The original Bitcoin Cat memecoin ($BTCAT) on Robinhood Chain, backed by solid Bitcoin aesthetics, transparent tokenomics, 100% burned liquidity, and an unstoppable crying cat army.
            </p>

            {/* Social Icons */}
            <div className="pt-2 flex items-center gap-3">
              <a
                href="https://t.me/bitcoincatRH"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-xl bg-neutral-900 hover:bg-amber-500/20 text-amber-300 border border-amber-500/30 flex items-center justify-center transition-all hover:scale-105"
                title="Telegram Group (t.me/bitcoincatRH)"
              >
                <Send className="w-4 h-4" />
              </a>

              <a
                href="https://x.com/i/communities/2029880387883643053"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-xl bg-neutral-900 hover:bg-amber-500/20 text-amber-300 border border-amber-500/30 flex items-center justify-center transition-all hover:scale-105"
                title="Twitter Community"
              >
                <Twitter className="w-4 h-4" />
              </a>

              <a
                href="https://dexscreener.com"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-xl bg-neutral-900 hover:bg-amber-500/20 text-amber-300 border border-amber-500/30 flex items-center justify-center transition-all hover:scale-105"
                title="Dexscreener"
              >
                <Coins className="w-4 h-4" />
              </a>

              <a
                href="https://dextools.io"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-xl bg-neutral-900 hover:bg-amber-500/20 text-amber-300 border border-amber-500/30 flex items-center justify-center transition-all hover:scale-105"
                title="Dextools"
              >
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-sm font-bold text-white uppercase font-mono tracking-wider">Navigation</h4>
            <ul className="space-y-2 text-xs font-semibold">
              <li>
                <button onClick={() => scrollToSection('hero')} className="hover:text-amber-400 transition-colors">
                  Hero Section
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('tokenomics')} className="hover:text-amber-400 transition-colors">
                  Tokenomics Breakdown
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('dexscreener')} className="hover:text-amber-400 transition-colors flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                  Dexscreener Live Chart
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('how-to-buy')} className="hover:text-amber-400 transition-colors">
                  How to Buy $BTCAT
                </button>
              </li>
            </ul>
          </div>

          {/* Contract Address & Trust (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="text-sm font-bold text-white uppercase font-mono tracking-wider">
              {network} Contract Address
            </h4>
            
            <div className="p-3 rounded-2xl bg-neutral-900 border border-amber-500/30 flex items-center justify-between gap-2">
              <span className="font-mono text-xs text-amber-300 truncate">
                {CONTRACT_ADDRESSES[network]}
              </span>
              <button
                onClick={handleCopyCA}
                className="p-2 rounded-xl bg-amber-500/20 text-amber-300 hover:bg-amber-500/30 border border-amber-500/40 shrink-0 transition-all"
                title="Copy Address"
              >
                <Copy className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center gap-4 text-xs font-mono text-amber-300/80">
              <span className="flex items-center gap-1">
                <Flame className="w-3.5 h-3.5 text-amber-500" /> LP Burned
              </span>
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> Audited
              </span>
              <span className="flex items-center gap-1">
                <Coins className="w-3.5 h-3.5 text-yellow-400" /> 0% Tax
              </span>
            </div>
          </div>

        </div>

        {/* Disclaimer & Back To Top */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-6 text-[11px] text-neutral-500 font-mono">
          <p className="max-w-3xl leading-relaxed">
            <strong className="text-neutral-400">DISCLAIMER:</strong> BITCOIN CAT ($BTCAT) is a fun meme token with zero intrinsic financial promise. Cryptocurrencies are volatile. Please do your own research (DYOR) and stack your Bitcoin coins responsibly.
          </p>

          <button
            onClick={scrollToTop}
            className="p-3 rounded-xl bg-neutral-900 text-amber-300 border border-amber-500/30 hover:border-amber-400 transition-all flex items-center gap-2 shrink-0 font-bold"
          >
            <span>BACK TO TOP</span>
            <ArrowUp className="w-4 h-4 text-amber-400" />
          </button>
        </div>

        {/* Copyright */}
        <div className="mt-8 text-center text-xs text-neutral-600 font-mono">
          © {new Date().getFullYear()} BITCOIN CAT ($BTCAT) Community. All rights reserved. 😿₿
        </div>

      </div>
    </footer>
  );
};

