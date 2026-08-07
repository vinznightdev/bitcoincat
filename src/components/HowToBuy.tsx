import React from 'react';
import { Wallet, Coins, ArrowRightLeft, Sparkles, Copy, ExternalLink } from 'lucide-react';
import { CONTRACT_ADDRESSES } from '../data/mockData';
import { NetworkOption } from '../types';

interface HowToBuyProps {
  onCopy: (text: string, label: string) => void;
  network: NetworkOption;
}

export const HowToBuy: React.FC<HowToBuyProps> = ({ onCopy, network }) => {
  const steps = [
    {
      step: '01',
      title: 'Get a Robinhood Wallet / EVM Wallet',
      description: 'Download Robinhood Wallet, Rabby, or MetaMask. Set up your seed phrase securely.',
      icon: Wallet,
    },
    {
      step: '02',
      title: 'Fund Wallet on Robinhood Chain',
      description: 'Deposit funds or transfer crypto onto the Robinhood Chain network directly in your wallet.',
      icon: Coins,
    },
    {
      step: '03',
      title: 'Connect to Dexscreener / DEX',
      description: 'Open the DEX terminal on Robinhood Chain. Connect your wallet safely.',
      icon: ExternalLink,
    },
    {
      step: '04',
      title: 'Swap for $BTCAT Token',
      description: 'Paste our official Robinhood Chain contract address, set slippage to ~0.5%, and swap to join $BTCAT!',
      icon: ArrowRightLeft,
    },
  ];

  const handleCopyCA = () => {
    const address = CONTRACT_ADDRESSES[network];
    navigator.clipboard.writeText(address);
    onCopy(address, `${network} Contract Address Copied!`);
  };

  return (
    <section id="how-to-buy" className="py-20 bg-neutral-950 border-t border-amber-500/20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-mono font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>SIMPLE 4-STEP GUIDE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            HOW TO BUY <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-500">
              BITCOIN CAT ($BTCAT)
            </span>
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base">
            Follow these easy steps to swap native crypto into $BTCAT in under 2 minutes.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {steps.map((item) => {
            const IconComponent = item.icon;
            return (
              <div
                key={item.step}
                className="p-6 rounded-3xl bg-neutral-900/90 border border-amber-500/30 hover:border-amber-400 transition-all shadow-xl relative group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-3xl font-black font-mono text-amber-500/40 group-hover:text-amber-400 transition-colors">
                      {item.step}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-300">
                      <IconComponent className="w-5 h-5" />
                    </div>
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-xs text-neutral-400 leading-relaxed">{item.description}</p>
                </div>

                <div className="mt-6 pt-3 border-t border-neutral-800 text-[11px] font-mono text-amber-400/80">
                  Step {item.step} Complete ✓
                </div>
              </div>
            );
          })}
        </div>

        {/* Contract Address Banner Bottom */}
        <div className="bg-gradient-to-r from-amber-950/80 via-neutral-900 to-amber-950/80 border border-amber-500/40 p-6 rounded-3xl backdrop-blur-md flex flex-col md:flex-row items-center justify-between gap-4 shadow-2xl">
          <div className="flex items-center gap-3">
            <span className="text-2xl">😿₿</span>
            <div>
              <h4 className="font-extrabold text-white text-base">Always Verify Official Contract Address</h4>
              <p className="text-xs text-amber-200/80 font-mono mt-0.5">
                Official {network} Contract Address: {CONTRACT_ADDRESSES[network]}
              </p>
            </div>
          </div>

          <button
            onClick={handleCopyCA}
            className="w-full md:w-auto px-6 py-3 rounded-2xl bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-600 hover:from-amber-400 hover:to-yellow-500 text-neutral-950 font-black text-xs font-mono shadow-[0_0_20px_rgba(234,179,8,0.4)] transition-all flex items-center justify-center gap-2 shrink-0"
          >
            <Copy className="w-4 h-4" />
            <span>COPY OFFICIAL {network} CA</span>
          </button>
        </div>

      </div>
    </section>
  );
};

