import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Seo from '../components/Seo';
import RoleLensBar from '../components/storyboard/RoleLensBar';
import VisualTimeline from '../components/storyboard/VisualTimeline';
import Interactive3DStudio from '../components/3d-pack-studio/Interactive3DStudio';
import {
  PROFILE,
  ROLE_LENSES,
  PROOF_METRICS,
  STORYBOARDS
} from '../lib/portfolioData';

const HERO_SHOWCASE_ITEMS = [
  {
    title: 'Desi Energy Bar',
    tag: 'LIGHTNING BLUE ROTOGRAVURE',
    format: '142 × 154 mm Center-Seal Pouch',
    image: '/images/jusamazin/desi_bar/studio_render_a.jpg',
    href: '/jusamazin/desi-energy-bar'
  },
  {
    title: '30-Second Almond Drink',
    tag: 'ROYAL PURPLE SACHET & CARTON',
    format: '40 × 120 mm Preformed Sachet',
    image: '/images/jusamazin/management/almond_milk.jpg',
    href: '/campaigns#almond-milk'
  },
  {
    title: 'Festive Luxury Gifting',
    tag: 'GOLD FOILED RIGID DRAWER TRAY',
    format: 'Custom E-Flute Rigid Hamper Box',
    image: '/images/jusamazin/gifting/red_ethnic_tray.png',
    href: '/jusamazin/gifting'
  }
];

