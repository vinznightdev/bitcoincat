import React, { useState } from 'react';
import { Copy, Menu, X, Coins, TrendingUp, Flame, Send, Twitter } from 'lucide-react';
import { CONTRACT_ADDRESSES } from '../data/mockData';
import { NetworkOption } from '../types';
import { useDexscreener } from '../hooks/useDexscreener';

interface HeaderProps {
  onCopy: (text: string, label: string) => void;
  network: NetworkOption;
  setNetwork: (net: NetworkOption) => void;
}

import mascotImg from '../assets/images/gold_coin_mascot_1786080010352.jpg';

export const Header: React.FC<HeaderProps> = ({ onCopy, network, setNetwork }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { priceUsdFormatted, priceChange24h, marketCapFormatted } = useDexscreener();
  const isPositive = priceChange24h >= 0;

  const handleCopyCA = () => {
    const address = CONTRACT_ADDRESSES[network];
    navigator.clipboard.writeText(address);
    onCopy(address, `${network} Contract Address Copied!`);
  };

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-neutral-950/80 border-b border-amber-500/20 shadow-[0_4px_30px_rgba(0,0,0,0.8)]">
      {/* Top Banner Ticker */}
      <div className="bg-gradient-to-r from-amber-950 via-yellow-950 to-amber-950 border-b border-amber-500/30 text-amber-200 text-xs py-1.5 px-4 overflow-hidden">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 text-xs font-mono overflow-x-auto no-scrollbar whitespace-nowrap">
            <span className="flex items-center gap-1.5 text-amber-400 font-bold">
              <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              BITCOIN CAT TICKER
            </span>
            <span className="text-neutral-400">|</span>
            <span>$BTCAT: <strong className="text-amber-300">{priceUsdFormatted}</strong></span>
            <span className={`${isPositive ? 'text-emerald-400' : 'text-red-400'} font-semibold flex items-center gap-0.5`}>
              <TrendingUp className={`w-3 h-3 inline ${!isPositive ? 'rotate-180' : ''}`} /> {isPositive ? '+' : ''}{priceChange24h.toFixed(2)}% 24h
            </span>
            <span className="text-neutral-400">|</span>
            <span>MCAP: <strong className="text-amber-300">{marketCapFormatted}</strong></span>
            <span className="text-neutral-400">|</span>
            <span>BITCOIN CAT COINS: <strong className="text-amber-300">1,000,000,000 ₿</strong></span>
            <span className="text-neutral-400">|</span>
            <span className="flex items-center gap-1 text-amber-400">
              <Flame className="w-3 h-3 text-amber-500" /> 100% LP BURNED
            </span>
          </div>

          <div className="hidden md:flex items-center gap-2">
            <span className="text-amber-400 font-bold text-xs bg-amber-500/10 border border-amber-500/30 px-2.5 py-0.5 rounded-full">
              Chain: Robinhood Chain 🏹
            </span>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Logo */}
        <div 
          onClick={() => scrollToSection('hero')} 
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="relative w-12 h-12 rounded-full p-0.5 bg-gradient-to-tr from-amber-600 via-yellow-300 to-amber-500 shadow-[0_0_15px_rgba(234,179,8,0.5)] group-hover:scale-105 transition-transform">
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
            <div className="flex items-center gap-1.5">
              <span className="font-extrabold text-xl md:text-2xl tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-500 uppercase drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
                BITCOIN CAT
              </span>
              <span className="bg-amber-500/20 text-amber-300 border border-amber-500/40 text-[10px] font-mono px-1.5 py-0.5 rounded uppercase font-semibold">
                $BTCAT
              </span>
            </div>
            <p className="text-[10px] text-amber-200/60 tracking-widest font-mono">
              CRYING CAT ON BITCOIN MOUNTAIN
            </p>
          </div>
        </div>

        {/* Desktop Links */}
        <nav className="hidden lg:flex items-center gap-8 text-sm font-semibold text-neutral-300">
          <button
            onClick={() => scrollToSection('hero')}
            className="hover:text-amber-400 transition-colors py-1"
          >
            Hero
          </button>
          <button
            onClick={() => scrollToSection('tokenomics')}
            className="hover:text-amber-400 transition-colors py-1"
          >
            Tokenomics
          </button>
          <button
            onClick={() => scrollToSection('dexscreener')}
            className="hover:text-amber-400 transition-colors py-1 flex items-center gap-1.5"
          >
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
            Dexscreener Chart
          </button>
          <button
            onClick={() => scrollToSection('how-to-buy')}
            className="hover:text-amber-400 transition-colors py-1"
          >
            How to Buy
          </button>
        </nav>

        {/* Action Buttons */}
        <div className="hidden sm:flex items-center gap-2">
          <a
            href="https://t.me/bitcoincatRH"
            target="_blank"
            rel="noreferrer"
            className="p-2 rounded-xl bg-neutral-900 hover:bg-amber-500/20 text-amber-300 border border-amber-500/30 transition-all hover:scale-105"
            title="Telegram Group"
          >
            <Send className="w-4 h-4" />
          </a>

          <a
            href="https://x.com/i/communities/2029880387883643053"
            target="_blank"
            rel="noreferrer"
            className="p-2 rounded-xl bg-neutral-900 hover:bg-amber-500/20 text-amber-300 border border-amber-500/30 transition-all hover:scale-105"
            title="Twitter Community"
          >
            <Twitter className="w-4 h-4" />
          </a>

          <button
            onClick={handleCopyCA}
            className="flex items-center gap-2 bg-neutral-900/90 hover:bg-neutral-800 text-amber-300 border border-amber-500/30 px-3.5 py-2 rounded-xl text-xs font-mono font-medium transition-all shadow-inner hover:border-amber-400"
            title="Copy Contract Address"
          >
            <Copy className="w-3.5 h-3.5 text-amber-400" />
            <span>CA: {CONTRACT_ADDRESSES[network].slice(0, 6)}...{CONTRACT_ADDRESSES[network].slice(-4)}</span>
          </button>

          <button
            onClick={() => scrollToSection('dexscreener')}
            className="flex items-center gap-2 bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-600 hover:from-amber-400 hover:to-yellow-500 text-neutral-950 font-extrabold px-5 py-2.5 rounded-xl text-sm shadow-[0_0_20px_rgba(234,179,8,0.4)] hover:shadow-[0_0_30px_rgba(234,179,8,0.7)] transition-all transform hover:-translate-y-0.5 active:translate-y-0"
          >
            <Coins className="w-4 h-4 text-neutral-950" />
            <span>BUY $BTCAT</span>
          </button>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 rounded-lg bg-neutral-900 text-amber-400 border border-amber-500/20"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-neutral-950/95 border-b border-amber-500/30 px-4 py-6 space-y-4 backdrop-blur-xl">
          <div className="flex items-center justify-between pb-3 border-b border-neutral-800">
            <span className="text-xs text-amber-400/80 font-mono">Chain:</span>
            <span className="px-2.5 py-1 text-xs font-bold rounded bg-amber-500 text-neutral-950">
              Robinhood Chain 🏹
            </span>
          </div>

          <div className="flex flex-col space-y-3 font-semibold text-neutral-200">
            <button
              onClick={() => scrollToSection('hero')}
              className="text-left py-2 px-3 rounded-lg hover:bg-neutral-900 hover:text-amber-400"
            >
              Hero
            </button>
            <button
              onClick={() => scrollToSection('tokenomics')}
              className="text-left py-2 px-3 rounded-lg hover:bg-neutral-900 hover:text-amber-400"
            >
              Tokenomics
            </button>
            <button
              onClick={() => scrollToSection('dexscreener')}
              className="text-left py-2 px-3 rounded-lg hover:bg-neutral-900 hover:text-amber-400 flex items-center gap-2"
            >
              <span className="w-2 h-2 rounded-full bg-amber-400" />
              Dexscreener Chart
            </button>
            <button
              onClick={() => scrollToSection('how-to-buy')}
              className="text-left py-2 px-3 rounded-lg hover:bg-neutral-900 hover:text-amber-400"
            >
              How to Buy
            </button>
          </div>

          <div className="pt-2 flex flex-col gap-3">
            <div className="grid grid-cols-2 gap-2">
              <a
                href="https://t.me/bitcoincatRH"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 bg-neutral-900 text-amber-300 border border-amber-500/30 py-2.5 rounded-xl text-xs font-bold hover:bg-amber-500/10"
              >
                <Send className="w-3.5 h-3.5 text-amber-400" />
                <span>Telegram</span>
              </a>
              <a
                href="https://x.com/i/communities/2029880387883643053"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 bg-neutral-900 text-amber-300 border border-amber-500/30 py-2.5 rounded-xl text-xs font-bold hover:bg-amber-500/10"
              >
                <Twitter className="w-3.5 h-3.5 text-amber-400" />
                <span>Twitter</span>
              </a>
            </div>

            <button
              onClick={handleCopyCA}
              className="w-full flex items-center justify-center gap-2 bg-neutral-900 text-amber-300 border border-amber-500/30 py-2.5 rounded-xl font-mono text-xs"
            >
              <Copy className="w-4 h-4 text-amber-400" />
              <span>Copy {network} CA</span>
            </button>

            <button
              onClick={() => scrollToSection('dexscreener')}
              className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-600 text-neutral-950 font-extrabold py-3 rounded-xl text-sm shadow-[0_0_20px_rgba(234,179,8,0.4)]"
            >
              <Coins className="w-4 h-4" />
              <span>BUY $BTCAT NOW</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

