import JusAmazinVisualStory from '../../components/JusAmazinVisualStory';
import React, { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import StoryboardShell from '../../components/storyboard/StoryboardShell';
import RejectionBoard from '../../components/storyboard/RejectionBoard';
import { STORYBOARDS } from '../../lib/portfolioData';

export default function DesiEnergyBarPage() {
  const sb = STORYBOARDS.deb;
  const [activeColor, setActiveColor] = useState('lightning');

  return (
    <StoryboardShell storyboard={sb} accentColor="#0066FF">
      <JusAmazinVisualStory chapter="desi" />
      {/* ======================================================= */}
      {/* BLOCK 02: RETAIL AUDIT (WARM ARCHIVAL PAPER #F4F0E6)     */}
      {/* ======================================================= */}
      <section className="w-full bg-[#F4F0E6] text-[#14120E] py-20 px-4 sm:px-8 border-b-2 border-[#14120E]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left 6 cols: Research Narrative */}
            <div className="lg:col-span-6 space-y-6">
              <div className="text-[10px] font-mono tracking-widest uppercase text-[#0066FF] font-bold">
                ■ 02 // FIELD RESEARCH &amp; SHELF OBSERVATION
              </div>
              <h2
                className="text-3xl sm:text-5xl font-bold tracking-tight text-[#14120E]"
                style={{ fontFamily: 'var(--f-display, "Doto", sans-serif)' }}
              >
                The 25-Store Bengaluru Shelf Observation.
              </h2>
              <p className="text-base sm:text-lg text-[#14120E]/85 font-light leading-relaxed font-sans">
                {sb.sections.retailAudit.body}
              </p>
              <div className="border-l-2 border-[#0066FF] pl-4 py-2 bg-white/60">
                <div className="text-[10px] font-mono text-[#0066FF] font-bold uppercase tracking-wider">
                  Observed Category Pattern
                </div>
                <p className="text-xs sm:text-sm text-[#14120E]/80 mt-1 font-sans">
                  Imported wellness bars blend into brown/beige snack clutter under fluorescent grocery lighting. Kids needed kinetic colour contrast; parents needed authentic whole-ingredient warmth.
                </p>
              </div>
            </div>

            {/* Right 6 cols: Custom SVG Eye-Level Shelf Diagram */}
            <div className="lg:col-span-6 border-2 border-[#14120E] bg-white p-6 sm:p-8">
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#14120E]/15 text-[10px] font-mono text-[#14120E]/60 uppercase">
                <span>EYE-LEVEL SHELF CONTRAST DIAGRAM</span>
                <span className="text-[#0066FF] font-bold">10-METER STOP-RATE</span>
              </div>

              <div className="space-y-4">
                {/* Competitor Shelf (Muted Gym Bars) */}
                <div>
                  <div className="text-[10px] font-mono text-[#14120E]/60 uppercase mb-1">
                    Standard Supermarket Shelf (Muted Clutter)
                  </div>
                  <div className="grid grid-cols-4 gap-2 h-16">
                    <div className="bg-[#594A3C]/40 border border-[#14120E]/20 flex items-center justify-center text-[9px] font-mono text-center p-1 text-[#14120E]/60">
                      Beige Protein Bar
                    </div>
                    <div className="bg-[#4A5568]/40 border border-[#14120E]/20 flex items-center justify-center text-[9px] font-mono text-center p-1 text-[#14120E]/60">
                      Dark Gym Foil
                    </div>
                    <div className="bg-[#78350F]/30 border border-[#14120E]/20 flex items-center justify-center text-[9px] font-mono text-center p-1 text-[#14120E]/60">
                      Brown Granola
                    </div>
                    <div className="bg-[#374151]/40 border border-[#14120E]/20 flex items-center justify-center text-[9px] font-mono text-center p-1 text-[#14120E]/60">
                      Black Keto Bar
                    </div>
                  </div>
                </div>

                {/* SIVNCO Intervention: Lightning Blue Disruption */}
                <div className="pt-2">
                  <div className="text-[10px] font-mono text-[#0066FF] font-bold uppercase mb-1 flex items-center justify-between">
                    <span>Desi Energy Bar Placement (Eye-Level Center)</span>
                    <span>✦ HIGH CHROMATIC CONTRAST</span>
                  </div>
                  <div className="grid grid-cols-4 gap-2 h-20">
                    <div className="bg-[#594A3C]/20 border border-dashed border-[#14120E]/20" />
                    <div className="col-span-2 bg-[#0066FF] text-white border-2 border-[#14120E] flex flex-col items-center justify-center p-2 shadow-lg">
                      <span className="text-xs font-extrabold tracking-wider font-mono">
                        DESI ENERGY BAR
                      </span>
                      <span className="text-[10px] font-mono opacity-90">
                        #0066FF LIGHTNING BLUE
                      </span>
                    </div>
                    <div className="bg-[#4A5568]/20 border border-dashed border-[#14120E]/20" />
                  </div>
                </div>
              </div>

              <div className="mt-4 text-[10px] font-mono text-[#14120E]/60 pt-3 border-t border-[#14120E]/10 flex items-center justify-between">
                <span>Source: 25-store observational retail walk across Indiranagar &amp; Koramangala</span>
                <span className="text-[#0066FF] font-bold">Aug 2024 Study</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ======================================================= */}
      {/* BLOCK 03: KILL-BOARD (WARM ARCHIVAL PAPER #F4F0E6)       */}
      {/* ======================================================= */}
      <section className="w-full bg-[#F4F0E6] text-[#14120E] py-20 px-4 sm:px-8 border-b-2 border-[#14120E]">
        <div className="max-w-7xl mx-auto">
          <RejectionBoard
            title={sb.sections.rejectionBoard.title}
            rejections={sb.sections.rejectionBoard.rejections}
            proofImage="/images/jusamazin/desi_bar/desktop-05-rejections-white.png"
          />
        </div>
      </section>

      {/* ======================================================= */}
      {/* BLOCK 04: VISUAL CRAFT & ILLUSTRATION (DEEP OBSIDIAN)     */}
      {/* ======================================================= */}
      <section className="w-full bg-[#0A0906] text-[#F0EDE6] py-20 px-4 sm:px-8 border-b border-white/10">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-white/10">
            <div>
              <div className="text-[10px] font-mono tracking-widest uppercase text-[#0066FF] font-bold mb-2">
                ■ 04 // VISUAL CRAFT &amp; STREET-PLAY ILLUSTRATION
              </div>
              <h2
                className="text-3xl sm:text-5xl font-light tracking-tight text-[#F0EDE6]"
                style={{ fontFamily: 'var(--f-display, "Doto", sans-serif)' }}
              >
                {sb.sections.craft.title}
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#F0EDE6]/70 max-w-md font-sans leading-relaxed">
              {sb.sections.craft.body}
            </p>
          </div>

          {/* 3-Column Bento Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Bento Card 1: Hand-Drawn Characters & Vectors */}
            <div className="lg:col-span-5 border-2 border-white/15 bg-[#12100C] p-6 flex flex-col justify-between">
              <div>
                <div className="text-[10px] font-mono text-[#0066FF] uppercase tracking-wider font-bold mb-3">
                  01. RAW SKETCHBOOK TO VECTOR ASSET
                </div>
                <div className="relative aspect-[4/3] bg-black overflow-hidden border border-white/10 mb-4">
                  <img
                    src="/images/jusamazin/desi_bar/runway_vector.jpg"
                    alt="Hand-drawn vector characters for Desi Energy Bar"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <h3 className="text-lg font-bold text-white mb-1">
                  Chintu Cricket, Lagori &amp; Atlas Roadster
                </h3>
                <p className="text-xs text-white/70 leading-relaxed font-sans">
                  Every character posture was hand-drawn in ink to capture authentic street energy before being traced into ultra-precise mathematical Bézier vectors for multi-cylinder gravure printing.
                </p>
              </div>
              <div className="text-[10px] font-mono text-white/50 pt-3 border-t border-white/10 mt-4">
                Drawn directly by H. P. Shivaraj · CAVA Classical Pedigree
              </div>
            </div>

            {/* Bento Card 2: Interactive Pantone Chromatic Grid */}
            <div className="lg:col-span-4 border-2 border-white/15 bg-[#12100C] p-6 flex flex-col justify-between">
              <div>
                <div className="text-[10px] font-mono text-[#0066FF] uppercase tracking-wider font-bold mb-3">
                  02. CHROMATIC CALIBRATION
                </div>

                <div className="space-y-4 mb-4">
                  <div
                    className={`p-4 border transition-all cursor-pointer ${
                      activeColor === 'lightning'
                        ? 'border-[#0066FF] bg-[#0066FF]/20 text-white'
                        : 'border-white/10 bg-white/[0.02] text-white/60'
                    }`}
                    onClick={() => setActiveColor('lightning')}
                    style={{ borderRadius: 0 }}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-mono font-bold">#0066FF (HEX RGB)</span>
                      <span className="w-4 h-4 bg-[#0066FF] inline-block border border-white/30" />
                    </div>
                    <div className="text-[11px] font-sans">
                      Primary digital key visual &amp; quick-commerce thumbnail beacon.
                    </div>
                  </div>

                  <div
                    className={`p-4 border transition-all cursor-pointer ${
                      activeColor === 'pantone'
                        ? 'border-[#0066FF] bg-[#0066FF]/20 text-white'
                        : 'border-white/10 bg-white/[0.02] text-white/60'
                    }`}
                    onClick={() => setActiveColor('pantone')}
                    style={{ borderRadius: 0 }}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-mono font-bold">PANTONE 3125 C (SPOT)</span>
                      <span className="w-4 h-4 bg-[#00A3E0] inline-block border border-white/30" />
                    </div>
                    <div className="text-[11px] font-sans">
                      Calibrated ink formulation for rotogravure cylinder on Met-PET foil.
                    </div>
                  </div>
                </div>

                <div className="border border-white/10 p-3 bg-white/[0.02]">
                  <div className="text-[10px] font-mono text-[#0066FF] font-bold uppercase mb-1">
                    Barrier Substrate Spec
                  </div>
                  <div className="text-xs text-white/80 font-mono">
                    {sb.sections.craft.pantone}
                  </div>
                </div>
              </div>

              <div className="text-[10px] font-mono text-white/50 pt-3 border-t border-white/10 mt-4">
                Checked with X-Rite Densitometer across 8-color cylinder press
              </div>
            </div>

            {/* Bento Card 3: Counter Dispenser Unit */}
            <div className="lg:col-span-3 border-2 border-white/15 bg-[#12100C] p-6 flex flex-col justify-between">
              <div>
                <div className="text-[10px] font-mono text-[#0066FF] uppercase tracking-wider font-bold mb-3">
                  03. RETAIL POS DISPENSER
                </div>
                <div className="relative aspect-square bg-black overflow-hidden border border-white/10 mb-4">
                  <img
                    src="/images/jusamazin/process/proof_print_04.jpg"
                    alt="Physical counter dispenser box proof"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <h3 className="text-base font-bold text-white mb-1">
                  NEVELOS E-Flute Carton
                </h3>
                <p className="text-xs text-white/70 leading-relaxed font-sans">
                  Pre-creased gravity dispenser box engineered for high-visibility checkout counter placement.
                </p>
              </div>

              <div className="text-[10px] font-mono text-[#0066FF] font-bold pt-3 border-t border-white/10 mt-4">
                Dual Wrapper + Box System
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ======================================================= */}
      {/* BLOCK 05: PREPRESS & PRESS CHECKS (WARM ARCHIVAL PAPER)  */}
      {/* ======================================================= */}
      <section className="w-full bg-[#F4F0E6] text-[#14120E] py-20 px-4 sm:px-8 border-b-2 border-[#14120E]">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-[#14120E]/20">
            <div>
              <div className="text-[10px] font-mono tracking-widest uppercase text-[#0066FF] font-bold mb-2">
                ■ 05 // PREPRESS &amp; INDUSTRIAL PRESS EXECUTION
              </div>
              <h2
                className="text-3xl sm:text-5xl font-bold tracking-tight text-[#14120E]"
                style={{ fontFamily: 'var(--f-display, "Doto", sans-serif)' }}
              >
                {sb.sections.prepress.title}
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#14120E]/80 max-w-md font-sans leading-relaxed">
              {sb.sections.prepress.body}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Flat KLD Export Display */}
            <div className="lg:col-span-8 border-2 border-[#14120E] bg-white p-6">
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#14120E]/15 text-[10px] font-mono text-[#14120E]/60 uppercase">
                <span>142 × 154 MM FLAT CENTER-SEAL DIELINE</span>
                <span className="text-[#0066FF] font-bold">10-POINT QC VERIFIED</span>
              </div>
              <div className="relative aspect-[16/9] bg-black overflow-hidden border border-[#14120E]/15">
                <img
                  src={sb.sections.prepress.kldFile}
                  alt="Desi Energy Bar master flat dieline"
                  className="w-full h-full object-contain"
                  loading="lazy"
                />
              </div>
              <div className="grid grid-cols-3 gap-3 mt-4 pt-3 border-t border-[#14120E]/10 text-center text-[10px] font-mono">
                <div>
                  <span className="text-[#14120E]/50 block">FIN-SEAL SAFETY</span>
                  <span className="font-bold text-[#14120E]">10 mm Margin</span>
                </div>
                <div>
                  <span className="text-[#14120E]/50 block">GAS-FLUSH HEADSPACE</span>
                  <span className="font-bold text-[#14120E]">Calibrated Volume</span>
                </div>
                <div>
                  <span className="text-[#14120E]/50 block">TOTAL INK COVERAGE</span>
                  <span className="font-bold text-[#14120E]">&lt; 290% TIC</span>
                </div>
              </div>
            </div>

            {/* Press Check Photo Gallery */}
            <div className="lg:col-span-4 border-2 border-[#14120E] bg-white p-6 space-y-4">
              <div className="text-[10px] font-mono text-[#0066FF] font-bold uppercase tracking-wider pb-2 border-b border-[#14120E]/15">
                ON-SITE PRESS PROOFING
              </div>
              <div className="relative aspect-[4/3] bg-black overflow-hidden border border-[#14120E]/10">
                <img
                  src={sb.sections.prepress.proofPhoto}
                  alt="Rotogravure cylinder proofing inspection"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <p className="text-xs text-[#14120E]/80 leading-relaxed font-sans">
                Physical rotogravure press sheets inspected under D50 standard illumination. Verifying eye-mark registration, barcode contrast ratio, and ink adhesion on high-speed form-fill-seal lines.
              </p>
              <div className="text-[10px] font-mono text-[#0066FF] font-bold pt-2 border-t border-[#14120E]/10">
                Zero Pre-Plate Reruns Recorded
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ======================================================= */}
      {/* BLOCK 06: SCALE & ECONOMICS (DEEP OBSIDIAN #0A0906)      */}
      {/* ======================================================= */}
      <section className="w-full bg-[#0A0906] text-[#F0EDE6] py-20 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="text-center max-w-2xl mx-auto">
            <div className="text-[10px] font-mono tracking-widest uppercase text-[#0066FF] font-bold mb-2">
              ■ 06 // AUDIT-SAFE COMMERCIAL IMPACT
            </div>
            <h2
              className="text-3xl sm:text-5xl font-light tracking-tight text-[#F0EDE6]"
              style={{ fontFamily: 'var(--f-display, "Doto", sans-serif)' }}
            >
              {sb.sections.scale.title}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 border-2 border-white/15 bg-[#12100C] p-8 sm:p-12">
            {sb.sections.scale.stats.map((stat) => (
              <div key={stat.label} className="text-center p-4">
                <div
                  className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0066FF] tracking-tight mb-2"
                  style={{ fontFamily: 'var(--f-display, "Doto", sans-serif)' }}
                >
                  {stat.value}
                </div>
                <div className="text-xs font-mono uppercase tracking-wider text-white font-bold mb-2">
                  {stat.label}
                </div>
                <div className="text-xs text-white/60 font-sans leading-relaxed">
                  {stat.sub}
                </div>
              </div>
            ))}
          </div>

          <div className="text-center text-xs font-mono text-white/50 max-w-2xl mx-auto">
            * Commercial outcomes reflect collaborative scaling alongside product formulation, operations, and modern trade distribution. Volume pricing verified through January 2026 rotogravure purchase order.
          </div>
        </div>
      </section>
    </StoryboardShell>
  );
}
