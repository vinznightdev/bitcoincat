import React from 'react';
import { Sparkles, Flame, Coins, ShieldCheck } from 'lucide-react';

export const BANNER_IMAGES = [
  'https://www.image2url.com/r2/default/images/1786081999066-0981e37b-3682-4f8b-a0e9-b72e65475ce2.png',
  'https://www.image2url.com/r2/default/images/1786081987403-57a315c4-ddf8-4c95-88cf-e4fc65278280.png',
  'https://www.image2url.com/r2/default/images/1786081976577-c0b64ba7-0867-40b4-97c6-f1595c6b137f.png',
];

interface BannerCardProps {
  src: string;
  alt: string;
  caption?: string;
  tag?: string;
}

export const SingleBannerCard: React.FC<BannerCardProps> = ({ src, alt, caption, tag }) => {
  return (
    <div className="relative group rounded-3xl overflow-hidden border-2 border-amber-500/40 bg-neutral-900/90 shadow-[0_10px_30px_rgba(234,179,8,0.15)] hover:border-amber-400 transition-all duration-300">
      <div className="relative w-full overflow-hidden bg-neutral-950 flex items-center justify-center min-h-[200px]">
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          className="w-full h-auto object-cover max-h-[500px] transform group-hover:scale-[1.02] transition-transform duration-500"
        />
        {tag && (
          <div className="absolute top-4 left-4 bg-neutral-950/80 backdrop-blur-md border border-amber-500/40 px-3 py-1 rounded-full text-amber-300 text-xs font-mono font-bold flex items-center gap-1.5 shadow-lg">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>{tag}</span>
          </div>
        )}
      </div>
      {caption && (
        <div className="p-4 bg-gradient-to-r from-neutral-950 via-neutral-900 to-neutral-950 border-t border-amber-500/20 text-center font-mono text-xs text-amber-200/90">
          {caption}
        </div>
      )}
    </div>
  );
};

export const MemeBannersGallery: React.FC = () => {
  return (
    <section className="py-16 relative bg-neutral-950 border-t border-amber-500/20">
      <div className="absolute top-1/2 right-1/4 w-80 h-80 bg-amber-500/10 blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-mono font-semibold uppercase">
            <Flame className="w-3.5 h-3.5 text-amber-400" />
            <span>Official $BTCAT Visual Banners</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            BITCOIN CAT <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-500">
              COMMUNITY MEME BANNERS
            </span>
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base">
            Official promotional banners for $BTCAT on Robinhood Chain. Share the crying cat army across Twitter, Telegram, and Reddit!
          </p>
        </div>

        {/* Grid Display of all 3 banners */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <SingleBannerCard
            src={BANNER_IMAGES[0]}
            alt="Bitcoin Cat Official Banner 1"
            tag="Banner #1"
            caption="😿 Bitcoin Cat Stacking Gold & Sats"
          />
          <SingleBannerCard
            src={BANNER_IMAGES[1]}
            alt="Bitcoin Cat Official Banner 2"
            tag="Banner #2"
            caption="🚀 Unruggable Robinhood Chain $BTCAT"
          />
          <SingleBannerCard
            src={BANNER_IMAGES[2]}
            alt="Bitcoin Cat Official Banner 3"
            tag="Banner #3"
            caption="🔥 100% LP Burned Crying Cat Meme"
          />
        </div>
      </div>
    </section>
  );
};
