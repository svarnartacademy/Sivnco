import React, { useState, useRef, useEffect } from 'react';

export default function BrutalistComparisonSlider({
  beforeImage = '/images/before/before_jar.jpg',
  afterImage = '/images/jusamazin/jars/glass_front.jpg',
  beforeLabel = 'LEGACY INHERITED AGENCY LABEL',
  afterLabel = '40/60 UNIFIED PACKAGING ARCHITECTURE',
  aspectRatio = '16/9',
  className = ''
}) {
  const [sliderPos, setSliderPos] = useState(50);
  const [isSliding, setIsSliding] = useState(false);
  const containerRef = useRef(null);

  const updatePosition = (clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.min(Math.max((x / rect.width) * 100, 3), 97);
    setSliderPos(percentage);
  };

  const handleTouchMove = (e) => {
    if (!isSliding) return;
    updatePosition(e.touches[0].clientX);
  };

  const handleMouseMove = (e) => {
    if (!isSliding) return;
    updatePosition(e.clientX);
  };

  useEffect(() => {
    if (isSliding) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', () => setIsSliding(false));
      window.addEventListener('touchmove', handleTouchMove);
      window.addEventListener('touchend', () => setIsSliding(false));
    }
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', () => setIsSliding(false));
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', () => setIsSliding(false));
    };
  }, [isSliding]);

  return (
    <div
      className={`relative w-full border-2 border-[#14120E] bg-black select-none cursor-ew-resize overflow-hidden ${className}`}
      style={{ aspectRatio, touchAction: 'none', borderRadius: 0 }}
      ref={containerRef}
      onMouseDown={() => setIsSliding(true)}
      onTouchStart={() => setIsSliding(true)}
    >
      {/* Background Layer: AFTER */}
      <img
        src={afterImage}
        alt={afterLabel}
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
      />
      <div className="absolute top-4 right-4 bg-[#14120E] border border-emerald-400 text-emerald-400 text-[10px] sm:text-xs font-mono px-3 py-1 font-bold z-10">
        AFTER: {afterLabel}
      </div>

      {/* Foreground Layer: BEFORE (Clipped Polygon) */}
      <div
        className="absolute inset-0 overflow-hidden pointer-events-none"
        style={{ clipPath: `polygon(0 0, ${sliderPos}% 0, ${sliderPos}% 100%, 0 100%)` }}
      >
        <img
          src={beforeImage}
          alt={beforeLabel}
          className="absolute inset-0 w-full h-full object-cover filter contrast-90 brightness-90"
        />
        <div className="absolute top-4 left-4 bg-[#14120E] border border-red-500 text-red-400 text-[10px] sm:text-xs font-mono px-3 py-1 font-bold z-10">
          BEFORE: {beforeLabel}
        </div>
      </div>

      {/* Divider Bar & Handle */}
      <div
        className="absolute top-0 bottom-0 w-[3px] bg-[#D4600A] pointer-events-none"
        style={{ left: `${sliderPos}%` }}
      >
        <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 bg-[#D4600A] text-[#0A0906] flex items-center justify-center font-mono text-xs font-extrabold shadow-lg">
          ↔
        </div>
      </div>
    </div>
  );
}
