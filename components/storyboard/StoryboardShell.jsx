import React from 'react';
import Head from 'next/head';
import Link from 'next/link';
import Navbar from '../Navbar';
import Footer from '../Footer';

export default function StoryboardShell({
  storyboard,
  accentColor = '#D4600A',
  children
}) {
  const sb = storyboard || {};

  return (
    <>
      <Head>
        <title>{`${sb.title || 'Case Study'} | H. P. Shivaraj · SIVNCO`}</title>
        <meta
          name="description"
          content={sb.subhead || sb.headline || "Commercial packaging and art direction case study by H. P. Shivaraj."}
        />
        <link rel="canonical" href={`https://www.sivnco.in${sb.route || ''}`} />
      </Head>

      <Navbar />

      <main
        className="min-h-screen bg-[#0A0906] text-[#F0EDE6] pt-24 pb-20 font-sans selection:bg-[#D4600A] selection:text-[#0A0906]"
        style={{
          '--route-accent': accentColor,
          opacity: 1
        }}
      >
        {/* STORYBOARD BREADCRUMB & TAXONOMY BAR */}
        <div className="max-w-7xl mx-auto px-4 sm:px-8 pt-6 pb-4 border-b border-white/10 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-xs font-mono">
            <Link href="/" className="text-white/60 hover:text-white transition-colors">
              SIVNCO
            </Link>
            <span className="text-white/30">/</span>
            <Link href="/work" className="text-white/60 hover:text-white transition-colors">
              WORK
            </Link>
            <span className="text-white/30">/</span>
            <span className="text-[#D4600A] font-bold">
              {sb.eyebrow ? sb.eyebrow.split('//')[0].trim() : 'FLAGSHIP'}
            </span>
          </div>

          {sb.roleTags && (
            <div className="flex items-center gap-2 flex-wrap">
              {sb.roleTags.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-0.5 border border-white/15 bg-white/[0.04] text-[10px] font-mono tracking-wider text-white/80"
                  style={{ borderRadius: 0 }}
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* HERO PROOF BLOCK: FINISHED WORK FIRST */}
        <section className="max-w-7xl mx-auto px-4 sm:px-8 py-12 sm:py-20 border-b border-white/10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left: Strategic Context & Headline */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/[0.05] border border-white/15 text-[11px] font-mono tracking-widest uppercase text-[#D4600A]">
                <span className="w-2 h-2 inline-block bg-[var(--route-accent,#D4600A)]" />
                <span>{sb.context || "Jus'Amazin Foods & Beverages"}</span>
              </div>

              <h1
                className="text-4xl sm:text-6xl font-light tracking-tight text-[#F0EDE6] leading-[1.05]"
                style={{ fontFamily: 'var(--f-display, "Doto", sans-serif)' }}
              >
                {sb.title}
              </h1>

              <p className="text-lg sm:text-xl text-[#F0EDE6]/80 font-light leading-relaxed">
                {sb.headline}
              </p>

              <p className="text-sm text-[#F0EDE6]/60 leading-relaxed max-w-xl">
                {sb.subhead}
              </p>

              {sb.concreteOutcome && (
                <div className="border-l-2 border-[var(--route-accent,#D4600A)] pl-4 py-2 bg-white/[0.02]">
                  <div className="text-[10px] font-mono uppercase tracking-widest text-[var(--route-accent,#D4600A)] font-bold mb-1">
                    VERIFIED CONCRETE OUTCOME
                  </div>
                  <div className="text-sm font-semibold text-[#F0EDE6]/90">
                    {sb.concreteOutcome}
                  </div>
                </div>
              )}

              <div className="flex flex-wrap items-center gap-4 pt-4">
                <Link
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 bg-[var(--route-accent,#D4600A)] text-[#0A0906] text-xs font-mono font-bold uppercase tracking-wider hover:brightness-110 transition-all cursor-pointer"
                  style={{ borderRadius: 0 }}
                >
                  Download Tailored Resume ↗
                </Link>
                <Link
                  href="/deck"
                  className="px-5 py-2.5 border border-white/20 bg-white/[0.04] text-white text-xs font-mono uppercase tracking-wider hover:bg-white/[0.1] transition-all cursor-pointer"
                  style={{ borderRadius: 0 }}
                >
                  View 24-Slide Deck ↗
                </Link>
              </div>
            </div>

            {/* Right: Finished Work Showcase */}
            <div className="lg:col-span-6">
              <div className="relative border-2 border-white/20 bg-[#12100C] overflow-hidden group">
                {sb.heroVideo ? (
                  <video
                    src={sb.heroVideo}
                    poster={sb.heroPoster || sb.heroImage}
                    controls
                    playsInline
                    preload="metadata"
                    className="w-full aspect-[4/3] object-cover"
                  />
                ) : (
                  <img
                    src={sb.heroImage}
                    alt={sb.heroAlt || sb.title}
                    className="w-full aspect-[4/3] object-cover"
                    loading="eager"
                  />
                )}
                <div className="absolute bottom-0 inset-x-0 bg-[#0A0906]/90 border-t border-white/10 p-3 flex items-center justify-between text-[11px] font-mono text-white/70">
                  <span>FINISHED WORK DELIVERED</span>
                  <span className="text-[var(--route-accent,#D4600A)] font-bold">VERIFIED ON SHELF ✓</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CUSTOM CASE STUDY BODY (Alternating Obsidian & Warm Paper Rhythms) */}
        {children}

        {/* BOTTOM NAVIGATION: PREV / NEXT FLAGSHIP */}
        <section className="max-w-7xl mx-auto px-4 sm:px-8 pt-16 mt-16 border-t border-white/15">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <div className="text-[10px] font-mono tracking-widest uppercase text-white/50 mb-1">
                SIVNCO FLAGSHIP DIRECTORY
              </div>
              <div className="text-xl font-bold" style={{ fontFamily: 'var(--f-display, "Doto", sans-serif)' }}>
                Explore Next Case Study
              </div>
            </div>

            <div className="flex items-center gap-4">
              <Link
                href="/work"
                className="px-4 py-2 border border-white/20 text-xs font-mono uppercase tracking-wider hover:bg-white/10"
                style={{ borderRadius: 0 }}
              >
                All Case Studies
              </Link>
              <Link
                href="/contact"
                className="px-5 py-2 bg-[#D4600A] text-[#0A0906] text-xs font-mono font-bold uppercase tracking-wider hover:brightness-110"
                style={{ borderRadius: 0 }}
              >
                Let’s Talk ↗
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
