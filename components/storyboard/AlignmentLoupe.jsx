import React, { useState, useRef } from 'react';

export default function AlignmentLoupe({
  imageSrc = '/images/jusamazin/superfoods/pouch_back.jpg',
  frontSrc = '/images/jusamazin/superfoods/pouch_front_500g.jpg',
  title = 'De-Clinicalizing Superfoods — And 5x-ing Factory Throughput',
  className = ''
}) {
  const [zoomPos, setZoomPos] = useState({ x: 50, y: 50 });
  const [isHovering, setIsHovering] = useState(false);
  const containerRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
    setZoomPos({ x, y });
  };

  return (
    <div className={`w-full border-2 border-[#14120E] bg-white p-6 sm:p-10 ${className}`}>
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 pb-6 border-b border-[#14120E]/20">
        <div>
          <div className="text-[10px] font-mono tracking-widest uppercase text-[#2D6A4F] font-bold mb-1">
            ■ FLOOR-AWARE ENGINEERING // THE 0.5MM ALIGNMENT TICK SYSTEM
          </div>
          <h3 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#14120E]" style={{ fontFamily: 'var(--f-display, "Doto", sans-serif)' }}>
            {title}
          </h3>
        </div>
        <div className="bg-[#2D6A4F]/10 border border-[#2D6A4F] px-4 py-2 text-right">
          <div className="text-[10px] font-mono uppercase tracking-wider text-[#2D6A4F] font-bold">
            THROUGHPUT IMPACT
          </div>
          <div className="text-xl font-bold text-[#14120E] font-mono">
            ~100 → 400–500 pouches/hr
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Narrative & Technical Trade-offs */}
        <div className="lg:col-span-5 space-y-5">
          <div className="border-l-2 border-[#2D6A4F] pl-4">
            <h4 className="text-sm font-bold uppercase tracking-wide text-[#14120E]">
              The ₹5L–10L Cylinder Capex Bottleneck
            </h4>
            <p className="text-xs sm:text-sm text-[#14120E]/80 mt-1.5 leading-relaxed font-sans">
              Dedicated rotogravure cylinders for niche superfood powders (Flaxseed, Organic Oats, Seeds) required ₹5L–10L in upfront tooling capex per SKU. With fluctuating inventory velocities, committing to dedicated cylinders was financially unviable.
            </p>
          </div>

          <div className="border-l-2 border-[#2D6A4F] pl-4">
            <h4 className="text-sm font-bold uppercase tracking-wide text-[#14120E]">
              The Universal Master Pouch ("Public Park")
            </h4>
            <p className="text-xs sm:text-sm text-[#14120E]/80 mt-1.5 leading-relaxed font-sans">
              We engineered a single master pouch format printed in massive combined volume. The front features an idyllic botanical public park scene; the back features 100% solid black regulatory typography designed for standardized label application.
            </p>
          </div>

          <div className="border-l-2 border-[#D4600A] pl-4 bg-[#D4600A]/5 p-3">
            <h4 className="text-sm font-bold uppercase tracking-wide text-[#D4600A]">
              0.5 mm Corner Alignment Tick Marks
            </h4>
            <p className="text-xs sm:text-sm text-[#14120E]/90 mt-1 leading-relaxed font-sans">
              Workers manually eyeballed sticker placement, achieving barely ~100 pouches/hr with tilted labels. Pre-printed 0.5 mm corner alignment tick marks gave workers immediate tactile guidelines, lifting speed to <strong>400–500 pouches/hour</strong> across <strong>200,000+ cumulative pouches</strong>.
            </p>
          </div>

          <div className="text-[11px] font-mono text-[#14120E]/60 flex items-center gap-2 pt-2">
            <span className="w-2 h-2 bg-[#2D6A4F] inline-block" />
            <span>Hover or drag over pouch to inspect alignment guides</span>
          </div>
        </div>

        {/* Right: Interactive Inspection Loupe */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Front Showcase */}
          <div className="border border-[#14120E]/20 bg-[#F4F0E6] p-4 flex flex-col">
            <div className="text-[10px] font-mono tracking-wider uppercase text-[#2D6A4F] font-bold mb-2">
              FRONT: BOTANICAL PARK SCENIC
            </div>
            <div className="relative aspect-[3/4] bg-white overflow-hidden border border-[#14120E]/10">
              <img
                src={frontSrc}
                alt="Universal Master Pouch front"
                className="w-full h-full object-contain"
                loading="lazy"
              />
            </div>
            <div className="text-[10px] font-mono text-[#14120E]/70 mt-2">
              Common gravure run across 500g &amp; 1KG formats
            </div>
          </div>

          {/* Back with Loupe Zoom */}
          <div className="border border-[#14120E]/20 bg-[#F4F0E6] p-4 flex flex-col">
            <div className="text-[10px] font-mono tracking-wider uppercase text-[#D4600A] font-bold mb-2 flex items-center justify-between">
              <span>BACK: ALIGNMENT GUIDES</span>
              <span className="text-[9px] px-1.5 py-0.5 bg-[#D4600A] text-white">INTERACTIVE LOUPE</span>
            </div>

            <div
              ref={containerRef}
              onMouseMove={handleMouseMove}
              onMouseEnter={() => setIsHovering(true)}
              onMouseLeave={() => setIsHovering(false)}
              className="relative aspect-[3/4] bg-white overflow-hidden border border-[#14120E]/10 cursor-crosshair select-none"
            >
              <img
                src={imageSrc}
                alt="Universal Master Pouch back with alignment tick marks"
                className="w-full h-full object-contain"
                loading="lazy"
              />

              {/* Magnified Loupe Glass */}
              {isHovering && (
                <div
                  className="absolute pointer-events-none border-2 border-[#D4600A] shadow-2xl overflow-hidden bg-white"
                  style={{
                    width: '160px',
                    height: '160px',
                    left: `clamp(0px, calc(${zoomPos.x}% - 80px), calc(100% - 160px))`,
                    top: `clamp(0px, calc(${zoomPos.y}% - 80px), calc(100% - 160px))`,
                    backgroundImage: `url(${imageSrc})`,
                    backgroundPosition: `${zoomPos.x}% ${zoomPos.y}%`,
                    backgroundSize: '350% 350%',
                    backgroundRepeat: 'no-repeat',
                    borderRadius: 0
                  }}
                >
                  <div className="absolute top-1 left-1 bg-[#14120E] text-[#F4F0E6] text-[8px] font-mono px-1 py-0.5">
                    3.5× MAGNIFIED
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="w-4 h-4 border border-[#D4600A]/60" />
                  </div>
                </div>
              )}
            </div>

            <div className="text-[10px] font-mono text-[#14120E]/70 mt-2">
              100% K solid black typography + pre-printed corner ticks
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
