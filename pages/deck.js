import React from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import {
  PROFILE,
  ROLE_LENSES,
  PROOF_METRICS,
  CAREER_TIMELINE,
  STORYBOARDS
} from '../lib/portfolioData';

export default function PortfolioDeck() {
  const router = useRouter();
  const roleKey = router.query.role || 'packaging';
  const role = ROLE_LENSES[roleKey] || ROLE_LENSES.packaging;

  // Reorder storyboards based on active role lens
  const orderedKeys = role.storyOrder;
  const orderedStoryboards = orderedKeys.map((k) => STORYBOARDS[k]);

  return (
    <>
      <Head>
        <title>{`Executive Portfolio Deck — ${role.label} | H. P. Shivaraj`}</title>
        <meta name="robots" content="noindex" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Doto:wght@100..900&family=Urbanist:ital,wght@0,100..900;1,100..900&display=swap"
          rel="stylesheet"
        />
        <style dangerouslySetInnerHTML={{ __html: `
          @page {
            size: 297mm 210mm landscape;
            margin: 0;
          }
          *, *::before, *::after {
            box-sizing: border-box;
            margin: 0;
            padding: 0;
          }
          html, body {
            background: #0A0906;
            color: #F0EDE6;
            font-family: 'Urbanist', sans-serif;
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
            width: 100%;
            max-width: 100vw;
            overflow-x: hidden;
          }
          .portfolio-deck-container {
            width: 100%;
            max-width: 100vw;
            overflow-x: hidden;
          }
          .deck-slide {
            width: 1920px;
            height: 1080px;
            min-width: 1920px;
            min-height: 1080px;
            max-width: 1920px;
            max-height: 1080px;
            padding: 80px 100px;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            position: relative;
            page-break-after: always;
            break-after: page;
            overflow: hidden;
            background: #0A0906;
            border-bottom: 2px solid rgba(240, 237, 230, 0.15);
          }
          @media screen and (max-width: 1919px) {
            .deck-slide {
              width: 100%;
              min-width: 100%;
              max-width: 100vw;
              height: auto;
              min-height: unset;
              max-height: unset;
              padding: clamp(32px, 5vw, 60px) clamp(20px, 5vw, 50px);
            }
          }
          @media screen and (max-width: 900px) {
            .deck-slide .grid-cols-12,
            .deck-slide .grid-cols-4,
            .deck-slide .grid-cols-3,
            .deck-slide .grid-cols-2 {
              display: flex !important;
              flex-direction: column !important;
              gap: 1.5rem !important;
            }
            .deck-slide [class*="col-span-"] {
              width: 100% !important;
              max-width: 100% !important;
            }
            .deck-slide h1,
            .deck-slide .text-7xl {
              font-size: clamp(2.5rem, 8vw, 4rem) !important;
              line-height: 1.1 !important;
            }
            .deck-slide h2,
            .deck-slide .text-5xl {
              font-size: clamp(1.8rem, 6vw, 2.5rem) !important;
              line-height: 1.2 !important;
            }
            .deck-slide .text-3xl {
              font-size: clamp(1.3rem, 5vw, 1.8rem) !important;
            }
            .deck-slide .text-2xl {
              font-size: 1.1rem !important;
            }
            .deck-slide .deck-header,
            .deck-slide .deck-footer {
              flex-direction: column;
              align-items: flex-start;
              gap: 8px;
            }
          }
          .deck-slide.light-paper {
            background: #F4F0E6 !important;
            color: #14120E !important;
          }
          .deck-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding-bottom: 24px;
            border-bottom: 1.5px solid rgba(240, 237, 230, 0.2);
            font-family: monospace;
            font-size: 14px;
            letter-spacing: 0.15em;
            text-transform: uppercase;
          }
          .light-paper .deck-header {
            border-bottom-color: rgba(20, 18, 14, 0.2);
            color: #14120E;
          }
          .deck-footer {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding-top: 24px;
            border-top: 1.5px solid rgba(240, 237, 230, 0.2);
            font-family: monospace;
            font-size: 13px;
            letter-spacing: 0.15em;
            color: rgba(240, 237, 230, 0.6);
          }
          .light-paper .deck-footer {
            border-top-color: rgba(20, 18, 14, 0.2);
            color: rgba(20, 18, 14, 0.6);
          }
          a {
            color: inherit;
            text-decoration: underline;
          }
        ` }} />
      </Head>

      <div className="portfolio-deck-container">
        {/* ======================================================= */}
        {/* SLIDE 01: COVER                                         */}
        {/* ======================================================= */}
        <section className="deck-slide">
          <div className="deck-header">
            <span>SIVNCO // EXECUTIVE PORTFOLIO DECK</span>
            <span>ROLE LENS: {role.label.toUpperCase()}</span>
          </div>

          <div className="space-y-6 my-auto">
            <div className="inline-block px-4 py-1.5 bg-[#D4600A] text-[#0A0906] font-mono text-sm font-bold uppercase tracking-widest">
              24-SLIDE EXECUTIVE PRESENTATION
            </div>
            <h1
              className="text-7xl font-extralight tracking-tight text-white leading-tight"
              style={{ fontFamily: 'var(--f-display, "Doto", sans-serif)' }}
            >
              {PROFILE.display}
            </h1>
            <div className="text-3xl text-[#D4600A] font-bold">
              {role.label}
            </div>
            <p className="text-2xl text-white/80 font-light max-w-4xl leading-relaxed">
              {role.headline}
            </p>
            <div className="p-4 border border-white/20 bg-white/[0.02] max-w-3xl text-sm font-mono text-white/70">
              Current Title: Manager – Communication Design, Jus'Amazin Foods &amp; Beverages (Promoted Dec 2024)
            </div>
          </div>

          <div className="deck-footer">
            <span>SLIDE 01 / 24</span>
            <span><a href={PROFILE.domain} target="_blank" rel="noreferrer">WWW.SIVNCO.IN</a> · {PROFILE.email}</span>
            <span>BENGALURU, INDIA</span>
          </div>
        </section>

        {/* ======================================================= */}
        {/* SLIDE 02: EXECUTIVE SUMMARY & CREDENTIAL LOCK           */}
        {/* ======================================================= */}
        <section className="deck-slide light-paper">
          <div className="deck-header">
            <span>02 // EXECUTIVE PROVENANCE</span>
            <span>GROUND TRUTH RECORD</span>
          </div>

          <div className="grid grid-cols-12 gap-12 my-auto items-center">
            <div className="col-span-7 space-y-6">
              <h2 className="text-5xl font-bold tracking-tight text-[#14120E]" style={{ fontFamily: 'var(--f-display, "Doto", sans-serif)' }}>
                Classical Pedigree Meets Commercial Rigour.
              </h2>
              <p className="text-xl text-[#14120E]/85 leading-relaxed font-sans">
                Bengaluru-based Brand &amp; Packaging Design Lead and Hands-on Art Director. Graduated as <strong>University Gold Medalist &amp; First Rank Topper</strong> in <strong>Bachelor of Visual Arts (B.V.A.), Applied Art</strong> from Chamarajendra Academy of Visual Arts (CAVA), University of Mysore.
              </p>
              <div className="border-l-4 border-[#D4600A] pl-5 py-2 bg-white">
                <div className="text-xs font-mono uppercase font-bold text-[#D4600A] mb-1">
                  CORE TENURE (AUG 2023 – PRESENT)
                </div>
                <p className="text-sm text-[#14120E]/90 font-sans leading-relaxed">
                  Direct the complete brand, packaging architecture, 3D imagery, and print procurement function at Jus'Amazin. Supported <strong>+176% shared FY24–25 company revenue growth</strong> across 15+ product families and 85+ commercial SKUs.
                </p>
              </div>
            </div>

            <div className="col-span-5 border-2 border-[#14120E] bg-white p-8 space-y-6">
              <div className="text-xs font-mono uppercase text-[#D4600A] font-bold border-b border-[#14120E]/15 pb-2">
                VERIFIED SCOPE TAXONOMY
              </div>
              <div className="space-y-4">
                <div>
                  <div className="text-3xl font-extrabold text-[#14120E] font-mono">15+ Product Families</div>
                  <div className="text-xs text-[#14120E]/60">Nut Butters, Bars, Superfoods, Gifting, Snacks, Beverages</div>
                </div>
                <div>
                  <div className="text-3xl font-extrabold text-[#14120E] font-mono">85+ Commercial SKUs</div>
                  <div className="text-xs text-[#14120E]/60">107 inventory pack rows across 8 distinct structural formats</div>
                </div>
                <div>
                  <div className="text-3xl font-extrabold text-[#14120E] font-mono">277 Print Masters</div>
                  <div className="text-xs text-[#14120E]/60">Single master directory governed without external agency retainers</div>
                </div>
              </div>
            </div>
          </div>

          <div className="deck-footer">
            <span>SLIDE 02 / 24</span>
            <span>H. P. SHIVARAJ PORTFOLIO</span>
            <span>EXECUTIVE SUMMARY</span>
          </div>
        </section>

        {/* ======================================================= */}
        {/* SLIDE 03: VERIFIED COMMERCIAL METRICS                   */}
        {/* ======================================================= */}
        <section className="deck-slide">
          <div className="deck-header">
            <span>03 // COMMERCIAL PROOF</span>
            <span>PO-BACKED INDUSTRIAL SCALE</span>
          </div>

          <div className="space-y-8 my-auto">
            <h2 className="text-5xl font-light text-white" style={{ fontFamily: 'var(--f-display, "Doto", sans-serif)' }}>
              Audit-Safe Production Outcomes.
            </h2>

            <div className="grid grid-cols-4 gap-6">
              {PROOF_METRICS.map((m) => (
                <div key={m.label} className="border-2 border-white/20 bg-[#12100C] p-8 flex flex-col justify-between">
                  <div>
                    <div className="text-5xl font-extrabold text-[#D4600A] font-mono mb-2">
                      {m.num}
                    </div>
                    <div className="text-sm font-mono uppercase text-white font-bold">
                      {m.label}
                    </div>
                  </div>
                  <div className="text-xs text-white/60 font-sans mt-4 leading-relaxed">
                    {m.detail}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="deck-footer">
            <span>SLIDE 03 / 24</span>
            <span>H. P. SHIVARAJ PORTFOLIO</span>
            <span>METRIC PROOF</span>
          </div>
        </section>

        {/* ======================================================= */}
        {/* SLIDE 04: CAREER TIMELINE (PHASES 01 - 03)              */}
        {/* ======================================================= */}
        <section className="deck-slide light-paper">
          <div className="deck-header">
            <span>04 // CAREER PROVENANCE PART 1</span>
            <span>PHASES 01 – 03 (2023 – 2024)</span>
          </div>

          <div className="space-y-6 my-auto">
            <h2 className="text-4xl font-bold text-[#14120E]" style={{ fontFamily: 'var(--f-display, "Doto", sans-serif)' }}>
              From Agency Replacement to Factory Alignment.
            </h2>

            <div className="grid grid-cols-3 gap-6">
              {CAREER_TIMELINE.slice(0, 3).map((item) => (
                <div key={item.phase} className="border-2 border-[#14120E] bg-white p-6 space-y-3">
                  <div className="flex items-center justify-between text-xs font-mono font-bold text-[#D4600A] border-b border-[#14120E]/15 pb-2">
                    <span>PHASE {item.phase}</span>
                    <span>{item.window}</span>
                  </div>
                  <h3 className="text-lg font-bold text-[#14120E] leading-snug">{item.title}</h3>
                  <div className="text-xs text-[#14120E]/70 font-sans"><strong>Bottleneck:</strong> {item.bottleneck}</div>
                  <div className="text-xs text-[#14120E]/70 font-sans"><strong>Intervention:</strong> {item.intervention}</div>
                  <div className="text-xs font-bold text-[#D4600A] font-sans pt-2 border-t border-[#14120E]/10">Outcome: {item.outcome}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="deck-footer">
            <span>SLIDE 04 / 24</span>
            <span>H. P. SHIVARAJ PORTFOLIO</span>
            <span>TIMELINE 01–03</span>
          </div>
        </section>

        {/* ======================================================= */}
        {/* SLIDE 05: CAREER TIMELINE (PHASES 04 - 06)              */}
        {/* ======================================================= */}
        <section className="deck-slide light-paper">
          <div className="deck-header">
            <span>05 // CAREER PROVENANCE PART 2</span>
            <span>PHASES 04 – 06 (2024 – 2026)</span>
          </div>

          <div className="space-y-6 my-auto">
            <h2 className="text-4xl font-bold text-[#14120E]" style={{ fontFamily: 'var(--f-display, "Doto", sans-serif)' }}>
              Creative Breakouts &amp; Industrial Scale.
            </h2>

            <div className="grid grid-cols-3 gap-6">
              {CAREER_TIMELINE.slice(3, 6).map((item) => (
                <div key={item.phase} className="border-2 border-[#14120E] bg-white p-6 space-y-3">
                  <div className="flex items-center justify-between text-xs font-mono font-bold text-[#D4600A] border-b border-[#14120E]/15 pb-2">
                    <span>PHASE {item.phase}</span>
                    <span>{item.window}</span>
                  </div>
                  <h3 className="text-lg font-bold text-[#14120E] leading-snug">{item.title}</h3>
                  <div className="text-xs text-[#14120E]/70 font-sans"><strong>Bottleneck:</strong> {item.bottleneck}</div>
                  <div className="text-xs text-[#14120E]/70 font-sans"><strong>Intervention:</strong> {item.intervention}</div>
                  <div className="text-xs font-bold text-[#D4600A] font-sans pt-2 border-t border-[#14120E]/10">Outcome: {item.outcome}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="deck-footer">
            <span>SLIDE 05 / 24</span>
            <span>H. P. SHIVARAJ PORTFOLIO</span>
            <span>TIMELINE 04–06</span>
          </div>
        </section>

        {/* ======================================================= */}
        {/* SLIDES 06 - 10: CASE STUDY 01 — DESI ENERGY BAR         */}
        {/* ======================================================= */}
        <section className="deck-slide">
          <div className="deck-header">
            <span>06 // CASE STUDY 01 // OVERVIEW</span>
            <span>DESI ENERGY BAR</span>
          </div>
          <div className="grid grid-cols-12 gap-12 my-auto items-center">
            <div className="col-span-7 space-y-6">
              <div className="inline-block px-3 py-1 bg-[#0066FF] text-white text-xs font-mono font-bold uppercase">
                160,000-POUCH ROTOGRAVURE PRODUCTION ORDER
              </div>
              <h2 className="text-6xl font-light text-white leading-tight" style={{ fontFamily: 'var(--f-display, "Doto", sans-serif)' }}>
                Desi Energy Bar: Structured Chaos.
              </h2>
              <p className="text-xl text-white/80 font-light leading-relaxed">
                Why should an Indian energy bar look like a foreign gym supplement? Conceived from a 25-store retail study to an industrial 160,000-unit rotogravure press run.
              </p>
              <div className="p-4 border border-white/20 bg-white/[0.03] text-sm font-mono text-white/70">
                Unit cost shifted from ~₹5.07 (digital trial) to ₹0.78 (rotogravure scale), ~85% reduction driven by volume and process transition.
              </div>
            </div>
            <div className="col-span-5 border-2 border-white/20 bg-black overflow-hidden">
              <img src="/images/jusamazin/desi_bar/studio_render_a.jpg" alt="Desi Energy Bar pack" className="w-full h-auto object-cover" />
            </div>
          </div>
          <div className="deck-footer">
            <span>SLIDE 06 / 24</span>
            <span>DESI ENERGY BAR</span>
            <span>OVERVIEW</span>
          </div>
        </section>

        <section className="deck-slide light-paper">
          <div className="deck-header">
            <span>07 // CASE STUDY 01 // RETAIL RESEARCH</span>
            <span>25-STORE BENGALURU OBSERVATION</span>
          </div>
          <div className="grid grid-cols-12 gap-12 my-auto items-center">
            <div className="col-span-6 space-y-6">
              <h2 className="text-4xl font-bold text-[#14120E]" style={{ fontFamily: 'var(--f-display, "Doto", sans-serif)' }}>
                The 25-Store Shelf Observation.
              </h2>
              <p className="text-lg text-[#14120E]/80 leading-relaxed font-sans">
                Field research showed imported protein bars dominating modern trade with clinical typography and dark metallic foils. Traditional Indian snacks (chikkis) remained locked in flimsy unprinted plastic. The opportunity: an authentic cultural bridge combining kinetic chromatic contrast at 10 meters with warm street-play nostalgia at 10 inches.
              </p>
            </div>
            <div className="col-span-6 border-2 border-[#14120E] bg-white p-8">
              <div className="text-xs font-mono uppercase text-[#0066FF] font-bold mb-4">SHELF CONTRAST HYPOTHESIS</div>
              <div className="space-y-4">
                <div className="p-3 bg-stone-100 border border-stone-300 text-xs text-stone-700">
                  Standard Category: Dark Browns, Carbon Grays &amp; Medical White
                </div>
                <div className="p-5 bg-[#0066FF] text-white font-mono font-bold text-center text-sm shadow-md">
                  SIVNCO INTERVENTION: #0066FF LIGHTNING BLUE &amp; GULLY CRICKET CHARACTERS
                </div>
              </div>
            </div>
          </div>
          <div className="deck-footer">
            <span>SLIDE 07 / 24</span>
            <span>DESI ENERGY BAR</span>
            <span>RETAIL AUDIT</span>
          </div>
        </section>

        <section className="deck-slide light-paper">
          <div className="deck-header">
            <span>08 // CASE STUDY 01 // REJECTION BOARD</span>
            <span>STRATEGIC DISCIPLINE OF REJECTION</span>
          </div>
          <div className="space-y-6 my-auto">
            <h2 className="text-4xl font-bold text-[#14120E]" style={{ fontFamily: 'var(--f-display, "Doto", sans-serif)' }}>
              Why We Killed Three Safe Directions.
            </h2>
            <div className="grid grid-cols-3 gap-6">
              {STORYBOARDS.deb.sections.rejectionBoard.rejections.map((r) => (
                <div key={r.num} className="border-2 border-[#14120E] bg-white p-6 space-y-3">
                  <div className="text-xs font-mono font-bold text-red-600 uppercase">KILLED IN SHELF TEST // DIRECTION {r.num}</div>
                  <h3 className="text-xl font-bold text-[#14120E]">{r.direction}</h3>
                  <p className="text-xs text-[#14120E]/80 leading-relaxed font-sans">{r.whyKilled}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="deck-footer">
            <span>SLIDE 08 / 24</span>
            <span>DESI ENERGY BAR</span>
            <span>REJECTIONS</span>
          </div>
        </section>

        <section className="deck-slide">
          <div className="deck-header">
            <span>09 // CASE STUDY 01 // VISUAL CRAFT</span>
            <span>HAND-DRAWN STREET PLAY</span>
          </div>
          <div className="grid grid-cols-12 gap-12 my-auto items-center">
            <div className="col-span-6 space-y-6">
              <h2 className="text-5xl font-light text-white" style={{ fontFamily: 'var(--f-display, "Doto", sans-serif)' }}>
                Long-Range Colour. Short-Range Nostalgia.
              </h2>
              <p className="text-base text-white/80 font-sans leading-relaxed">
                Hand-drawn vector characters inspired by Indian childhood games: Chintu Cricket, Lagori (seven stones), and the vintage Atlas roadster bicycle. Every stroke was hand-illustrated before vector conversion.
              </p>
              <div className="p-4 border border-white/15 bg-white/[0.02] text-xs font-mono text-white/70">
                Formula: Pantone 3125 C + Process Blue on 15 Matt BOPP / 12 Met-PET / 40 PE barrier laminate.
              </div>
            </div>
            <div className="col-span-6 border-2 border-white/20 bg-black overflow-hidden">
              <img src="/images/jusamazin/desi_bar/runway_vector.jpg" alt="Vector character sheets" className="w-full h-auto object-cover" />
            </div>
          </div>
          <div className="deck-footer">
            <span>SLIDE 09 / 24</span>
            <span>DESI ENERGY BAR</span>
            <span>VISUAL CRAFT</span>
          </div>
        </section>

        <section className="deck-slide light-paper">
          <div className="deck-header">
            <span>10 // CASE STUDY 01 // PREPRESS &amp; PRESS CHECKS</span>
            <span>142 × 154 MM FLAT DIELINE</span>
          </div>
          <div className="grid grid-cols-12 gap-12 my-auto items-center">
            <div className="col-span-7 border-2 border-[#14120E] bg-white p-4">
              <img src="/images/jusamazin/desi_bar/runway_layout.jpg" alt="Flat dieline layout" className="w-full h-auto object-contain" />
            </div>
            <div className="col-span-5 space-y-4">
              <h3 className="text-3xl font-bold text-[#14120E]" style={{ fontFamily: 'var(--f-display, "Doto", sans-serif)' }}>
                Engineered for High-Speed Packaging Lines.
              </h3>
              <p className="text-xs text-[#14120E]/80 font-sans leading-relaxed">
                Dieline calibrated for horizontal form-fill-seal flow wrappers. 10mm eye-mark safety zones, fin-seal tolerances, and gas-flush headspace.
              </p>
              <div className="border border-[#14120E]/20 p-4 bg-white text-xs font-mono space-y-1">
                <div>Scale: 6,000 → 160,000 Pouches</div>
                <div>Rotogravure Order: Jan 2026 PO</div>
                <div>Velocity: ~250 to 8,000 u/mo during commercial rollout</div>
              </div>
            </div>
          </div>
          <div className="deck-footer">
            <span>SLIDE 10 / 24</span>
            <span>DESI ENERGY BAR</span>
            <span>PREPRESS &amp; SCALE</span>
          </div>
        </section>

        {/* ======================================================= */}
        {/* SLIDES 11 - 15: CASE STUDY 02 — PACKAGING ARCHITECTURE  */}
        {/* ======================================================= */}
        <section className="deck-slide">
          <div className="deck-header">
            <span>11 // CASE STUDY 02 // OVERVIEW</span>
            <span>85+ SKU PACKAGING ARCHITECTURE</span>
          </div>
          <div className="grid grid-cols-12 gap-12 my-auto items-center">
            <div className="col-span-7 space-y-6">
              <div className="inline-block px-3 py-1 bg-[#2D6A4F] text-white text-xs font-mono font-bold uppercase">
                RANGE ARCHITECTURE &amp; FACTORY FLOOR SYSTEMS
              </div>
              <h2 className="text-6xl font-light text-white leading-tight" style={{ fontFamily: 'var(--f-display, "Doto", sans-serif)' }}>
                One Brand Spine Across 85+ Commercial SKUs.
              </h2>
              <p className="text-xl text-white/80 font-light leading-relaxed">
                Rebuilding fragmented external agency files into a unified FMCG packaging architecture across glass jars, PET tubs, stand-up pouches, sachets, and cartons.
              </p>
              <div className="p-4 border border-white/20 bg-white/[0.03] text-sm font-mono text-white/70">
                Audited 71 inherited SKUs · Eliminated agency retainers in 60 days · Unified 38+ jar variants.
              </div>
            </div>
            <div className="col-span-5 border-2 border-white/20 bg-black overflow-hidden">
              <img src="/images/jusamazin/jars/glass_front.jpg" alt="Jus Amazin glass jar lineup" className="w-full h-auto object-cover" />
            </div>
          </div>
          <div className="deck-footer">
            <span>SLIDE 11 / 24</span>
            <span>PACKAGING ARCHITECTURE</span>
            <span>OVERVIEW</span>
          </div>
        </section>

        <section className="deck-slide light-paper">
          <div className="deck-header">
            <span>12 // CASE STUDY 02 // 40/60 JAR GRID</span>
            <span>SYSTEM UNIFICATION</span>
          </div>
          <div className="grid grid-cols-12 gap-12 my-auto items-center">
            <div className="col-span-6 space-y-4">
              <h3 className="text-4xl font-bold text-[#14120E]" style={{ fontFamily: 'var(--f-display, "Doto", sans-serif)' }}>
                The 40/60 Proportional Split.
              </h3>
              <p className="text-sm text-[#14120E]/80 font-sans leading-relaxed">
                Upper 40% locks master brand equity and ingredient botanical illustration; lower 60% assigns flavor-coded chromatic blocks on oil-resistant matte PP White across 55g mini trial jars, 125g, 200g, 500g glass jars, and 1KG industrial PET tubs.
              </p>
              <div className="p-4 bg-white border border-[#14120E]/20 text-xs font-mono">
                Standardized across modern trade glass and quick-commerce PET.
              </div>
            </div>
            <div className="col-span-6 border-2 border-[#14120E] bg-white p-4">
              <img src="/images/jusamazin/jars/glass_front.jpg" alt="Jar system" className="w-full h-auto object-cover" />
            </div>
          </div>
          <div className="deck-footer">
            <span>SLIDE 12 / 24</span>
            <span>PACKAGING ARCHITECTURE</span>
            <span>JAR SYSTEM</span>
          </div>
        </section>

        <section className="deck-slide light-paper">
          <div className="deck-header">
            <span>13 // CASE STUDY 02 // UNIVERSAL MASTER POUCH</span>
            <span>FLOOR-AWARE DESIGN</span>
          </div>
          <div className="grid grid-cols-12 gap-12 my-auto items-center">
            <div className="col-span-6 space-y-4">
              <h3 className="text-4xl font-bold text-[#14120E]" style={{ fontFamily: 'var(--f-display, "Doto", sans-serif)' }}>
                De-Clinicalizing Superfoods &amp; 5x Factory Speed.
              </h3>
              <p className="text-sm text-[#14120E]/80 font-sans leading-relaxed">
                Solved the ₹5L–10L cylinder capex bottleneck by engineering a single Universal Master Pouch ("Public Park"). Front features botanical scenery; back features 100% solid black regulatory typography.
              </p>
              <div className="border-2 border-[#D4600A] p-4 bg-white">
                <div className="text-xs font-mono uppercase text-[#D4600A] font-bold mb-1">0.5MM ALIGNMENT TICK SYSTEM</div>
                <p className="text-xs text-[#14120E] font-semibold">
                  Pre-printed corner tick marks lifted manual factory labeling throughput from ~100 to <strong>400–500 pouches/hour</strong> across <strong>200,000+ cumulative pouches</strong>.
                </p>
              </div>
            </div>
            <div className="col-span-6 border-2 border-[#14120E] bg-white p-4">
              <img src="/images/jusamazin/superfoods/pouch_front_500g.jpg" alt="Master pouch" className="w-full h-auto object-contain max-h-[380px] mx-auto" />
            </div>
          </div>
          <div className="deck-footer">
            <span>SLIDE 13 / 24</span>
            <span>PACKAGING ARCHITECTURE</span>
            <span>MASTER POUCH</span>
          </div>
        </section>

        <section className="deck-slide">
          <div className="deck-header">
            <span>14 // CASE STUDY 02 // SUB-BRAND ELASTICITY</span>
            <span>THREE BUYER WORLDS</span>
          </div>
          <div className="space-y-6 my-auto">
            <h2 className="text-4xl font-light text-white" style={{ fontFamily: 'var(--f-display, "Doto", sans-serif)' }}>
              Sub-Brand Elasticity Without Equity Dilution.
            </h2>
            <div className="grid grid-cols-3 gap-6">
              <div className="border border-white/20 bg-[#12100C] p-6 space-y-2">
                <div className="text-xs font-mono text-[#FF6B6B] font-bold">LIL'STARS KIDS</div>
                <p className="text-xs text-white/80 font-sans">Animal caricatures + playful display type, anchored by 100% clean nutrition standards.</p>
              </div>
              <div className="border border-white/20 bg-[#12100C] p-6 space-y-2">
                <div className="text-xs font-mono text-[#9B51E0] font-bold">MOM2B MATERNAL</div>
                <p className="text-xs text-white/80 font-sans">Maternal serif typography, jewel tones &amp; folic acid/iron clinical nutrient callouts.</p>
              </div>
              <div className="border border-white/20 bg-[#12100C] p-6 space-y-2">
                <div className="text-xs font-mono text-[#D4AF37] font-bold">GOURMET MODERN TRADE</div>
                <p className="text-xs text-white/80 font-sans">Textured paper stock, gold foil accents, and French botanical ingredient engravings.</p>
              </div>
            </div>
          </div>
          <div className="deck-footer">
            <span>SLIDE 14 / 24</span>
            <span>PACKAGING ARCHITECTURE</span>
            <span>SUB-BRANDS</span>
          </div>
        </section>

        <section className="deck-slide">
          <div className="deck-header">
            <span>15 // CASE STUDY 02 // ARTWORK GOVERNANCE</span>
            <span>10-POINT PREPRESS PROTOCOL</span>
          </div>
          <div className="grid grid-cols-12 gap-12 my-auto items-center">
            <div className="col-span-7 space-y-4">
              <h3 className="text-4xl font-light text-white" style={{ fontFamily: 'var(--f-display, "Doto", sans-serif)' }}>
                Artwork Governance Across 10+ Print Partners.
              </h3>
              <p className="text-sm text-white/80 font-sans leading-relaxed">
                Every file verified through strict 10-point prepress gate before plate-making: 100% K overprint, GS1 barcode scannability, 280% TIC ceiling, and substrate-calibrated ICC profiles.
              </p>
            </div>
            <div className="col-span-5 border-2 border-[#2D6A4F] bg-[#12100C] p-6 space-y-3">
              <div className="text-xs font-mono text-[#2D6A4F] font-bold uppercase">6-VENDOR COMPETITIVE RFQ PROOF</div>
              <div className="text-3xl font-extrabold text-white font-mono">₹1.40 → ₹0.75 / label</div>
              <p className="text-xs text-white/70 font-sans">
                Saved ₹18,200 (46.4% direct quotation savings) on a 28,000-label batch through multi-supplier offset bidding.
              </p>
            </div>
          </div>
          <div className="deck-footer">
            <span>SLIDE 15 / 24</span>
            <span>PACKAGING ARCHITECTURE</span>
            <span>GOVERNANCE &amp; RFQ</span>
          </div>
        </section>

        {/* ======================================================= */}
        {/* SLIDES 16 - 19: CASE STUDY 03 — 30-SECOND ALMOND DRINK  */}
        {/* ======================================================= */}
        <section className="deck-slide">
          <div className="deck-header">
            <span>16 // CASE STUDY 03 // OVERVIEW</span>
            <span>30-SECOND ALMOND DRINK</span>
          </div>
          <div className="grid grid-cols-12 gap-12 my-auto items-center">
            <div className="col-span-7 space-y-6">
              <div className="inline-block px-3 py-1 bg-[#5A189A] text-white text-xs font-mono font-bold uppercase">
                PACKAGING TO MOVING IMAGE CAMPAIGN
              </div>
              <h2 className="text-6xl font-light text-white leading-tight" style={{ fontFamily: 'var(--f-display, "Doto", sans-serif)' }}>
                30-Second Almond Drink: Breaking the Plant-Milk Illusion.
              </h2>
              <p className="text-xl text-white/80 font-light leading-relaxed">
                Full creative ownership: Concept, Script, Storyboard, Blender 3D Visualization, Motion Editing, and Sachet/Carton Prepress.
              </p>
            </div>
            <div className="col-span-5 border-2 border-white/20 bg-black overflow-hidden">
              <img src="/images/jusamazin/management/almond_milk.jpg" alt="30SAD Almond Drink" className="w-full h-auto object-cover" />
            </div>
          </div>
          <div className="deck-footer">
            <span>SLIDE 16 / 24</span>
            <span>30-SECOND ALMOND DRINK</span>
            <span>OVERVIEW</span>
          </div>
        </section>

        <section className="deck-slide light-paper">
          <div className="deck-header">
            <span>17 // CASE STUDY 03 // CHROMATIC DIFFERENTIATION</span>
            <span>THE ROYAL PURPLE PIVOT</span>
          </div>
          <div className="grid grid-cols-12 gap-12 my-auto items-center">
            <div className="col-span-6 space-y-4">
              <h3 className="text-4xl font-bold text-[#14120E]" style={{ fontFamily: 'var(--f-display, "Doto", sans-serif)' }}>
                The Royal Purple Pivot (#5A189A).
              </h3>
              <p className="text-sm text-[#14120E]/80 font-sans leading-relaxed">
                Plant-milk was an ocean of muted off-whites and beiges. On 120px mobile quick-commerce tiles (Blinkit, Zepto, Instamart), competitor packs vanished. Royal Purple commanded immediate visual hierarchy and anchored retention.
              </p>
            </div>
            <div className="col-span-6 border-2 border-[#14120E] bg-white p-6">
              <div className="text-xs font-mono uppercase text-[#5A189A] font-bold mb-2">QUICK-COMMERCE THUMBNAIL TEST</div>
              <div className="p-6 bg-[#5A189A] text-white font-mono font-bold text-center text-lg">
                #5A189A ROYAL PURPLE CONTRAST
              </div>
            </div>
          </div>
          <div className="deck-footer">
            <span>SLIDE 17 / 24</span>
            <span>30-SECOND ALMOND DRINK</span>
            <span>CHROMATIC STRATEGY</span>
          </div>
        </section>

        <section className="deck-slide">
          <div className="deck-header">
            <span>18 // CASE STUDY 03 // DUAL-FORMAT STORYBOARDS</span>
            <span>TWO MINDSETS</span>
          </div>
          <div className="space-y-6 my-auto">
            <h2 className="text-4xl font-light text-white" style={{ fontFamily: 'var(--f-display, "Doto", sans-serif)' }}>
              Two Creative Formats for Two Shopper Mindsets.
            </h2>
            <div className="grid grid-cols-2 gap-8">
              <div className="border border-white/20 bg-[#12100C] p-6 space-y-3">
                <div className="text-xs font-mono text-[#5A189A] font-bold uppercase">TRACK A // 1:1 Q-COMMERCE COMPARISON</div>
                <h3 className="text-xl font-bold text-white">30-Second Comparison Film</h3>
                <p className="text-xs text-white/75 font-sans leading-relaxed">
                  Split-screen visual proof: Left shows 8-hour soaking/straining ritual; Right shows instant 30-second dissolve of paste into fresh milk.
                </p>
              </div>
              <div className="border border-white/20 bg-[#12100C] p-6 space-y-3">
                <div className="text-xs font-mono text-[#5A189A] font-bold uppercase">TRACK B // 9:16 KINETIC TYPEWRITER</div>
                <h3 className="text-xl font-bold text-white">"Silent Attack" Typewriter Film</h3>
                <p className="text-xs text-white/75 font-sans leading-relaxed">
                  Editorial typewriter aesthetic cut for sound-off social feeds, delivering ingredient facts without loud influencer marketing.
                </p>
              </div>
            </div>
          </div>
          <div className="deck-footer">
            <span>SLIDE 18 / 24</span>
            <span>30-SECOND ALMOND DRINK</span>
            <span>DUAL FORMATS</span>
          </div>
        </section>

        <section className="deck-slide light-paper">
          <div className="deck-header">
            <span>19 // CASE STUDY 03 // 3D TO PHYSICAL CARTON</span>
            <span>PREPRESS CALIBRATION</span>
          </div>
          <div className="space-y-6 my-auto">
            <h2 className="text-4xl font-bold text-[#14120E]" style={{ fontFamily: 'var(--f-display, "Doto", sans-serif)' }}>
              From Blender Viewport to Glossy Gray-Back Board.
            </h2>
            <p className="text-sm text-[#14120E]/80 font-sans leading-relaxed max-w-4xl">
              Modeled 3D sachets and cartons in Blender for marketing pre-viz. Directed the <strong>Nov 2025 Matt-to-Glossy Gray-Back Carton Board Pivot</strong> across 74–140 MB packaging box masters, eliminating pigment absorption issues.
            </p>
            <div className="p-4 bg-white border border-[#14120E]/20 text-xs font-mono">
              Transparent Lifecycle: Conceived → Scripted &amp; 3D-Modeled → Delivered → Commercially Printed.
            </div>
          </div>
          <div className="deck-footer">
            <span>SLIDE 19 / 24</span>
            <span>30-SECOND ALMOND DRINK</span>
            <span>3D TO PRESS</span>
          </div>
        </section>

        {/* ======================================================= */}
        {/* SLIDE 20: CASE STUDY 04 — FESTIVE GIFTING & SNACKS      */}
        {/* ======================================================= */}
        <section className="deck-slide">
          <div className="deck-header">
            <span>20 // CASE STUDY 04 // GIFTING &amp; SNACKS</span>
            <span>TWO EXTREMES OF PACKAGING</span>
          </div>
          <div className="grid grid-cols-12 gap-12 my-auto items-center">
            <div className="col-span-6 space-y-4">
              <h3 className="text-4xl font-light text-white" style={{ fontFamily: 'var(--f-display, "Doto", sans-serif)' }}>
                Festive Luxury Trays &amp; 80,000 Snack Pouches.
              </h3>
              <p className="text-sm text-white/80 font-sans leading-relaxed">
                Engineered modular rigid drawer trays with gold hot-stamping for corporate gifting (Shell, Laundrymate), while consolidating 8 snack SKUs into 80,000 preformed center-seal pouches at ₹2.85/pc (-63.7% scale savings).
              </p>
            </div>
            <div className="col-span-6 border-2 border-white/20 bg-black overflow-hidden">
              <img src="/images/jusamazin/gifting/final_all_gifting.png" alt="Festive Gifting Suite" className="w-full h-auto object-cover" />
            </div>
          </div>
          <div className="deck-footer">
            <span>SLIDE 20 / 24</span>
            <span>GIFTING &amp; SNACKS</span>
            <span>STRUCTURAL PACKAGING</span>
          </div>
        </section>

        {/* ======================================================= */}
        {/* SLIDE 21: SPATIAL RETAIL & TRADE EXPOS                   */}
        {/* ======================================================= */}
        <section className="deck-slide light-paper">
          <div className="deck-header">
            <span>21 // SPATIAL &amp; TRADE EXTENSION</span>
            <span>FROM 35G POUCH TO 9.6FT BACKDROP</span>
          </div>
          <div className="grid grid-cols-3 gap-6 my-auto">
            <div className="border border-[#14120E] bg-white p-4 space-y-2">
              <div className="text-xs font-mono font-bold text-[#D4AF37]">5FT RETAIL FSU</div>
              <p className="text-xs text-[#14120E]/80 font-sans">Wooden gravity-fed freestanding display unit holding 50kg of glass jars for modern trade.</p>
            </div>
            <div className="border border-[#14120E] bg-white p-4 space-y-2">
              <div className="text-xs font-mono font-bold text-[#D4AF37]">MILLET EXPO BACKDROP</div>
              <p className="text-xs text-[#14120E]/80 font-sans">9.6 × 8 ft 3-panel seamless vector backdrop for national trade exhibitions.</p>
            </div>
            <div className="border border-[#14120E] bg-white p-4 space-y-2">
              <div className="text-xs font-mono font-bold text-[#D4AF37]">FLEET VINYL WRAPS</div>
              <p className="text-xs text-[#14120E]/80 font-sans">Durable cast-vinyl graphics for urban EV delivery fleet in Bengaluru.</p>
            </div>
          </div>
          <div className="deck-footer">
            <span>SLIDE 21 / 24</span>
            <span>SPATIAL RETAIL</span>
            <span>PHYSICAL TOUCHPOINTS</span>
          </div>
        </section>

        {/* ======================================================= */}
        {/* SLIDE 22: AESTHETIC RANGE (OG MITHAI & VEDIC TREATS)     */}
        {/* ======================================================= */}
        <section className="deck-slide">
          <div className="deck-header">
            <span>22 // AESTHETIC RANGE</span>
            <span>SIVNCO STUDIO INDEPENDENT PRACTICE</span>
          </div>
          <div className="grid grid-cols-12 gap-12 my-auto items-center">
            <div className="col-span-6 space-y-4">
              <h3 className="text-4xl font-light text-white" style={{ fontFamily: 'var(--f-display, "Doto", sans-serif)' }}>
                Range Beyond Clean Nutrition.
              </h3>
              <p className="text-sm text-white/80 font-sans leading-relaxed">
                Independent studio concept architectures: <strong>OG Mithai</strong> (royal obsidian luxury confectionery) and <strong>Vedic Treats</strong> (Ayurvedic botanical kraft packaging), proving visual agility across diverse brand worlds.
              </p>
              <div className="text-xs font-mono text-[#D4600A]">
                Schedule Transparency: Sundays &amp; Holidays Only
              </div>
            </div>
            <div className="col-span-6 border-2 border-white/20 bg-black overflow-hidden">
              <img src="/images/og_mithai/ogmitai_camera_front.jpg" alt="OG Mithai luxury packaging" className="w-full h-auto object-cover" />
            </div>
          </div>
          <div className="deck-footer">
            <span>SLIDE 22 / 24</span>
            <span>AESTHETIC RANGE</span>
            <span>IN-HOUSE CONCEPTS</span>
          </div>
        </section>

        {/* ======================================================= */}
        {/* SLIDE 23: FINE ART PEDIGREE (CAVA GOLD MEDALIST)         */}
        {/* ======================================================= */}
        <section className="deck-slide light-paper">
          <div className="deck-header">
            <span>23 // FINE ART FOUNDATION</span>
            <span>CAVA GOLD MEDALIST &amp; TOPPER</span>
          </div>
          <div className="grid grid-cols-12 gap-12 my-auto items-center">
            <div className="col-span-6 space-y-4">
              <h3 className="text-4xl font-bold text-[#14120E]" style={{ fontFamily: 'var(--f-display, "Doto", sans-serif)' }}>
                Commercial Speed, Grounded in Classical Observation.
              </h3>
              <p className="text-sm text-[#14120E]/80 font-sans leading-relaxed">
                Hundreds of hours devoted to anatomical life drawing, chiaroscuro oil portraiture, and pigment chemistry at CAVA directly power 3D lighting, retail shelf contrast, and industrial press proofing.
              </p>
              <div className="text-xs font-mono text-[#14120E]/70">
                Bachelor of Visual Arts (B.V.A.), Applied Art · 2019–2023 · First Rank Topper
              </div>
            </div>
            <div className="col-span-6 grid grid-cols-2 gap-4">
              <div className="border border-[#14120E] bg-white p-2">
                <img src="/images/paintings/painting_6.jpg" alt="Classical portraiture" className="w-full h-36 object-cover" />
              </div>
              <div className="border border-[#14120E] bg-white p-2">
                <img src="/images/paintings/painting_18.jpg" alt="Monochrome study" className="w-full h-36 object-cover" />
              </div>
            </div>
          </div>
          <div className="deck-footer">
            <span>SLIDE 23 / 24</span>
            <span>FINE ART FOUNDATION</span>
            <span>CAVA PEDIGREE</span>
          </div>
        </section>

        {/* ======================================================= */}
        {/* SLIDE 24: CONTACT COORDINATES & CLOSING                  */}
        {/* ======================================================= */}
        <section className="deck-slide">
          <div className="deck-header">
            <span>24 // DIRECT COORDINATES</span>
            <span>LET’S TALK ABOUT THE WORK</span>
          </div>

          <div className="space-y-8 my-auto">
            <h2 className="text-6xl font-light text-white" style={{ fontFamily: 'var(--f-display, "Doto", sans-serif)' }}>
              Open for Brand &amp; Packaging Design Lead and Art Director Roles.
            </h2>

            <div className="grid grid-cols-3 gap-6 max-w-4xl">
              <div className="border border-white/20 bg-[#12100C] p-6 space-y-2">
                <div className="text-xs font-mono text-white/50 uppercase">DIRECT EMAIL</div>
                <div className="text-base font-bold text-[#D4600A] font-mono">{PROFILE.email}</div>
              </div>

              <div className="border border-white/20 bg-[#12100C] p-6 space-y-2">
                <div className="text-xs font-mono text-white/50 uppercase">TELEPHONE</div>
                <div className="text-base font-bold text-white font-mono">{PROFILE.phone}</div>
              </div>

              <div className="border border-white/20 bg-[#12100C] p-6 space-y-2">
                <div className="text-xs font-mono text-white/50 uppercase">LIVE PORTFOLIO</div>
                <div className="text-base font-bold text-white font-mono">
                  <a href={PROFILE.domain} target="_blank" rel="noreferrer">www.sivnco.in</a>
                </div>
              </div>
            </div>

            <div className="p-4 border border-white/10 bg-white/[0.02] max-w-3xl text-xs font-mono text-white/60">
              Notice Period: 30 days (negotiable) · Targeting ₹8.5–10.5 LPA Senior Packaging Lead / Art Director band.
            </div>
          </div>

          <div className="deck-footer">
            <span>SLIDE 24 / 24</span>
            <span>H. P. SHIVARAJ · SIVNCO</span>
            <span>THANK YOU</span>
          </div>
        </section>
      </div>
    </>
  );
}
