"use client";

import { useEffect, useRef } from "react";

interface AdSenseProps {
  adSlot: string;
  adFormat?: "auto" | "fluid" | "rectangle" | "vertical" | "horizontal";
  fullWidthResponsive?: boolean;
  style?: React.CSSProperties;
  className?: string;
}

export default function AdSense({
  adSlot,
  adFormat = "auto",
  fullWidthResponsive = true,
  style,
  className = "",
}: AdSenseProps) {
  const adRef = useRef<HTMLModElement>(null);
  const isAdPushed = useRef(false);

  useEffect(() => {
    // Only push ad once
    if (isAdPushed.current) return;
    
    try {
      // Check if the ad element exists and hasn't been initialized
      if (adRef.current && !adRef.current.getAttribute('data-adsbygoogle-status')) {
        // @ts-ignore
        (window.adsbygoogle = window.adsbygoogle || []).push({});
        isAdPushed.current = true;
      }
    } catch (err) {
      console.error("AdSense error:", err);
    }
  }, []);

  // Show placeholder in development
  const isDevelopment = process.env.NODE_ENV === 'development';

  if (isDevelopment) {
    return (
      <div 
        className={`adsense-container border-2 border-dashed border-blue-500/30 bg-blue-950/20 rounded-lg flex items-center justify-center ${className}`} 
        style={{ minHeight: '250px', ...style }}
      >
        <div className="text-center p-4">
          <p className="text-blue-400 font-bold text-sm mb-2">📢 AdSense Placeholder</p>
          <p className="text-gray-400 text-xs">Slot: {adSlot}</p>
          <p className="text-gray-500 text-xs mt-1">Los anuncios solo aparecen en producción</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`adsense-container ${className}`} style={style}>
      <ins
        ref={adRef}
        className="adsbygoogle"
        style={{ display: "block", ...style }}
        data-ad-client="ca-pub-7169746565899182"
        data-ad-slot={adSlot}
        data-ad-format={adFormat}
        data-full-width-responsive={fullWidthResponsive.toString()}
      />
    </div>
  );
}
