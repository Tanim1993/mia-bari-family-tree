import React, { useState } from 'react';
import { useFamily } from '../../context/FamilyContext';
import { Layers } from 'lucide-react';
import { getMemberPhoto } from '../../utils/avatar';

import { toBengaliOrdinal } from '../../utils/formatters';

export const GenerationView: React.FC = () => {
  const { members, setSelectedMemberId, lang } = useFamily();
  const [activeGen, setActiveGen] = useState<number>(5);

  const generations: number[] = Array.from(new Set<number>(members.map((m) => Number(m.generation)))).sort((a: number, b: number) => a - b);
  const currentGen = generations.includes(activeGen) ? activeGen : (generations[0] || 1);
  const genMembers = members.filter((m) => m.generation === currentGen);

  return (
    <div className="bg-[#FAF8F5] border border-[#E8DFC8] rounded-3xl p-4 sm:p-6 shadow-xs space-y-6">
      <div className="flex items-center gap-2 pb-3 border-b border-[#E8DFC8]">
        <Layers className="w-5 h-5 text-[#8C6D46]" />
        <h2 className="text-base sm:text-lg font-bold font-serif text-[#2C2A29]">
          {lang === 'bn' ? 'প্রজন্ম গ্রুপ ভিউ (Generation Group Explorer)' : 'Generation Group Explorer'}
        </h2>
      </div>

      {/* Generation Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
        {generations.map((gen) => {
          const active = activeGen === gen;
          const count = members.filter((m) => m.generation === gen).length;
          return (
            <button
              key={gen}
              onClick={() => setActiveGen(gen)}
              className={`px-4 py-2 rounded-2xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all cursor-pointer flex items-center gap-2 ${
                active
                  ? 'bg-[#2E5A44] text-[#F5EFE6] shadow-xs'
                  : 'bg-[#FFFDF9] border border-[#E8DFC8] text-[#5C4033] hover:bg-[#F5EFE6]'
              }`}
            >
              <span>{lang === 'bn' ? `${toBengaliOrdinal(gen)} প্রজন্ম` : `Gen ${gen}`}</span>
              <span
                className={`px-2 py-0.5 rounded-full text-[10px] ${
                  active ? 'bg-[#F5EFE6] text-[#2E5A44]' : 'bg-[#E8DFC8]/60 text-[#5C4033]'
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
        {genMembers.map((m) => (
          <div
            key={m.id}
            onClick={() => setSelectedMemberId(m.id)}
            className="p-4 bg-[#FFFDF9] border border-[#E8DFC8] hover:border-[#2E5A44] rounded-2xl shadow-2xs hover:shadow-md cursor-pointer transition-all flex items-center gap-3"
          >
            <img
              src={getMemberPhoto(m.photo, m.gender, m.nameEn)}
              alt={m.nameEn}
              className="w-12 h-12 rounded-full object-cover border border-[#E8DFC8]"
            />
            <div className="min-w-0 flex-1">
              <h4 className="text-xs font-bold font-serif text-[#2C2A29] truncate">
                {lang === 'bn' ? m.nameBn : m.nameEn}
              </h4>
              <span className="text-[11px] text-[#8C6D46] block truncate">
                {m.memberId} • {m.branch}
              </span>
              <span className="text-[10px] text-[#6B5E52] block truncate">
                {m.profession || m.currentLocation}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GenerationView;
