import JusAmazinVisualStory from '../../components/JusAmazinVisualStory';
import React, { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import StoryboardShell from '../../components/storyboard/StoryboardShell';
import BrutalistComparisonSlider from '../../components/storyboard/BrutalistComparisonSlider';
import AlignmentLoupe from '../../components/storyboard/AlignmentLoupe';
import { STORYBOARDS } from '../../lib/portfolioData';

const SUB_BRANDS = [
  {
    id: 'lilstars',
    name: "Lil'Stars Kids Nutrition",
    accent: '#FF6B6B',
    delta: 'Hand-drawn animal caricatures + playful display fonts, anchored by parent Jus’Amazin 100% clean ingredient standards.',
    packagingTypes: 'Millet Pancake Mix Cartons & 200g Nut Butter Jars',
    link: '/jusamazin/lilstars'
  },
  {
    id: 'mom2b',
    name: 'Mom2B Maternal Wellness',
    accent: '#9B51E0',
    delta: 'Deep jewel tones, elegant maternal serif typography, and clinical folic acid/iron nutrient callout grids.',
    packagingTypes: 'Folic Seed Butter Jars & Nutritional Sachets',
    link: '/jusamazin/mom2b'
  },
  {
    id: 'gourmet',
    name: 'Gourmet Modern Trade (Nature’s Basket / Foodhall)',
    accent: '#D4AF37',
    delta: 'Matte gold foil highlights, heavy uncoated textured paper stock, and French botanical ingredient engravings.',
    packagingTypes: 'Premium Glass Jars & Gifting Rigid Hampers',
    link: '/jusamazin/gifting'
  }
];

export default function CorePackagingPage() {
  const sb = STORYBOARDS.coreSystem;
  const [activeSubBrand, setActiveSubBrand] = useState('lilstars');
  const selectedBrand = SUB_BRANDS.find((b) => b.id === activeSubBrand) || SUB_BRANDS[0];

  return (
    <StoryboardShell storyboard={sb} accentColor="#2D6A4F">
      <JusAmazinVisualStory chapter="packaging" />
      {/* ======================================================= */}
      {/* BLOCK 01: PANORAMIC TAXONOMY & RANGE CONTEXT             */}
      {/* ======================================================= */}
      <section className="w-full bg-[#0A0906] text-[#F0EDE6] py-16 px-4 sm:px-8 border-b border-white/10">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 border-2 border-white/15 bg-[#12100C] text-center">
            <div>
              <div className="text-2xl sm:text-3xl font-extrabold text-[#2D6A4F] font-mono">15+</div>
              <div className="text-[10px] font-mono uppercase tracking-wider text-white/60">Product Families</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-extrabold text-[#2D6A4F] font-mono">85+</div>
              <div className="text-[10px] font-mono uppercase tracking-wider text-white/60">Commercial SKUs</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-extrabold text-[#2D6A4F] font-mono">277</div>
              <div className="text-[10px] font-mono uppercase tracking-wider text-white/60">Print Masters</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-extrabold text-[#2D6A4F] font-mono">8</div>
              <div className="text-[10px] font-mono uppercase tracking-wider text-white/60">Structural Formats</div>
            </div>
          </div>

          <div className="border border-white/15 bg-[#12100C] p-6 sm:p-8">
            <h2 className="text-2xl font-bold text-white mb-2" style={{ fontFamily: 'var(--f-display, "Doto", sans-serif)' }}>
              {sb.sections.rangeHero.title}
            </h2>
            <p className="text-sm text-white/80 leading-relaxed font-sans max-w-4xl">
              {sb.sections.rangeHero.body}
            </p>
          </div>
        </div>
      </section>

      {/* ======================================================= */}
      {/* BLOCK 02: BEFORE/AFTER 40/60 JAR ARCHITECTURE            */}
      {/* ======================================================= */}
      <section className="w-full bg-[#F4F0E6] text-[#14120E] py-20 px-4 sm:px-8 border-b-2 border-[#14120E]">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-[#14120E]/20">
            <div>
              <div className="text-[10px] font-mono tracking-widest uppercase text-[#2D6A4F] font-bold mb-2">
                ■ 02 // BEFORE &amp; AFTER JAR SYSTEM (38+ VARIANTS)
              </div>
              <h2
                className="text-3xl sm:text-5xl font-bold tracking-tight text-[#14120E]"
                style={{ fontFamily: 'var(--f-display, "Doto", sans-serif)' }}
              >
                {sb.sections.jarArchitecture.title}
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#14120E]/80 max-w-md font-sans leading-relaxed">
              {sb.sections.jarArchitecture.body}
            </p>
          </div>

          {/* Interactive Comparison Slider */}
          <div className="space-y-4">
            <BrutalistComparisonSlider
              beforeImage={sb.sections.jarArchitecture.beforeImg}
              afterImage={sb.sections.jarArchitecture.afterImg}
              beforeLabel="2023 Inherited Agency Jar Label"
              afterLabel="Unified 40/60 Visual-to-Colour Split (2024–2026)"
              aspectRatio="16/9"
            />
            <div className="flex items-center justify-between text-[11px] font-mono text-[#14120E]/60 pt-2">
              <span>← Drag slider horizontally to compare legacy label against unified grid →</span>
              <span className="text-[#2D6A4F] font-bold">1:1 Shelf Proof</span>
            </div>
          </div>
        </div>
      </section>

      {/* ======================================================= */}
      {/* BLOCK 03: SUB-BRAND ELASTICITY MATRIX                     */}
      {/* ======================================================= */}
      <section className="w-full bg-[#0A0906] text-[#F0EDE6] py-20 px-4 sm:px-8 border-b border-white/10">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-white/10">
            <div>
              <div className="text-[10px] font-mono tracking-widest uppercase text-[#2D6A4F] font-bold mb-2">
                ■ 03 // SUB-BRAND ELASTICITY
              </div>
              <h2
                className="text-3xl sm:text-5xl font-light tracking-tight text-[#F0EDE6]"
                style={{ fontFamily: 'var(--f-display, "Doto", sans-serif)' }}
              >
                One System, Three Distinct Buyer Worlds.
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#F0EDE6]/70 max-w-md font-sans leading-relaxed">
              Demonstrating how the master packaging spine flexes to capture kids, mothers, and gourmet gifting without diluting parent brand equity.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left 4 cols: Selector Buttons */}
            <div className="lg:col-span-4 space-y-3">
              {SUB_BRANDS.map((brand) => (
                <button
                  key={brand.id}
                  type="button"
                  onClick={() => setActiveSubBrand(brand.id)}
                  className={`w-full p-4 text-left border transition-all cursor-pointer flex flex-col justify-between ${
                    brand.id === activeSubBrand
                      ? 'border-[#2D6A4F] bg-[#2D6A4F]/20 text-white shadow-lg'
                      : 'border-white/10 bg-white/[0.02] text-white/60 hover:text-white hover:border-white/30'
                  }`}
                  style={{ borderRadius: 0 }}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-mono font-bold">{brand.name}</span>
                    <span className="w-3 h-3 inline-block" style={{ backgroundColor: brand.accent }} />
                  </div>
                  <div className="text-[10px] font-mono text-white/50">{brand.packagingTypes}</div>
                </button>
              ))}
            </div>

            {/* Right 8 cols: Detail Panel */}
            <div className="lg:col-span-8 border-2 border-white/15 bg-[#12100C] p-6 sm:p-8 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-white/10 text-xs font-mono">
                <span className="text-[#2D6A4F] font-bold uppercase">{selectedBrand.name}</span>
                <span className="text-white/50">SUB-BRAND DELTA</span>
              </div>
              <h3 className="text-xl font-bold text-white">
                How the packaging grid flexes for this audience:
              </h3>
              <p className="text-sm text-white/80 leading-relaxed font-sans">
                {selectedBrand.delta}
              </p>
              <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                <span className="text-xs font-mono text-white/60">
                  Form Factors: {selectedBrand.packagingTypes}
                </span>
                <Link
                  href={selectedBrand.link}
                  className="px-4 py-2 border border-white/20 text-xs font-mono uppercase tracking-wider text-white hover:bg-white/10"
                  style={{ borderRadius: 0 }}
                >
                  Inspect Case Study ↗
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ======================================================= */}
      {/* BLOCK 04: FLOOR-AWARE DESIGN (#master-pouch)             */}
      {/* ======================================================= */}
      <section id="master-pouch" className="w-full bg-[#F4F0E6] text-[#14120E] py-20 px-4 sm:px-8 border-b-2 border-[#14120E]">
        <div className="max-w-7xl mx-auto">
          <AlignmentLoupe
            imageSrc={sb.sections.masterPouch.pouchBackImg}
            frontSrc={sb.sections.masterPouch.pouchImg}
            title={sb.sections.masterPouch.title}
          />
        </div>
      </section>

      {/* ======================================================= */}
      {/* BLOCK 05: GOVERNANCE & RFQ PROOF (#governance)           */}
      {/* ======================================================= */}
      <section id="governance" className="w-full bg-[#0A0906] text-[#F0EDE6] py-20 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-white/10">
            <div>
              <div className="text-[10px] font-mono tracking-widest uppercase text-[#2D6A4F] font-bold mb-2">
                ■ 05 // ARTWORK GOVERNANCE &amp; RFQ PROOF
              </div>
              <h2
                className="text-3xl sm:text-5xl font-light tracking-tight text-[#F0EDE6]"
                style={{ fontFamily: 'var(--f-display, "Doto", sans-serif)' }}
              >
                {sb.sections.governance.title}
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#F0EDE6]/70 max-w-md font-sans leading-relaxed">
              Zero-waste prepress discipline across 10+ printing partners in Bengaluru, Mumbai, and Ahmedabad.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left 7 cols: 10-Point Pre-Release QC Checklist */}
            <div className="lg:col-span-7 border-2 border-white/15 bg-[#12100C] p-6 sm:p-8 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-white/10 text-xs font-mono">
                <span className="text-[#2D6A4F] font-bold uppercase">PREPRESS PROTOCOL</span>
                <span className="text-white/60">10-POINT RELEASE GATE</span>
              </div>
              <div className="space-y-2.5">
                {sb.sections.governance.checklist.map((rule, idx) => (
                  <div key={idx} className="flex items-start gap-3 text-xs text-white/80 font-sans">
                    <span className="text-[#2D6A4F] font-mono font-bold flex-shrink-0">
                      0{idx + 1 < 10 ? '0' + (idx + 1) : idx + 1}.
                    </span>
                    <span>{rule}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right 5 cols: 3 Concrete Proof Cards */}
            <div className="lg:col-span-5 space-y-6">
              {/* RFQ Proof Card */}
              <div className="border-2 border-[#2D6A4F] bg-[#12100C] p-6">
                <div className="text-[10px] font-mono text-[#2D6A4F] font-bold uppercase mb-2">
                  6-VENDOR COMPETITIVE RFQ SAVINGS
                </div>
                <div className="text-2xl font-bold text-white mb-2 font-mono">
                  ₹1.40 → ₹0.75 / label
                </div>
                <p className="text-xs text-white/80 leading-relaxed font-sans">
                  {sb.sections.governance.rfqSaving}
                </p>
                <div className="text-[10px] font-mono text-[#2D6A4F] mt-3 pt-2 border-t border-white/10">
                  46.4% Quoted Savings on 28,000-Unit Batch
                </div>
              </div>

              {/* Master Directory Governance */}
              <div className="border border-white/15 bg-[#12100C] p-6">
                <div className="text-[10px] font-mono text-white/60 font-bold uppercase mb-2">
                  277 PRINT-READY PRODUCTION MASTERS
                </div>
                <p className="text-xs text-white/80 leading-relaxed font-sans">
                  Maintained in a strict, single-version-of-truth master directory with zero external agency retainers. Dual sign-off required for all regulatory and barcode changes.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </StoryboardShell>
  );
}
