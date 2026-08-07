import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Tokenomics } from './components/Tokenomics';
import { DexscreenChart } from './components/DexscreenChart';
import { HowToBuy } from './components/HowToBuy';
import { Footer } from './components/Footer';
import { CopyNotification } from './components/CopyNotification';
import { NetworkOption } from './types';
import { MemeBannersGallery, SingleBannerCard, BANNER_IMAGES } from './components/MemeBanners';

export default function App() {
  const [network, setNetwork] = useState<NetworkOption>('ROBINHOOD');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const handleCopy = (text: string, label: string) => {
    setToastMessage(label);
    setTimeout(() => {
      setToastMessage(null);
    }, 2800);
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 font-sans selection:bg-amber-500 selection:text-neutral-950">
      {/* Toast popup */}
      <CopyNotification message={toastMessage} />

      {/* Main Layout Sections */}
      <Header onCopy={handleCopy} network={network} setNetwork={setNetwork} />
      
      <main>
        {/* Section 1: Hero */}
        <Hero onCopy={handleCopy} network={network} />

        {/* Feature Banner 1 */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 mb-12 relative z-10">
          <SingleBannerCard
            src={BANNER_IMAGES[0]}
            alt="Bitcoin Cat Hero Banner"
            tag="Featured $BTCAT Banner"
            caption="😿 $BTCAT on Robinhood Chain — Crying on a Mountain of Bitcoin!"
          />
        </div>

        {/* Section 2: Tokenomics */}
        <Tokenomics />

        {/* Feature Banner 2 */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10">
          <SingleBannerCard
            src={BANNER_IMAGES[1]}
            alt="Bitcoin Cat Unruggable Tokenomics Banner"
            tag="Unruggable LP Burn"
            caption="🔥 100% Liquidity Permanently Burned on Robinhood Chain"
          />
        </div>

        {/* Section 3: Dexscreen Chart */}
        <DexscreenChart onCopy={handleCopy} network={network} setNetwork={setNetwork} />

        {/* Section 4: All Meme Banners Gallery */}
        <MemeBannersGallery />

        {/* Section 5: How To Buy */}
        <HowToBuy onCopy={handleCopy} network={network} />
      </main>

      {/* Section 6: Footer */}
      <Footer onCopy={handleCopy} network={network} />
    </div>
  );
}

