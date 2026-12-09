import JusAmazinVisualStory from '../../components/JusAmazinVisualStory';
import React from 'react';
import Head from 'next/head';
import Link from 'next/link';
import StoryboardShell from '../../components/storyboard/StoryboardShell';
import { STORYBOARDS } from '../../lib/portfolioData';

const GIFTING_WORLDS = [
  {
    name: 'Purple Contemporary Tray',
    mood: 'Modern Luxury',
    tag: 'Sliding Rigid Drawer Box',
    desc: 'Deep royal purple with recessed cavity inserts and gold hot-stamping for executive gifting.',
    img: '/images/jusamazin/gifting/purple_contemporary_tray.png'
  },
  {
    name: 'Red Ethnic Heritage Tray',
    mood: 'Artisanal Festive',
    tag: 'Crimson & Gold Foil Rigid Hamper',
    desc: 'Intricate Indian mandala geometry paired with modern sans-serif typography for Diwali & wedding hampers.',
    img: '/images/jusamazin/gifting/red_ethnic_tray.png'
  },
  {
    name: 'Yellow Funky E-Flute Box',
    mood: 'Youthful & Dynamic',
    tag: 'Tuck-Top Corrugated Box',
    desc: 'High-strength corrugated construction engineered to ship nut butter trial jars safely via e-commerce.',
    img: '/images/jusamazin/gifting/yellow_funky_box.png'
  },
  {
    name: 'Windowed Pouch Carton',
    mood: 'Retail Discovery',
    tag: 'Die-Cut Product Aperture',
    desc: 'Laser-cut viewing window revealing clean ingredient pouches directly on retail shelves.',
    img: '/images/jusamazin/gifting/windowed_pouch_box.png'
  }
];

