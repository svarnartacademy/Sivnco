import React, { useState } from 'react';

export default function RejectionBoard({
  title = 'Why We Killed Three Safe Directions',
  subtitle = 'Every rejected iteration sharpens the shelf hypothesis.',
  rejections = [
    {
      num: '01',
      direction: 'Bold Tech / High-Performance',
      visualSignal: 'Electric neons, carbon fiber textures & synthetic energy cues',
      whyKilled: 'Felt like a medicinal bodybuilding supplement. Intimidated mothers and children seeking an authentic whole-ingredient snack in neighborhood provision stores.',
      lesson: 'Health snacking in India requires cultural warmth, not cold laboratory aggression.'
    },
    {
      num: '02',
      direction: 'Minimal White / Nordic Organic',
      visualSignal: 'Ultra-clean Swiss sans-serif on flat sterile white background',
      whyKilled: 'Completely washed out under Bengaluru supermarket halogen tubes and blended invisibly into paper grocery shelf edges from 5 meters away.',
      lesson: 'White space in Western grocery looks premium; white space under Indian retail lighting looks unfinished.'
    },
    {
      num: '03',
      direction: 'Literal Ingredient Photography',
      visualSignal: 'Photographic cut-outs of crushed peanuts, jaggery and sesame',
      whyKilled: 'Jaggery and sesame paste looked dark, viscous and unappetizing when rendered photographically without heavy artificial food styling.',
      lesson: 'Illustration conveys flavor memory and warmth far more authentically than retouched food photography.'
    }
  ],
  proofImage = '/images/jusamazin/desi_bar/desktop-05-rejections-white.png',
  className = ''
}) {
  const [activeCard, setActiveCard] = useState(null);

  return (
    <div className={`w-full ${className}`}>
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <div className="text-[10px] font-mono tracking-widest uppercase text-[#D4600A] font-bold mb-1">
            ■ REJECTION BOARD // STRATEGIC DISCIPLINE OF REJECTION
          </div>
          <h3 className="text-2xl sm:text-4xl font-bold tracking-tight text-[#14120E]" style={{ fontFamily: 'var(--f-display, "Doto", sans-serif)' }}>
            {title}
          </h3>
        </div>
        <p className="text-xs sm:text-sm text-[#14120E]/70 max-w-md font-sans">
          {subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {rejections.map((item, idx) => {
          const isExpanded = activeCard === idx;
          return (
            <div
              key={item.num}
              onClick={() => setActiveCard(isExpanded ? null : idx)}
              className={`border-2 transition-all duration-300 p-6 flex flex-col justify-between cursor-pointer select-none relative overflow-hidden ${
                isExpanded
                  ? 'border-[#D4600A] bg-white shadow-xl'
                  : 'border-[#14120E]/20 bg-[#F4F0E6]/50 hover:border-[#14120E] hover:bg-white'
              }`}
              style={{ borderRadius: 0 }}
            >
              <div>
                <div className="flex items-center justify-between pb-3 border-b border-[#14120E]/15 mb-4">
                  <span className="text-xs font-mono font-extrabold text-[#D4600A]">
                    DIRECTION {item.num}
                  </span>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-red-600 font-bold px-2 py-0.5 bg-red-100 border border-red-200">
                    KILLED IN SHELF TEST
                  </span>
                </div>

                <h4 className="text-lg font-bold text-[#14120E] mb-2 leading-snug">
                  {item.direction}
                </h4>

                <div className="text-xs text-[#14120E]/60 italic mb-4 font-sans">
                  "{item.visualSignal}"
                </div>

                <div className="border-l-2 border-red-500 pl-3 py-1 mb-4 bg-red-50/40">
                  <div className="text-[10px] font-mono uppercase tracking-wider text-red-700 font-bold mb-1">
                    Shelf-Test Failure Reason:
                  </div>
                  <p className="text-xs text-[#14120E]/85 leading-relaxed font-sans">
                    {item.whyKilled}
                  </p>
                </div>
              </div>

              <div className="border-t border-[#14120E]/15 pt-3">
                <div className="text-[10px] font-mono uppercase tracking-wider text-[#D4600A] font-bold">
                  Strategic Takeaway:
                </div>
                <p className="text-xs font-semibold text-[#14120E] mt-1 font-sans">
                  {item.lesson}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {proofImage && (
        <div className="mt-8 border-2 border-[#14120E] overflow-hidden bg-black">
          <div className="p-3 bg-[#14120E] text-[#F4F0E6] text-[10px] font-mono tracking-widest uppercase flex items-center justify-between">
            <span>ARCHIVED EXPLORATION SPREAD // JUS'AMAZIN RETROSPECTIVE</span>
            <span className="text-[#D4600A]">EVIDENCE RECORD ✓</span>
          </div>
          <img
            src={proofImage}
            alt="Rejection board explorations"
            className="w-full h-auto object-cover opacity-90 hover:opacity-100 transition-opacity"
            loading="lazy"
          />
        </div>
      )}
    </div>
  );
}
