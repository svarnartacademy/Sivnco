import React from 'react';
import { ROLE_LENSES } from '../../lib/portfolioData';

export default function RoleLensBar({ activeRole, onSelectRole, className = '' }) {
  const roles = Object.values(ROLE_LENSES);

  return (
    <div className={`w-full flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 border border-white/20 bg-[#0A0906] p-1.5 ${className}`}>
      <div className="flex items-center gap-2 px-3 py-1 text-[11px] font-mono tracking-widest uppercase text-[#D4600A]">
        <span className="w-2 h-2 bg-[#D4600A] inline-block" />
        <span className="text-[#F0EDE6]/80 font-bold">ROLE LENS:</span>
      </div>

      <div className="grid grid-cols-3 gap-1 flex-1 sm:max-w-xl">
        {roles.map((r) => {
          const isActive = r.id === activeRole;
          return (
            <button
              key={r.id}
              type="button"
              onClick={() => onSelectRole(r.id)}
              className={`px-3 py-2 text-center text-xs font-mono tracking-wider uppercase transition-all duration-200 cursor-pointer border ${
                isActive
                  ? 'bg-[#D4600A] text-[#0A0906] font-extrabold border-[#D4600A] shadow-[0_0_18px_rgba(212,96,10,0.45)]'
                  : 'bg-white/[0.03] text-[#F0EDE6]/75 border-white/10 hover:border-white/40 hover:text-white hover:bg-white/[0.08]'
              }`}
              style={{ borderRadius: 0 }}
            >
              [ {r.label} ]
            </button>
          );
        })}
      </div>
    </div>
  );
}
