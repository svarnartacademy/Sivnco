import React, { useState } from 'react';
import Link from 'next/link';
import { CAREER_TIMELINE } from '../../lib/portfolioData';

export default function VisualTimeline() {
  const [activePhaseIndex, setActivePhaseIndex] = useState(0);
  const activePhase = CAREER_TIMELINE[activePhaseIndex];

  return (
    <section id="timeline" className="w-full bg-[#F4F0E6] text-[#14120E] py-20 px-4 sm:px-8 border-y-2 border-[#14120E]">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#14120E]/20 mb-12">
          <div>
            <div className="text-[11px] font-mono tracking-widest uppercase text-[#D4600A] font-bold mb-2">
              ■ 03 // CHRONOLOGICAL PROVENANCE · AUG 2023 – NOV 2026
            </div>
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-light tracking-tight text-[#14120E]" style={{ fontFamily: 'var(--f-display, "Doto", sans-serif)' }}>
              Six Phases of System Building.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#14120E]/70 max-w-md font-sans leading-relaxed">
            Every step connected creative judgment with supply chain realities. From replacing external agencies in 60 days to 160,000-unit industrial rotogravure scale.
          </p>
        </div>

        {/* DESKTOP TIMELINE TRACK (hidden on small screens) */}
        <div className="hidden lg:block mb-8">
          <div className="grid grid-cols-6 border-2 border-[#14120E] bg-white divide-x-2 divide-[#14120E]">
            {CAREER_TIMELINE.map((item, idx) => {
              const isSelected = idx === activePhaseIndex;
              return (
                <button
                  key={item.phase}
                  type="button"
                  onClick={() => setActivePhaseIndex(idx)}
                  className={`p-4 text-left transition-all duration-200 cursor-pointer flex flex-col justify-between min-h-[140px] ${
                    isSelected
                      ? 'bg-[#14120E] text-[#F4F0E6]'
                      : 'hover:bg-[#F4F0E6]/60 text-[#14120E]'
                  }`}
                  style={{ borderRadius: 0 }}
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className={`text-xs font-mono font-bold ${isSelected ? 'text-[#D4600A]' : 'text-[#D4600A]'}`}>
                        PHASE {item.phase}
                      </span>
                      {isSelected && <span className="w-2 h-2 bg-[#D4600A]" />}
                    </div>
                    <div className="text-[11px] font-mono tracking-wider uppercase opacity-75 mb-1">
                      {item.window}
                    </div>
                  </div>
                  <div className="text-xs font-bold leading-snug line-clamp-2">
                    {item.title}
                  </div>
                </button>
              );
            })}
          </div>

          {/* ACTIVE DETAIL SPREAD */}
          <div className="border-2 border-t-0 border-[#14120E] bg-white p-8 lg:p-10">
            <div className="grid grid-cols-12 gap-8 items-start">
              {/* Left Column: Metadata & Role */}
              <div className="col-span-12 lg:col-span-4 border-b lg:border-b-0 lg:border-r border-[#14120E]/20 pb-6 lg:pb-0 lg:pr-8">
                <div className="inline-block px-3 py-1 bg-[#D4600A] text-[#F4F0E6] text-[11px] font-mono tracking-widest uppercase font-bold mb-4">
                  PHASE {activePhase.phase} · {activePhase.window}
                </div>
                <h3 className="text-2xl font-bold tracking-tight text-[#14120E] mb-2 leading-tight">
                  {activePhase.title}
                </h3>
                <div className="text-xs font-mono text-[#D4600A] font-semibold mb-6">
                  {activePhase.role}
                </div>
                <Link
                  href={activePhase.linkedRoute}
                  className="inline-flex items-center gap-2 px-4 py-2 border-2 border-[#14120E] text-[#14120E] font-mono text-xs font-bold uppercase tracking-wider hover:bg-[#14120E] hover:text-[#F4F0E6] transition-all"
                  style={{ borderRadius: 0 }}
                >
                  Inspect Case Study ↗
                </Link>
              </div>

              {/* Right Column: Bottleneck, Intervention, Outcome */}
              <div className="col-span-12 lg:col-span-8 grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="border border-[#14120E]/20 p-5 bg-[#F4F0E6]/30">
                  <div className="text-[10px] font-mono tracking-widest uppercase text-[#D4600A] font-bold mb-2">
                    01. OPERATIONAL BOTTLENECK
                  </div>
                  <p className="text-xs sm:text-sm text-[#14120E]/80 leading-relaxed font-sans">
                    {activePhase.bottleneck}
                  </p>
                </div>

                <div className="border border-[#14120E]/20 p-5 bg-[#F4F0E6]/30">
                  <div className="text-[10px] font-mono tracking-widest uppercase text-[#D4600A] font-bold mb-2">
                    02. DESIGN &amp; PRODUCTION INTERVENTION
                  </div>
                  <p className="text-xs sm:text-sm text-[#14120E]/80 leading-relaxed font-sans">
                    {activePhase.intervention}
                  </p>
                </div>

                <div className="border-2 border-[#D4600A] p-5 bg-white">
                  <div className="text-[10px] font-mono tracking-widest uppercase text-[#D4600A] font-bold mb-2">
                    03. VERIFIED QUANTITATIVE OUTCOME
                  </div>
                  <p className="text-xs sm:text-sm text-[#14120E] font-semibold leading-relaxed font-sans">
                    {activePhase.outcome}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* MOBILE VERTICAL ACCORDION SPINE (< 1024px) */}
        <div className="lg:hidden space-y-4">
          {CAREER_TIMELINE.map((item, idx) => {
            const isExpanded = idx === activePhaseIndex;
            return (
              <div key={item.phase} className="border-2 border-[#14120E] bg-white overflow-hidden">
                <button
                  type="button"
                  onClick={() => setActivePhaseIndex(idx)}
                  className="w-full p-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                  style={{ borderRadius: 0 }}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-mono font-bold text-[#D4600A]">
                      PHASE {item.phase}
                    </span>
                    <span className="text-xs font-bold text-[#14120E] line-clamp-1">
                      {item.title}
                    </span>
                  </div>
                  <span className="font-mono text-sm font-bold text-[#14120E]">
                    {isExpanded ? '−' : '+'}
                  </span>
                </button>

                {isExpanded && (
                  <div className="border-t border-[#14120E]/20 p-5 bg-[#F4F0E6]/50 space-y-4">
                    <div className="text-xs font-mono text-[#D4600A] font-bold">
                      {item.role} · {item.window}
                    </div>

                    <div className="border-l-2 border-[#D4600A] pl-3">
                      <div className="text-[10px] font-mono tracking-wider uppercase text-[#14120E]/60 font-bold">
                        Bottleneck
                      </div>
                      <p className="text-xs text-[#14120E]/80 mt-1 leading-relaxed">
                        {item.bottleneck}
                      </p>
                    </div>

                    <div className="border-l-2 border-[#14120E] pl-3">
                      <div className="text-[10px] font-mono tracking-wider uppercase text-[#14120E]/60 font-bold">
                        Intervention
                      </div>
                      <p className="text-xs text-[#14120E]/80 mt-1 leading-relaxed">
                        {item.intervention}
                      </p>
                    </div>

                    <div className="border-2 border-[#D4600A] p-3 bg-white">
                      <div className="text-[10px] font-mono tracking-wider uppercase text-[#D4600A] font-bold">
                        Verified Outcome
                      </div>
                      <p className="text-xs text-[#14120E] font-semibold mt-1">
                        {item.outcome}
                      </p>
                    </div>

                    <Link
                      href={item.linkedRoute}
                      className="inline-block w-full text-center py-2.5 bg-[#14120E] text-[#F4F0E6] text-xs font-mono font-bold uppercase tracking-wider"
                      style={{ borderRadius: 0 }}
                    >
                      Inspect Case Study ↗
                    </Link>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
