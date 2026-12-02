import React from 'react';
import { STORYBOARDS } from '../../lib/portfolioData';

export default function AlmondMilkStoryboard() {
  const sb = STORYBOARDS.almondDrink;

  return (
    <div className="w-full space-y-16">
      {/* ======================================================= */}
      {/* BLOCK 01: PLAYABLE HERO THEATER (DEEP OBSIDIAN)          */}
      {/* ======================================================= */}
      <div className="border-2 border-white/20 bg-[#12100C] p-6 sm:p-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-white/10 mb-8">
          <div>
            <div className="text-[10px] font-mono tracking-widest uppercase text-[#5A189A] font-bold mb-2">
              ■ 01 // PLAYABLE CINEMA PLAYER · QUICK-COMMERCE VIDEO
            </div>
            <h2
              className="text-3xl sm:text-5xl font-light tracking-tight text-white"
              style={{ fontFamily: 'var(--f-display, "Doto", sans-serif)' }}
            >
              {sb.title}
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-white/70 max-w-md font-sans leading-relaxed">
            {sb.subhead}
          </p>
        </div>

        {/* Ownership Strip */}
        <div className="p-3 bg-white/[0.03] border border-white/15 text-xs font-mono text-white/80 flex flex-wrap items-center gap-x-3 gap-y-1 mb-8">
          <span className="text-[#5A189A] font-bold">OWNERSHIP:</span>
          <span>Concept</span>
          <span className="text-white/30">·</span>
          <span>Script</span>
          <span className="text-white/30">·</span>
          <span>Storyboard</span>
          <span className="text-white/30">·</span>
          <span>Blender 3D</span>
          <span className="text-white/30">·</span>
          <span>Kinetic Motion &amp; Editing</span>
          <span className="text-white/30">·</span>
          <span>Sachet &amp; Carton Prepress</span>
        </div>

        {/* 16:9 Playable Cinema Player */}
        <div className="relative aspect-[16/9] bg-black border-2 border-[#5A189A]/50 overflow-hidden shadow-2xl">
          <video
            src={sb.heroVideo}
            poster={sb.heroPoster}
            controls
            playsInline
            preload="metadata"
            className="w-full h-full object-cover"
          />
          <div className="absolute top-3 left-3 px-2.5 py-1 bg-black/85 text-[10px] font-mono text-[#5A189A] font-bold border border-[#5A189A]/40">
            PLAYABLE VIDEO REEL
          </div>
        </div>
      </div>

      {/* ======================================================= */}
      {/* BLOCK 02: CHROMATIC PIVOT (WARM ARCHIVAL PAPER #F4F0E6)  */}
      {/* ======================================================= */}
      <div className="border-2 border-[#14120E] bg-[#F4F0E6] text-[#14120E] p-6 sm:p-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-[#14120E]/20 mb-8">
          <div>
            <div className="text-[10px] font-mono tracking-widest uppercase text-[#5A189A] font-bold mb-1">
              ■ 02 // QUICK-COMMERCE CHROMATIC DIFFERENTIATION
            </div>
            <h3
              className="text-2xl sm:text-4xl font-bold tracking-tight text-[#14120E]"
              style={{ fontFamily: 'var(--f-display, "Doto", sans-serif)' }}
            >
              The Royal Purple Pivot (#5A189A).
            </h3>
          </div>
          <p className="text-xs sm:text-sm text-[#14120E]/80 max-w-md font-sans leading-relaxed">
            {sb.sections.chromaticPivot.body}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Narrative */}
          <div className="lg:col-span-7 space-y-4">
            <h4 className="text-base font-bold text-[#14120E]">
              Solving the 120px Dark-Store Thumbnail Legibility Trap
            </h4>
            <p className="text-xs sm:text-sm text-[#14120E]/80 leading-relaxed font-sans">
              On apps like Blinkit, Zepto, and Swiggy Instamart, consumer decision-making occurs in under 2 seconds on a screen tile no larger than 120 pixels. Muted beige and organic green packs vanish against white background cards. Royal Purple created a stark visual beacon that stopped the scroll and anchored customer recall.
            </p>
            <div className="border-l-2 border-[#5A189A] pl-3 py-1 bg-white/70">
              <span className="text-[10px] font-mono text-[#5A189A] font-bold uppercase">Color Psychology</span>
              <p className="text-xs text-[#14120E]/85 mt-0.5">
                Signaling royal indulgence, whole-almond richness, and zero compromise on clean nutrition.
              </p>
            </div>
          </div>

          {/* 120px Mobile Dark-Store Tile Simulation */}
          <div className="lg:col-span-5 border-2 border-[#14120E] bg-white p-6">
            <div className="text-[10px] font-mono text-[#14120E]/60 uppercase mb-3 flex items-center justify-between">
              <span>QUICK-COMMERCE 120PX SIMULATION</span>
              <span className="text-[#5A189A] font-bold">BLINKIT / ZEPTO</span>
            </div>

            <div className="grid grid-cols-3 gap-3">
              {/* Competitor A */}
              <div className="border border-[#14120E]/20 bg-[#F9F7F2] p-2 text-center flex flex-col justify-between aspect-square">
                <div className="w-full h-12 bg-stone-200 border border-stone-300 mx-auto flex items-center justify-center text-[8px] font-mono text-stone-500">
                  Beige Pack
                </div>
                <span className="text-[8px] font-mono text-stone-500 line-clamp-1">Brand X Almond</span>
              </div>

              {/* SIVNCO Royal Purple Hero Tile */}
              <div className="border-2 border-[#5A189A] bg-[#5A189A]/10 p-2 text-center flex flex-col justify-between aspect-square shadow-md">
                <div className="w-full h-12 bg-[#5A189A] border border-[#5A189A] mx-auto flex items-center justify-center text-[8px] font-mono text-white font-bold">
                  30SAD PURPLE
                </div>
                <span className="text-[8px] font-mono text-[#5A189A] font-extrabold line-clamp-1">Jus’Amazin 30SAD</span>
              </div>

              {/* Competitor B */}
              <div className="border border-[#14120E]/20 bg-[#F9F7F2] p-2 text-center flex flex-col justify-between aspect-square">
                <div className="w-full h-12 bg-emerald-100 border border-emerald-200 mx-auto flex items-center justify-center text-[8px] font-mono text-emerald-700">
                  Green Pack
                </div>
                <span className="text-[8px] font-mono text-stone-500 line-clamp-1">Brand Y Milk</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ======================================================= */}
      {/* BLOCK 03: DUAL-FORMAT STORYBOARD (DEEP OBSIDIAN)         */}
      {/* ======================================================= */}
      <div className="border-2 border-white/20 bg-[#12100C] p-6 sm:p-10 space-y-8">
        <div>
          <div className="text-[10px] font-mono tracking-widest uppercase text-[#5A189A] font-bold mb-1">
            ■ 03 // DUAL-FORMAT CREATIVE BREAKDOWN
          </div>
          <h3
            className="text-2xl sm:text-4xl font-light tracking-tight text-white"
            style={{ fontFamily: 'var(--f-display, "Doto", sans-serif)' }}
          >
            {sb.sections.films.title}
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Track A */}
          <div className="border border-white/15 bg-white/[0.02] p-6 space-y-4">
            <div className="text-[10px] font-mono text-[#5A189A] font-bold uppercase pb-2 border-b border-white/10">
              TRACK A: 1:1 QUICK-COMMERCE COMPARISON
            </div>
            <h4 className="text-lg font-bold text-white">
              {sb.sections.films.trackA.title}
            </h4>
            <p className="text-xs text-white/75 leading-relaxed font-sans">
              {sb.sections.films.trackA.desc}
            </p>
            <div className="text-[10px] font-mono text-white/50 pt-2 border-t border-white/10">
              Format: 1080 × 1080 Square · Sound-On Kitchen Audio · Macro Dissolve
            </div>
          </div>

          {/* Track B */}
          <div className="border border-white/15 bg-white/[0.02] p-6 space-y-4">
            <div className="text-[10px] font-mono text-[#5A189A] font-bold uppercase pb-2 border-b border-white/10">
              TRACK B: 9:16 KINETIC TYPEWRITER FILM
            </div>
            <h4 className="text-lg font-bold text-white">
              {sb.sections.films.trackB.title}
            </h4>
            <p className="text-xs text-white/75 leading-relaxed font-sans">
              {sb.sections.films.trackB.desc}
            </p>
            <div className="text-[10px] font-mono text-white/50 pt-2 border-t border-white/10">
              Format: 1080 × 1920 Vertical · Sound-Off Typewriter Audio · Editorial Monospace
            </div>
          </div>
        </div>
      </div>

      {/* ======================================================= */}
      {/* BLOCK 04: 3D & PRESS REALITY (WARM ARCHIVAL PAPER)       */}
      {/* ======================================================= */}
      <div className="border-2 border-[#14120E] bg-[#F4F0E6] text-[#14120E] p-6 sm:p-10 space-y-6">
        <div>
          <div className="text-[10px] font-mono tracking-widest uppercase text-[#5A189A] font-bold mb-1">
            ■ 04 // 3D MODELING &amp; PRESSPROOFING REALITY
          </div>
          <h3
            className="text-2xl sm:text-4xl font-bold tracking-tight text-[#14120E]"
            style={{ fontFamily: 'var(--f-display, "Doto", sans-serif)' }}
          >
            {sb.sections.prepress3D.title}
          </h3>
        </div>

        <p className="text-sm text-[#14120E]/80 max-w-3xl leading-relaxed font-sans">
          {sb.sections.prepress3D.body}
        </p>

        {/* Callout Box: Matt-to-Glossy Carton Pivot */}
        <div className="border-2 border-[#5A189A] bg-white p-6 space-y-2">
          <div className="text-[10px] font-mono uppercase tracking-wider text-[#5A189A] font-bold">
            CRITICAL TECHNICAL DECISION // NOV 2025 SUBSTRATE PIVOT
          </div>
          <h4 className="text-base font-bold text-[#14120E]">
            Matt-to-Glossy Gray-Back Carton Board Calibration
          </h4>
          <p className="text-xs text-[#14120E]/85 leading-relaxed font-sans">
            Initial press proofs on uncoated matte board absorbed purple pigments, muting chromatic contrast under ambient retail light. Calibrated ink curves for glossy coated gray-back board across 74–140 MB master box dielines, restoring vivid Royal Purple density and ensuring zero cracking along score lines during automated carton packing.
          </p>
        </div>
      </div>

      {/* ======================================================= */}
      {/* BLOCK 05: TRANSPARENT DELIVERY LEDGER (DEEP OBSIDIAN)    */}
      {/* ======================================================= */}
      <div className="border-2 border-white/20 bg-[#12100C] p-6 sm:p-10 space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-4 border-b border-white/10">
          <div>
            <div className="text-[10px] font-mono tracking-widest uppercase text-[#5A189A] font-bold mb-1">
              ■ 05 // TRANSPARENT LIFECYCLE LEDGER
            </div>
            <h3 className="text-2xl font-light text-white" style={{ fontFamily: 'var(--f-display, "Doto", sans-serif)' }}>
              Conceived → Delivered → Approved → Published
            </h3>
          </div>
          <span className="text-[11px] font-mono text-[#5A189A] font-bold">EXECUTIVE CLARITY</span>
        </div>

        {/* 4-Stage Horizontal Pill Tracker */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {sb.sections.prepress3D.lifecycle.map((stage, idx) => (
            <div key={stage} className="border border-white/20 bg-white/[0.03] p-4 text-center">
              <span className="text-[10px] font-mono text-[#5A189A] font-bold block mb-1">
                STAGE 0{idx + 1}
              </span>
              <span className="text-xs font-bold text-white font-mono">{stage}</span>
            </div>
          ))}
        </div>

        <p className="text-xs font-mono text-white/50 pt-2 border-t border-white/10">
          * High-trust accountability note: The August 2025 consumer survey was submitted as an exploratory research blueprint and is credited as a submitted framework rather than completed research.
        </p>
      </div>
    </div>
  );
}
