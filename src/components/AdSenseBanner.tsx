import React, { useEffect, useState, useRef } from 'react';
import { Sparkles } from 'lucide-react';
import { ADSENSE_CONFIG, pushAdSense } from '../utils/adSenseService';

interface AdSenseBannerProps {
  isPremium?: boolean;
  onOpenRemoveAds?: () => void;
  language?: 'tr' | 'en';
}

export const AdSenseBanner: React.FC<AdSenseBannerProps> = ({
  isPremium,
  language = 'tr',
}) => {
  const [adLoaded, setAdLoaded] = useState(false);
  const insRef = useRef<HTMLModElement | null>(null);
  const isTr = language === 'tr';

  useEffect(() => {
    if (!isPremium) {
      pushAdSense();

      // Check if Google AdSense injected an iframe or marked the ad as filled
      const interval = setInterval(() => {
        if (insRef.current) {
          const hasIframe = insRef.current.querySelector('iframe');
          const status = insRef.current.getAttribute('data-ad-status');
          if (hasIframe || status === 'filled') {
            setAdLoaded(true);
            clearInterval(interval);
          }
        }
      }, 1000);

      const timeout = setTimeout(() => clearInterval(interval), 10000);

      return () => {
        clearInterval(interval);
        clearTimeout(timeout);
      };
    }
  }, [isPremium]);

  // If user is VIP / Paid to remove ads, never render the banner
  if (isPremium) {
    return null;
  }

  const hasSlot = Boolean(ADSENSE_CONFIG.bottomBannerSlot && ADSENSE_CONFIG.bottomBannerSlot !== '1234567890');

  return (
    <aside
      aria-label={isTr ? 'Reklamlar' : 'Advertisements'}
      className={`w-full shrink-0 z-30 transition-all duration-300 flex flex-col items-center justify-center text-center select-none ${
        adLoaded
          ? 'border-t border-[var(--border-color)] bg-[var(--bg-card)]/95 backdrop-blur-md shadow-md py-1 px-3'
          : 'py-0 px-3 overflow-hidden'
      }`}
      style={adLoaded ? { minHeight: '52px', maxHeight: '105px' } : { minHeight: '1px', maxHeight: '2px', opacity: 0.01 }}
    >
      <div className="w-full max-w-3xl flex flex-col items-center justify-center mx-auto">
        {adLoaded && (
          <div className="w-full flex items-center justify-center text-[9px] tracking-wider uppercase text-[var(--text-secondary)] mb-0.5 max-w-xl">
            <span>{isTr ? '— Reklamlar —' : '— Advertisements —'}</span>
          </div>
        )}

        {/* Ad Container: Only expands visibly once AdSense fills an ad (no empty placeholder box) */}
        <div className="w-full max-w-xl flex items-center justify-center relative mx-auto overflow-hidden">
          <ins
            ref={insRef}
            className="adsbygoogle"
            style={{
              display: 'block',
              width: '100%',
              minHeight: adLoaded ? '45px' : '1px',
              maxHeight: '90px',
              textAlign: 'center',
            }}
            data-ad-client={ADSENSE_CONFIG.client}
            data-ad-slot={ADSENSE_CONFIG.bottomBannerSlot}
            data-ad-format="horizontal"
            data-full-width-responsive="true"
          />
        </div>
      </div>
    </aside>
  );
};

