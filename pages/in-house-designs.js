import React, { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import StoryboardShell from '../components/storyboard/StoryboardShell';
import { STORYBOARDS, PROFILE } from '../lib/portfolioData';

export default function InHouseDesignsPage() {
  const sb = STORYBOARDS.rangeStudio;

  return (
    <StoryboardShell storyboard={sb} accentColor="#D4600A">
      {/* ======================================================= */}
      {/* BLOCK 01: MULTI-WORLD HERO & SCHEDULE PIN               */}
      {/* ======================================================= */}
      <section className="w-full bg-[#0A0906] text-[#F0EDE6] py-16 px-4 sm:px-8 border-b border-white/10">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-4 border-2 border-[#D4600A] bg-[#12100C]">
            <div className="flex items-center gap-3">
              <span className="w-2.5 h-2.5 bg-[#D4600A] inline-block animate-pulse" />
              <span className="text-xs font-mono font-bold text-white uppercase tracking-wider">
                INDEPENDENT PRACTICE &amp; CO-FOUNDER RECORD
              </span>
            </div>
            <span className="text-[11px] font-mono text-[#D4600A] font-extrabold uppercase">
              SUNDAYS, HOLIDAYS &amp; POST-6 PM EVENINGS ONLY
            </span>
          </div>

          <div className="border border-white/15 bg-[#12100C] p-6 sm:p-8">
            <h2
              className="text-2xl sm:text-4xl font-light text-white mb-3"
              style={{ fontFamily: 'var(--f-display, "Doto", sans-serif)' }}
            >
              Demonstrating Visual Agility Beyond Clean FMCG Nutrition.
            </h2>
            <p className="text-sm text-white/80 max-w-3xl leading-relaxed font-sans">
              To counter any single-brand FMCG bias, SIVNCO Studio conceptualized contrasting luxury confectionery, Ayurvedic heritage packaging, and full-stack digital products—proving taste, systems thinking, and technical craft across diverse categories.
            </p>
          </div>
        </div>
      </section>

      {/* ======================================================= */}
      {/* BLOCK 02: TONAL SPLIT SPREAD (DUAL SPLIT 50/50)          */}
      {/* ======================================================= */}
      <section className="w-full grid grid-cols-1 lg:grid-cols-2 border-b-2 border-white/20">
        {/* Left 50%: OG Mithai (Obsidian #0A0906) */}
        <div className="bg-[#0A0906] text-[#F0EDE6] p-8 sm:p-12 lg:p-16 border-b lg:border-b-0 lg:border-r border-white/15 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-white/10 text-[10px] font-mono mb-6">
              <span className="text-[#D4600A] font-bold uppercase">DIRECTION A // CONCEPT</span>
              <span className="text-white/60">LUXURY CONFECTIONERY</span>
            </div>

            <h3
              className="text-3xl sm:text-4xl font-bold text-white mb-4"
              style={{ fontFamily: 'var(--f-display, "Doto", sans-serif)' }}
            >
              OG Mithai: The Royal Obsidian Sweetbox.
            </h3>

            <p className="text-sm text-white/80 font-sans leading-relaxed mb-6">
              Explores opulent jewel-box rigid drawer structures, deep velvet obsidian finishes, and blind debossed gold foil typography for ultra-luxury Indian mithai gifting.
            </p>

            <div className="relative aspect-[4/3] bg-black overflow-hidden border border-white/15 mb-6">
              <img
                src="/images/og_mithai/ogmitai_camera_front.jpg"
                alt="OG Mithai luxury packaging"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          </div>

          <div className="text-[10px] font-mono text-[#D4600A] font-bold pt-4 border-t border-white/10">
            Gold Hot-Stamping · Rigid Drawer Structure · Concept Architecture
          </div>
        </div>

        {/* Right 50%: Vedic Treats (Warm Paper #F4F0E6) */}
        <div className="bg-[#F4F0E6] text-[#14120E] p-8 sm:p-12 lg:p-16 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-[#14120E]/20 text-[10px] font-mono mb-6">
              <span className="text-[#D4600A] font-bold uppercase">DIRECTION B // CONCEPT</span>
              <span className="text-[#14120E]/60">AYURVEDIC HERITAGE</span>
            </div>

            <h3
              className="text-3xl sm:text-4xl font-bold text-[#14120E] mb-4"
              style={{ fontFamily: 'var(--f-display, "Doto", sans-serif)' }}
            >
              Vedic Treats: Botanical Dieline Systems.
            </h3>

            <p className="text-sm text-[#14120E]/80 font-sans leading-relaxed mb-6">
              Ancient botanical engravings, woodcut typographic treatments, and calibrated cylinder separation dielines designed for sustainable unbleached kraft substrates.
            </p>

            <div className="relative aspect-[4/3] bg-black overflow-hidden border border-[#14120E]/20 mb-6">
              <img
                src="/images/vedic_treats/vedic_treats_dieline.jpg"
                alt="Vedic Treats dieline separation"
                className="w-full h-full object-contain p-2"
                loading="lazy"
              />
            </div>
          </div>

          <div className="text-[10px] font-mono text-[#14120E]/80 font-bold pt-4 border-t border-[#14120E]/15">
            Separation Dieline · Herbal Woodcut · Sustainable Kraft
          </div>
        </div>
      </section>

      {/* ======================================================= */}
      {/* BLOCK 03: IDENTITY-TO-CODE (SVARNART & SIVNCO)           */}
      {/* ======================================================= */}
      <section className="w-full bg-[#0A0906] text-[#F0EDE6] py-20 px-4 sm:px-8 border-b border-white/10">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-white/10">
            <div>
              <div className="text-[10px] font-mono tracking-widest uppercase text-[#D4600A] font-bold mb-2">
                ■ 03 // FULL-STACK DIGITAL SYSTEMS &amp; PRODUCTS
              </div>
              <h2
                className="text-3xl sm:text-5xl font-light tracking-tight text-[#F0EDE6]"
                style={{ fontFamily: 'var(--f-display, "Doto", sans-serif)' }}
              >
                Brand Identities That Live as Working Code.
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#F0EDE6]/70 max-w-md font-sans leading-relaxed">
              Design systems shouldn't end in static Figma frames. SIVNCO builds working WebGL 3D pack studios and progressive web applications for real users.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* SVARNART Academy PWA */}
            <div className="border-2 border-white/15 bg-[#12100C] p-6 sm:p-8 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-white/10 text-xs font-mono">
                <span className="text-[#D4600A] font-bold uppercase">SVARNART ACADEMY</span>
                <span className="text-white/50">CO-FOUNDER &amp; PRODUCT LEAD</span>
              </div>
              <h3 className="text-xl font-bold text-white">
                Live React 19 + Firebase PWA
              </h3>
              <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-sans">
                Engineered the entire digital operating system: native Web Audio color-theory synthesizers (&lt;4KB), WebRTC virtual classrooms via Jitsi bridge, and automated student portfolio dossiers supporting 120+ student showcases.
              </p>
              <div className="text-[10px] font-mono text-[#D4600A] pt-2 border-t border-white/10">
                Schedule Boundary: Sundays &amp; Post-6 PM Evenings
              </div>
            </div>

            {/* sivnco.in WebGL Engine */}
            <div className="border-2 border-white/15 bg-[#12100C] p-6 sm:p-8 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-white/10 text-xs font-mono">
                <span className="text-[#D4600A] font-bold uppercase">SIVNCO.IN PLATFORM</span>
                <span className="text-white/50">IN-HOUSE CRAFT</span>
              </div>
              <h3 className="text-xl font-bold text-white">
                Procedural Three.js &amp; GLB Studios
              </h3>
              <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-sans">
                Hand-built Next.js platform featuring procedural spatial 3D packaging visualizers, Lenis inertia scrolling, and zero-dependency brutalist UI architecture.
              </p>
              <div className="text-[10px] font-mono text-[#D4600A] pt-2 border-t border-white/10">
                Design Tokens · Zero External Agency Dependency
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ======================================================= */}
      {/* BLOCK 04: CLASSICAL FINE-ART PEDIGREE (WARM PAPER)       */}
      {/* ======================================================= */}
      <section className="w-full bg-[#F4F0E6] text-[#14120E] py-20 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-[#14120E]/20">
            <div>
              <div className="text-[10px] font-mono tracking-widest uppercase text-[#D4600A] font-bold mb-2">
                ■ 04 // CLASSICAL FINE-ART PEDIGREE
              </div>
              <h2
                className="text-3xl sm:text-5xl font-bold tracking-tight text-[#14120E]"
                style={{ fontFamily: 'var(--f-display, "Doto", sans-serif)' }}
              >
                Commercial Speed, Grounded in Classical Observation.
              </h2>
            </div>
            <div className="text-xs font-mono text-[#14120E]/70 max-w-md">
              <div className="text-[#D4600A] font-bold mb-1">
                B.V.A. APPLIED ART GOLD MEDALIST
              </div>
              <div>CAVA, University of Mysore (2019–2023) · University First Rank</div>
            </div>
          </div>

          <p className="text-base text-[#14120E]/85 max-w-3xl leading-relaxed font-sans">
            {sb.sections.fineArt.body}
          </p>

          {/* 4-Plate Curated Museum Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {sb.sections.fineArt.plates.map((plate, idx) => (
              <div
                key={plate.src}
                className="border-2 border-[#14120E] bg-white p-3 flex flex-col justify-between group hover:border-[#D4600A] transition-all"
              >
                <div className="relative aspect-[3/4] bg-black overflow-hidden border border-[#14120E]/10 mb-3">
                  <img
                    src={plate.src}
                    alt={plate.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute top-2 left-2 bg-[#14120E] text-[#F4F0E6] text-[8px] font-mono px-1.5 py-0.5">
                    PLATE 0{idx + 1}
                  </div>
                </div>
                <div className="text-xs font-bold text-[#14120E] leading-snug">
                  {plate.title}
                </div>
                <div className="text-[10px] font-mono text-[#14120E]/50 mt-1">
                  Original Oil on Canvas
                </div>
              </div>
            ))}
          </div>

          <div className="text-center pt-6 border-t border-[#14120E]/15">
            <Link
              href="/artist-educator"
              className="inline-flex items-center gap-2 px-6 py-3 border-2 border-[#14120E] text-[#14120E] font-mono text-xs font-bold uppercase tracking-wider hover:bg-[#14120E] hover:text-[#F4F0E6] transition-all"
              style={{ borderRadius: 0 }}
            >
              Explore Complete 18-Plate Fine Art Archive ↗
            </Link>
          </div>
        </div>
      </section>
    </StoryboardShell>
  );
}