export default function Home() {
  const router = useRouter();
  const [selectedRole, setSelectedRole] = useState('packaging');
  const [activeSlide, setActiveSlide] = useState(0);

  // Sync role lens with URL query param if present
  useEffect(() => {
    if (router.query.role && ROLE_LENSES[router.query.role]) {
      setSelectedRole(router.query.role);
    }
  }, [router.query.role]);

  // Rotate hero showcase items automatically every 5.5s
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SHOWCASE_ITEMS.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  const handleRoleSelect = (roleId) => {
    setSelectedRole(roleId);
    router.replace({ pathname: '/', query: { role: roleId } }, undefined, { shallow: true });
  };

  const currentLens = ROLE_LENSES[selectedRole] || ROLE_LENSES.packaging;
  const orderedStoryboards = currentLens.storyOrder.map((key) => STORYBOARDS[key]);

  return (
    <>
      <Seo />
      <Head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Doto:wght@100..900&family=Urbanist:ital,wght@0,100..900;1,100..900&display=swap"
          rel="stylesheet"
        />
        <script type="module" src="https://unpkg.com/@google/model-viewer@3.3.0/dist/model-viewer.min.js" />
      </Head>

      <Navbar />

      <main className="min-h-screen bg-[#0A0906] text-[#F0EDE6] selection:bg-[#D4600A] selection:text-[#0A0906] font-sans">
        {/* ======================================================= */}
        {/* SECTION 01 — ROLE-ADAPTIVE HERO (#sx-top)                */}
        {/* ======================================================= */}
        <section
          id="sx-top"
          className="relative min-h-[92vh] flex flex-col justify-between pt-24 pb-12 px-4 sm:px-8 max-w-7xl mx-auto border-b border-white/15"
        >
          {/* Top Metadata Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-6 border-b border-white/10 text-[11px] font-mono tracking-widest uppercase text-[#F0EDE6]/60">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-[#D4600A] inline-block animate-pulse" />
              <span className="text-[#F0EDE6] font-bold">H. P. SHIVARAJ</span>
              <span className="text-white/30">|</span>
              <span>MANAGER – COMMUNICATION DESIGN</span>
            </div>
            <div>BENGALURU, IN · B.V.A. GOLD MEDALIST (CAVA)</div>
          </div>

          {/* Main 2-Column Hero Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center py-8 lg:py-12">
            {/* Left Column (55%): Typographic Control Block */}
            <div className="lg:col-span-7 space-y-6">
              {/* Role-Lens Bar */}
              <RoleLensBar activeRole={selectedRole} onSelectRole={handleRoleSelect} />

              <div>
                <h1
                  className="text-4xl sm:text-6xl lg:text-7xl font-light tracking-tight text-[#F0EDE6] leading-[1.05]"
                  style={{ fontFamily: 'var(--f-display, "Doto", sans-serif)' }}
                >
                  {currentLens.headline}
                </h1>
                <p className="mt-4 text-base sm:text-xl text-[#F0EDE6]/75 font-light leading-relaxed max-w-2xl">
                  {currentLens.subhead}
                </p>
              </div>

              {/* Verified Scope Strip */}
              <div className="p-3.5 border border-white/15 bg-white/[0.02] text-xs font-mono text-[#F0EDE6]/80 flex flex-wrap items-center gap-x-4 gap-y-1">
                <span className="text-[#D4600A] font-bold">SCOPE:</span>
                <span>15+ Product Families</span>
                <span className="text-white/30">·</span>
                <span>85+ Commercial SKUs</span>
                <span className="text-white/30">·</span>
                <span>277 Print-Ready Masters</span>
                <span className="text-white/30">·</span>
                <span>8 Structural Formats</span>
              </div>

              {/* CTAs */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href={currentLens.resumeFile}
                  download
                  className="px-6 py-3 bg-[#D4600A] text-[#0A0906] font-mono text-xs font-bold uppercase tracking-wider hover:brightness-110 transition-all shadow-[0_0_24px_rgba(212,96,10,0.4)] cursor-pointer"
                  style={{ borderRadius: 0 }}
                >
                  Download Tailored Resume PDF ↗
                </a>

                <Link
                  href={`/deck?role=${selectedRole}`}
                  className="px-6 py-3 border border-white/20 bg-white/[0.04] text-white font-mono text-xs uppercase tracking-wider hover:bg-white/10 hover:border-white/40 transition-all cursor-pointer"
                  style={{ borderRadius: 0 }}
                >
                  View 24-Slide Portfolio Deck ↗
                </Link>

                <Link
                  href="/contact"
                  className="px-5 py-3 border border-white/10 text-white/70 font-mono text-xs uppercase tracking-wider hover:text-white transition-colors"
                >
                  Contact Shiv →
                </Link>
              </div>
            </div>

            {/* Right Column (45%): Live 3-Pack Visual Showcase */}
            <div className="lg:col-span-5">
              <div className="border-2 border-white/20 bg-[#12100C] p-3 sm:p-4 relative">
                {/* Visual Header */}
                <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/10 text-[10px] font-mono tracking-wider text-white/60">
                  <span className="text-[#D4600A] font-bold">
                    OBJECT 0{activeSlide + 1} // THREE-PACK CYCLE
                  </span>
                  <span>TAP TO INSPECT</span>
                </div>

                {/* Main Showcase Image */}
                <Link
                  href={HERO_SHOWCASE_ITEMS[activeSlide].href}
                  className="block relative aspect-[4/3] bg-black overflow-hidden group cursor-pointer"
                >
                  <img
                    src={HERO_SHOWCASE_ITEMS[activeSlide].image}
                    alt={HERO_SHOWCASE_ITEMS[activeSlide].title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent flex flex-col justify-end p-4">
                    <span className="text-[10px] font-mono text-[#D4600A] font-bold tracking-wider uppercase mb-0.5">
                      {HERO_SHOWCASE_ITEMS[activeSlide].tag}
                    </span>
                    <h3 className="text-xl font-bold text-white leading-tight">
                      {HERO_SHOWCASE_ITEMS[activeSlide].title} ↗
                    </h3>
                    <span className="text-[11px] font-mono text-white/60">
                      {HERO_SHOWCASE_ITEMS[activeSlide].format}
                    </span>
                  </div>
                </Link>

                {/* Showcase Switcher Pills */}
                <div className="grid grid-cols-3 gap-2 mt-3 pt-3 border-t border-white/10">
                  {HERO_SHOWCASE_ITEMS.map((item, idx) => (
                    <button
                      key={item.title}
                      type="button"
                      onClick={() => setActiveSlide(idx)}
                      className={`p-2 text-left text-[10px] font-mono tracking-wider uppercase border transition-all cursor-pointer ${
                        idx === activeSlide
                          ? 'border-[#D4600A] bg-[#D4600A]/15 text-white font-bold'
                          : 'border-white/10 text-white/50 hover:text-white hover:border-white/30'
                      }`}
                      style={{ borderRadius: 0 }}
                    >
                      <div className="line-clamp-1">{item.title}</div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Subhead / Navigation Waypoints */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/10 text-[11px] font-mono text-white/60">
            <span>ORDER IN THE SYSTEM · CHAOS IN THE SKETCHBOOK</span>
            <div className="flex items-center gap-6">
              <a href="#work" className="hover:text-[#D4600A] transition-colors">
                SELECTED STORYBOARDS ↓
              </a>
              <a href="#timeline" className="hover:text-[#D4600A] transition-colors">
                CAREER TIMELINE ↓
              </a>
              <a href="#3d-pack-studio" className="hover:text-[#D4600A] transition-colors">
                3D PACK STUDIO ↓
              </a>
            </div>
          </div>
        </section>

        {/* ======================================================= */}
        {/* PROOF TICKER / 4-CELL BRUTALIST COUNTER BAR              */}
        {/* ======================================================= */}
        <section className="border-b-2 border-white/20 bg-[#12100C]">
          <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/15">
            {PROOF_METRICS.map((metric) => (
              <div key={metric.label} className="p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <div
                    className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#D4600A] tracking-tight mb-1"
                    style={{ fontFamily: 'var(--f-display, "Doto", sans-serif)' }}
                  >
                    {metric.num}
                  </div>
                  <div className="text-xs font-mono tracking-wider uppercase text-white font-bold">
                    {metric.label}
                  </div>
                </div>
                <div className="text-[11px] text-white/60 font-sans mt-3 leading-relaxed">
                  {metric.detail}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ======================================================= */}
        {/* SECTION 02 — SELECTED STORYBOARDS GRID (#work)           */}
        {/* ======================================================= */}
        <section id="work" className="py-20 px-4 sm:px-8 max-w-7xl mx-auto border-b border-white/15">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-white/10 mb-12">
            <div>
              <div className="text-[11px] font-mono tracking-widest uppercase text-[#D4600A] font-bold mb-2">
                ■ 02 // SELECTED HIGH-CONVICTION STORYBOARDS
              </div>
              <h2
                className="text-3xl sm:text-5xl font-light tracking-tight text-[#F0EDE6]"
                style={{ fontFamily: 'var(--f-display, "Doto", sans-serif)' }}
              >
                Tailored for {currentLens.label}.
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#F0EDE6]/70 max-w-md font-sans leading-relaxed">
              Ordered dynamically based on your chosen Role Lens. Each card links directly to deep-dive dielines, rejection boards, and verified production proof.
            </p>
          </div>

          {/* Dynamic 5-Card Editorial Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            {orderedStoryboards.map((sb, idx) => {
              // Asymmetric grid layout: first card is large billboard, subsequent cards form editorial rhythm
              const isLarge = idx === 0 || idx === 3;
              const colSpan = isLarge ? 'md:col-span-7' : 'md:col-span-5';

              return (
                <div
                  key={sb.id}
                  className={`${colSpan} border-2 border-white/15 bg-[#12100C] p-6 sm:p-8 flex flex-col justify-between group hover:border-[#D4600A] transition-all duration-300`}
                >
                  <div>
                    {/* Card Meta Header */}
                    <div className="flex items-center justify-between pb-3 border-b border-white/10 text-[10px] font-mono text-white/60 mb-4">
                      <span className="text-[#D4600A] font-bold">
                        STORYBOARD 0{idx + 1}
                      </span>
                      <span>{sb.timeframe}</span>
                    </div>

                    {/* Role Tags */}
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {sb.roleTags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 border border-white/10 bg-white/[0.03] text-[9px] font-mono tracking-wider text-white/70"
                          style={{ borderRadius: 0 }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* 4:3 Finished Work Visual */}
                    <Link href={sb.route} className="block relative aspect-[4/3] bg-black overflow-hidden mb-5 border border-white/10">
                      <img
                        src={sb.heroImage || sb.heroPoster}
                        alt={sb.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                      <div className="absolute top-2 right-2 px-2 py-1 bg-black/80 text-[10px] font-mono text-[#D4600A] font-bold border border-white/10">
                        FINISHED WORK FIRST
                      </div>
                    </Link>

                    {/* Title & Headline */}
                    <h3
                      className="text-xl sm:text-2xl font-bold text-white mb-2 leading-tight group-hover:text-[#D4600A] transition-colors"
                      style={{ fontFamily: 'var(--f-display, "Doto", sans-serif)' }}
                    >
                      <Link href={sb.route}>{sb.title} ↗</Link>
                    </h3>

                    <p className="text-xs sm:text-sm text-white/75 font-sans leading-relaxed mb-4">
                      {sb.headline}
                    </p>
                  </div>

                  {/* Concrete Outcome Footer */}
                  <div className="border-t border-white/10 pt-4 mt-2">
                    <div className="text-[10px] font-mono uppercase tracking-widest text-[#D4600A] font-bold mb-1">
                      VERIFIED CONCRETE IMPACT
                    </div>
                    <div className="text-xs text-white/90 font-medium font-sans">
                      {sb.concreteOutcome}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* ======================================================= */}
        {/* SECTION 03 — INTERACTIVE CAREER TIMELINE (#timeline)     */}
        {/* ======================================================= */}
        <VisualTimeline />

        {/* ======================================================= */}
        {/* SECTION 04 — INTERACTIVE 3D PACK STUDIO (#3d-pack-studio)*/}
        {/* ======================================================= */}
        <Interactive3DStudio />

        {/* ======================================================= */}
        {/* SECTION 05 — ABOUT, CREDENTIALS & SCHEDULE TRANSPARENCY   */}
        {/* ======================================================= */}
        <section id="about" className="py-20 px-4 sm:px-8 max-w-7xl mx-auto border-t border-white/15">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Fine Art Pedigree & Credentials */}
            <div className="lg:col-span-6 space-y-6">
              <div className="text-[11px] font-mono tracking-widest uppercase text-[#D4600A] font-bold">
                ■ 05 // PEDIGREE &amp; EMPLOYMENT PROGRESSION
              </div>

              <h2
                className="text-3xl sm:text-5xl font-light tracking-tight text-[#F0EDE6]"
                style={{ fontFamily: 'var(--f-display, "Doto", sans-serif)' }}
              >
                Commercial Speed, Grounded in Classical Observation.
              </h2>

              <p className="text-sm sm:text-base text-white/80 leading-relaxed font-sans">
                Graduated as <strong>University Gold Medalist &amp; First Rank Topper</strong> in <strong>Bachelor of Visual Arts (B.V.A.), Applied Art</strong> from Chamarajendra Academy of Visual Arts (CAVA), University of Mysore (2019–2023).
              </p>

              {/* Exact Employment History */}
              <div className="border-2 border-white/15 bg-[#12100C] p-6 space-y-4">
                <div className="text-xs font-mono uppercase tracking-wider text-[#D4600A] font-bold pb-2 border-b border-white/10">
                  CONFIRMED CORPORATE EMPLOYMENT
                </div>

                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-white">Manager – Communication Design</span>
                    <span className="text-xs font-mono text-[#D4600A]">Dec 2024 – Present</span>
                  </div>
                  <div className="text-xs text-white/60">Jus'Amazin Foods &amp; Beverages, Bengaluru</div>
                </div>

                <div className="pt-2 border-t border-white/10">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-white">Visual Communicator / Packaging Designer</span>
                    <span className="text-xs font-mono text-white/50">Aug 2023 – Nov 2024</span>
                  </div>
                  <div className="text-xs text-white/60">Jus'Amazin Foods &amp; Beverages, Bengaluru</div>
                </div>

                <div className="pt-2 border-t border-white/10">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-white">Graphic Designer (Remote Contract)</span>
                    <span className="text-xs font-mono text-white/50">Nov 2022 – Nov 2023</span>
                  </div>
                  <div className="text-xs text-white/60">Refresh Kid LLC, US Remote</div>
                </div>
              </div>
            </div>

            {/* Right: Mandatory Schedule Transparency Tags */}
            <div id="svarnart" className="lg:col-span-6 space-y-6">
              <div className="text-[11px] font-mono tracking-widest uppercase text-[#D4600A] font-bold">
                ■ SCHEDULE TRANSPARENCY // ZERO MOONLIGHTING AMBIGUITY
              </div>

              <div className="border-2 border-[#D4600A] bg-[#12100C] p-6 space-y-6">
                <div>
                  <div className="inline-block px-2 py-0.5 bg-[#D4600A] text-[#0A0906] text-[10px] font-mono font-bold uppercase mb-2">
                    SUNDAYS &amp; HOLIDAYS ONLY
                  </div>
                  <h3 className="text-lg font-bold text-white">SIVNCO Studio (2025 – Present)</h3>
                  <p className="text-xs text-white/70 mt-1 leading-relaxed font-sans">
                    {PROFILE.scheduleTags.studio}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10">
                  <div className="inline-block px-2 py-0.5 bg-[#D4600A] text-[#0A0906] text-[10px] font-mono font-bold uppercase mb-2">
                    SUNDAYS &amp; POST-6 PM EVENINGS
                  </div>
                  <h3 className="text-lg font-bold text-white">SVARNART Academy (Jan 2026 – Present)</h3>
                  <p className="text-xs text-white/70 mt-1 leading-relaxed font-sans">
                    {PROFILE.scheduleTags.svarnart}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10">
                  <div className="inline-block px-2 py-0.5 bg-white/10 text-white text-[10px] font-mono font-bold uppercase mb-2">
                    PAST PART-TIME PARTNERSHIP
                  </div>
                  <h3 className="text-lg font-bold text-white">Openhouse Technologies (Apr 2025 – Apr 2026)</h3>
                  <p className="text-xs text-white/70 mt-1 leading-relaxed font-sans">
                    {PROFILE.scheduleTags.openhouse}
                  </p>
                </div>
              </div>

              <div className="p-4 border border-white/15 bg-white/[0.02] text-xs font-mono text-white/70 flex items-center justify-between">
                <span>Direct Inquiries: {PROFILE.email}</span>
                <span className="text-[#D4600A] font-bold">Bangalore, India</span>
              </div>
            </div>
          </div>
        </section>

        {/* ======================================================= */}
        {/* SECTION 06 — CONTACT & INQUIRY FORM                      */}
        {/* ======================================================= */}
        <section id="contact" className="py-20 px-4 sm:px-8 max-w-7xl mx-auto border-t border-white/15">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-4">
              <div className="text-[11px] font-mono tracking-widest uppercase text-[#D4600A] font-bold">
                ■ 06 // DIRECT COORDINATES
              </div>
              <h2
                className="text-3xl sm:text-5xl font-light tracking-tight text-[#F0EDE6]"
                style={{ fontFamily: 'var(--f-display, "Doto", sans-serif)' }}
              >
                Let’s talk about the work.
              </h2>
              <p className="text-sm text-white/75 font-sans leading-relaxed">
                Currently open for <strong>Brand &amp; Packaging Design Lead</strong> and <strong>Art Director</strong> opportunities in Bengaluru, remote, or selective advisory engagements.
              </p>
              <div className="pt-4 space-y-2 text-xs font-mono">
                <div>
                  <span className="text-white/50">EMAIL: </span>
                  <a href={`mailto:${PROFILE.email}`} className="text-[#D4600A] hover:underline font-bold">
                    {PROFILE.email}
                  </a>
                </div>
                <div>
                  <span className="text-white/50">PHONE: </span>
                  <a href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`} className="text-white/80 hover:text-white">
                    {PROFILE.phone}
                  </a>
                </div>
                <div>
                  <span className="text-white/50">LINKEDIN: </span>
                  <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className="text-white/80 hover:text-white underline">
                    linkedin.com/in/shivaraj-designer
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 border-2 border-white/15 bg-[#12100C] p-6 sm:p-8">
              <form
                name="contact"
                method="POST"
                action="/"
                data-netlify="true"
                data-netlify-honeypot="bot-field"
                className="space-y-4"
              >
                <input type="hidden" name="form-name" value="contact" />
                <p className="hidden">
                  <label>
                    Don’t fill this out if you're human: <input name="bot-field" />
                  </label>
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-mono tracking-wider uppercase text-white/70 mb-1">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="Jane Doe"
                      className="w-full bg-[#0A0906] border border-white/20 p-3 text-sm text-white focus:border-[#D4600A] focus:outline-none"
                      style={{ borderRadius: 0 }}
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-mono tracking-wider uppercase text-white/70 mb-1">
                      Your Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="jane@company.com"
                      className="w-full bg-[#0A0906] border border-white/20 p-3 text-sm text-white focus:border-[#D4600A] focus:outline-none"
                      style={{ borderRadius: 0 }}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-mono tracking-wider uppercase text-white/70 mb-1">
                    Role or Brief Scope
                  </label>
                  <input
                    type="text"
                    name="scope"
                    placeholder="e.g. Art Director Role / Packaging Redesign"
                    className="w-full bg-[#0A0906] border border-white/20 p-3 text-sm text-white focus:border-[#D4600A] focus:outline-none"
                    style={{ borderRadius: 0 }}
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-mono tracking-wider uppercase text-white/70 mb-1">
                    Message *
                  </label>
                  <textarea
                    name="message"
                    rows={4}
                    required
                    placeholder="Tell me about the challenge or role..."
                    className="w-full bg-[#0A0906] border border-white/20 p-3 text-sm text-white focus:border-[#D4600A] focus:outline-none resize-none"
                    style={{ borderRadius: 0 }}
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 bg-[#D4600A] text-[#0A0906] font-mono text-xs font-bold uppercase tracking-wider hover:brightness-110 transition-all cursor-pointer"
                  style={{ borderRadius: 0 }}
                >
                  Send Inquiry ↗
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
