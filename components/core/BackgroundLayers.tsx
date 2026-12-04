import React from "react";

export function BackgroundLayers() {
  const topWord = "LOUD · 080 · ";
  const bottomWord = "SILENCE · BENGALURU · ";

  return (
    <div className="bg-layers" aria-hidden="true">
      <div className="bg-layers__base" />
      <div className="bg-layers__marquees">
        <div className="bg-marquee-track bg-marquee-track--left">
          <span className="bg-marquee-word">{topWord}{topWord}</span>
          <span className="bg-marquee-word">{topWord}{topWord}</span>
        </div>
        <div className="bg-marquee-track bg-marquee-track--right">
          <span className="bg-marquee-word">{bottomWord}{bottomWord}</span>
          <span className="bg-marquee-word">{bottomWord}{bottomWord}</span>
        </div>
      </div>
    </div>
  );
}