export default function GiftingPage() {
  const sb = STORYBOARDS.giftingSnacks;

  return (
    <StoryboardShell storyboard={sb} accentColor="#D4AF37">
      <JusAmazinVisualStory chapter="gifting" />
      {/* ======================================================= */}
      {/* BLOCK 01: CONTRAST HERO (DEEP OBSIDIAN)                  */}
      {/* ======================================================= */}
      <section className="w-full bg-[#0A0906] text-[#F0EDE6] py-16 px-4 sm:px-8 border-b border-white/10">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="border border-white/15 bg-[#12100C] p-6 sm:p-8">
            <div className="text-[10px] font-mono tracking-widest uppercase text-[#D4AF37] font-bold mb-2">
              ■ 01 // TWO EXTREMES OF PACKAGING ARCHITECTURE
            </div>
            <h2 className="text-2xl sm:text-4xl font-light text-white mb-3" style={{ fontFamily: 'var(--f-display, "Doto", sans-serif)' }}>
              Celebratory Luxury Gifting &amp; High-Velocity Mass Snacking.
            </h2>
            <p className="text-sm text-white/80 max-w-3xl leading-relaxed font-sans">
              From gold-foiled rigid trays with modular cavities for Shell and corporate clients to 80,000-unit preformed snack pouches cost-engineered down to ₹2.85 per unit.
            </p>
          </div>
        </div>
      </section>

      {/* ======================================================= */}
      {/* BLOCK 02: FOUR DISTINCT GIFTING WORLDS (2x2 GRID)        */}
      {/* ======================================================= */}
      <section className="w-full bg-[#0A0906] text-[#F0EDE6] py-20 px-4 sm:px-8 border-b border-white/10">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-white/10">
            <div>
              <div className="text-[10px] font-mono tracking-widest uppercase text-[#D4AF37] font-bold mb-2">
                ■ 02 // MODULAR STRUCTURAL ARCHITECTURE
              </div>
              <h2
                className="text-3xl sm:text-5xl font-light tracking-tight text-[#F0EDE6]"
                style={{ fontFamily: 'var(--f-display, "Doto", sans-serif)' }}
              >
                Four Distinct Moods. One Modular Box System.
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#F0EDE6]/70 max-w-md font-sans leading-relaxed">
              Standardized outer die lines accommodate swappable internal cavity inserts for three 125g jars, two 200g jars, or pouch combinations without retooling cutting dies.
            </p>
          </div>

          {/* 2x2 Brutalist Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {GIFTING_WORLDS.map((box, idx) => (
              <div
                key={box.name}
                className="border-2 border-white/15 bg-[#12100C] p-6 flex flex-col justify-between group hover:border-[#D4AF37] transition-all"
              >
                <div>
                  <div className="flex items-center justify-between pb-3 border-b border-white/10 text-[10px] font-mono text-white/60 mb-4">
                    <span className="text-[#D4AF37] font-bold">DIRECTION 0{idx + 1}</span>
                    <span className="text-white/80">{box.mood}</span>
                  </div>

                  <div className="relative aspect-[16/10] bg-black overflow-hidden border border-white/10 mb-4">
                    <img
                      src={box.img}
                      alt={box.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                  </div>

                  <h3 className="text-xl font-bold text-white mb-1">{box.name}</h3>
                  <div className="text-xs font-mono text-[#D4AF37] mb-2">{box.tag}</div>
                  <p className="text-xs text-white/75 leading-relaxed font-sans">{box.desc}</p>
                </div>

                <div className="text-[10px] font-mono text-white/50 pt-3 border-t border-white/10 mt-4">
                  Spot Gold Foil · Custom Cavity Fitment · Rigid E-Flute
                </div>
              </div>
            ))}
          </div>

          {/* Structural Engineering Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 p-4 border border-white/15 bg-white/[0.02] text-xs font-mono text-white/80">
            <div>
              <span className="text-[#D4AF37] font-bold block mb-1">01. HEAVY GSM TOLERANCES</span>
              <span>1200 GSM Kappa board + 150 GSM printed art paper wrapper</span>
            </div>
            <div>
              <span className="text-[#D4AF37] font-bold block mb-1">02. MODULAR CAVITIES</span>
              <span>Die-cut swappable partitions for multiple jar heights</span>
            </div>
            <div>
              <span className="text-[#D4AF37] font-bold block mb-1">03. SPOT GOLD FOIL</span>
              <span>Curated hot-stamping plates with 0.3mm hairline registration</span>
            </div>
            <div>
              <span className="text-[#D4AF37] font-bold block mb-1">04. CORPORATE RUNS</span>
              <span>Shell, Laundrymate 100-box corporate orders, Nature’s Basket</span>
            </div>
          </div>
        </div>
      </section>

      {/* ======================================================= */}
      {/* BLOCK 03: SNACK ECONOMICS EVOLUTION (WARM ARCHIVAL PAPER) */}
      {/* ======================================================= */}
      <section className="w-full bg-[#F4F0E6] text-[#14120E] py-20 px-4 sm:px-8 border-b-2 border-[#14120E]">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-[#14120E]/20">
            <div>
              <div className="text-[10px] font-mono tracking-widest uppercase text-[#D4AF37] font-bold mb-2">
                ■ 03 // PACKAGING EVOLUTION &amp; UNIT ECONOMICS
              </div>
              <h2
                className="text-3xl sm:text-5xl font-bold tracking-tight text-[#14120E]"
                style={{ fontFamily: 'var(--f-display, "Doto", sans-serif)' }}
              >
                Packaging That Evolves With Commercial Velocity.
              </h2>
            </div>
            <div className="border-2 border-[#D4AF37] bg-white p-4 text-right">
              <div className="text-[10px] font-mono text-[#D4AF37] uppercase font-bold">
                SCALE CONSOLIDATION
              </div>
              <div className="text-xl font-bold text-[#14120E] font-mono">
                ₹7.85 → ₹2.85 / pouch
              </div>
              <div className="text-[10px] font-mono text-[#14120E]/60">
                -63.7% Unit Cost Reduction
              </div>
            </div>
          </div>

          {/* 3-Stage Progression */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="border-2 border-[#14120E]/20 bg-white p-6 space-y-3">
              <div className="text-[10px] font-mono text-[#14120E]/50 font-bold uppercase">
                STAGE 01 // 2025 HYPOTHESIS TESTING
              </div>
              <h3 className="text-lg font-bold text-[#14120E]">
                50,000 Transparent PP Stickers
              </h3>
              <p className="text-xs text-[#14120E]/80 leading-relaxed font-sans">
                Applied to generic pouches to validate customer flavor preferences and velocity in Bengaluru gourmet stores without committing capex to cylinder runs.
              </p>
            </div>

            <div className="border-2 border-[#14120E]/20 bg-white p-6 space-y-3">
              <div className="text-[10px] font-mono text-[#14120E]/50 font-bold uppercase">
                STAGE 02 // EARLY 2026 CONSOLIDATION
              </div>
              <h3 className="text-lg font-bold text-[#14120E]">
                Modular Yellow &amp; Blue Pouches
              </h3>
              <p className="text-xs text-[#14120E]/80 leading-relaxed font-sans">
                Pre-printed base pouches categorized by product line (Savoury Snacks vs Sweet Bites) with flavor-specific front-of-pack over-stickers.
              </p>
            </div>

            <div className="border-2 border-[#D4AF37] bg-white p-6 space-y-3 shadow-md">
              <div className="text-[10px] font-mono text-[#D4AF37] font-bold uppercase">
                STAGE 03 // JUL 2026 INDUSTRIAL SCALE
              </div>
              <h3 className="text-lg font-bold text-[#14120E]">
                80,000 Preformed Center-Seal Pouches
              </h3>
              <p className="text-xs text-[#14120E]/90 leading-relaxed font-sans">
                Consolidated 8 snack SKUs into volume rotogravure press runs, locking unit packaging cost down from ₹7.85 to ₹2.85 per pack.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ======================================================= */}
      {/* BLOCK 04: 360° SPATIAL & TRADE EXTENSION (OBSIDIAN)      */}
      {/* ======================================================= */}
      <section className="w-full bg-[#0A0906] text-[#F0EDE6] py-20 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-white/10">
            <div>
              <div className="text-[10px] font-mono tracking-widest uppercase text-[#D4AF37] font-bold mb-2">
                ■ 04 // SPATIAL &amp; TRADE BRAND EXTENSION
              </div>
              <h2
                className="text-3xl sm:text-5xl font-light tracking-tight text-[#F0EDE6]"
                style={{ fontFamily: 'var(--f-display, "Doto", sans-serif)' }}
              >
                Scaling From a 35g Pouch to a 9.6-Foot Exhibition Wall.
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#F0EDE6]/70 max-w-md font-sans leading-relaxed">
              Brand architecture carried consistently into physical retail structures, international trade pavilions, and urban EV delivery fleets.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* 5ft FSU */}
            <div className="border-2 border-white/15 bg-[#12100C] p-6 space-y-4">
              <div className="text-[10px] font-mono text-[#D4AF37] font-bold uppercase">
                01. 5FT RETAIL FSU
              </div>
              <div className="relative aspect-[3/4] bg-black overflow-hidden border border-white/10">
                <img
                  src="/images/jusamazin/pos/fsu_retail_display.png"
                  alt="5ft modular freestanding display unit"
                  className="w-full h-full object-contain p-2"
                  loading="lazy"
                />
              </div>
              <h3 className="text-base font-bold text-white">Freestanding Retail Display</h3>
              <p className="text-xs text-white/70 font-sans leading-relaxed">
                Gravity-fed wooden shelving supporting up to 50kg of glass jars with laser-cut acrylic logo headers for supermarket aisle ends.
              </p>
            </div>

            {/* Millet Expo Backdrop */}
            <div className="border-2 border-white/15 bg-[#12100C] p-6 space-y-4">
              <div className="text-[10px] font-mono text-[#D4AF37] font-bold uppercase">
                02. MILLET EXPO 2026 BACKDROP
              </div>
              <div className="relative aspect-[3/4] bg-black overflow-hidden border border-white/10">
                <img
                  src="/images/jusamazin/process/proof_print_05.jpg"
                  alt="9.6 x 8 ft exhibition backdrop"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <h3 className="text-base font-bold text-white">9.6 × 8 Foot Exhibition Wall</h3>
              <p className="text-xs text-white/70 font-sans leading-relaxed">
                High-resolution vector art direction scaled for large-format seamless fabric backdrops across national food trade exhibitions.
              </p>
            </div>

            {/* EV Fleet Wrap */}
            <div className="border-2 border-white/15 bg-[#12100C] p-6 space-y-4">
              <div className="text-[10px] font-mono text-[#D4AF37] font-bold uppercase">
                03. EV DELIVERY FLEET VINYL
              </div>
              <div className="relative aspect-[3/4] bg-black overflow-hidden border border-white/10">
                <img
                  src="/images/jusamazin/process/proof_print_01.jpg"
                  alt="EV delivery van vehicle wrap"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <h3 className="text-base font-bold text-white">Vehicle Fleet Graphics</h3>
              <p className="text-xs text-white/70 font-sans leading-relaxed">
                Durable cast-vinyl vehicle decals optimized for high-contrast viewing at 40 km/h in Bengaluru urban traffic.
              </p>
            </div>
          </div>
        </div>
      </section>
    </StoryboardShell>
  );
}
