"use client";

import { useEffect } from "react";

export default function AdBanner({
  slot,
  format = "auto",
  responsive = "true",
}) {
  const adsenseClient = process.env.NEXT_PUBLIC_ADSENSE_CLIENT;

  useEffect(() => {
    if (!adsenseClient || !slot) return;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch (err) {
      console.error("AdSense error:", err);
    }
  }, [adsenseClient, slot]);

  if (!adsenseClient || !slot) {
    return null;
  }

  return (
    <aside className="ad-slot-container" aria-label="Advertisement">
      <span className="ad-slot-label">Advertisement</span>
      <ins
        className="adsbygoogle"
        style={{ display: "block" }}
        data-ad-client={adsenseClient}
        data-ad-slot={slot}
        data-ad-format={format}
        data-full-width-responsive={responsive}
      />
    </aside>
  );
}
