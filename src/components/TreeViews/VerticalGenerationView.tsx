import React from 'react';
import { useFamily } from '../../context/FamilyContext';
import { Rows3, User } from 'lucide-react';
import { getMemberPhoto } from '../../utils/avatar';

import { toBengaliOrdinal } from '../../utils/formatters';

export const VerticalGenerationView: React.FC = () => {
  const { members, setSelectedMemberId, lang } = useFamily();

  // Group members by generation
  const generations: number[] = Array.from(new Set<number>(members.map((m) => Number(m.generation)))).sort((a: number, b: number) => a - b);

  const getGenTitle = (gen: number) => {
    switch (gen) {
      case 1:
        return lang === 'bn' ? '১ম প্রজন্ম - প্রতিষ্ঠাতা পুরুষ (Sheikh Ikhtiyar Uddin)' : '1st Gen - Founder Ancestor';
      case 2:
        return lang === 'bn' ? '২য় প্রজন্ম - আদি জমিদারি বিস্তৃতকরণ' : '2nd Gen - Early Heritage Lineage';
      case 3:
        return lang === 'bn' ? '৩য় প্রজন্ম - কামরুদ্দিন মিয়ার রক্তধারা' : '3rd Gen - Kamruddin Miah Branch';
      case 4:
        return lang === 'bn' ? '৪র্থ প্রজন্ম - ফয়েজ মিয়ার মূল শাখা' : '4th Gen - Fayez Miah Lineage';
      case 5:
        return lang === 'bn' ? '৫ম প্রজন্ম - আমাদের ৪ দাদা (বশির, সুলতান, মাকসুদ, অদুদ)' : '5th Gen - The 4 Grandfathers';
      case 6:
        return lang === 'bn' ? '৬ষ্ঠ প্রজন্ম - পিতা, কাকা ও জেঠাবর্গ' : '6th Gen - Uncles & Aunts';
      case 7:
        return lang === 'bn' ? '৭ম প্রজন্ম - সমসাময়িক উত্তরসূরি ও নাতি-নাতনি' : '7th Gen - Present Descendants';
      case 8:
        return lang === 'bn' ? '৮ম প্রজন্ম - নবীন প্রজন্ম ও সন্তানাদি' : '8th Gen - Younger Generation';
      case 9:
        return lang === 'bn' ? '৯ম প্রজন্ম - বর্তমান শিশুবর্গ ও নাতিপুতি' : '9th Gen - Present Children & Grandchildren';
      default:
        return lang === 'bn' ? `${toBengaliOrdinal(gen)} প্রজন্ম` : `Generation ${gen}`;
    }
  };

  return (
    <div className="bg-[#FAF8F5] border border-[#E8DFC8] rounded-3xl p-4 sm:p-6 shadow-xs space-y-8">
      <div className="flex items-center gap-2 pb-3 border-b border-[#E8DFC8]">
        <Rows3 className="w-5 h-5 text-[#8C6D46]" />
        <h2 className="text-base sm:text-lg font-bold font-serif text-[#2C2A29]">
          {lang === 'bn' ? 'উল্লম্ব প্রজন্ম ভিউ (Vertical Generation Bands)' : 'Vertical Generation Hierarchy'}
        </h2>
      </div>

      <div className="space-y-8 relative">
        {generations.map((gen, idx) => {
          const genMembers = members.filter((m) => m.generation === gen);
          return (
            <div key={gen} className="relative">
              {/* Generation Header */}
              <div className="flex items-center gap-3 mb-4">
                <span className="w-9 h-9 rounded-2xl bg-[#2E5A44] text-[#F5EFE6] font-bold text-sm flex items-center justify-center shadow-xs">
                  G{gen}
                </span>
                <div>
                  <h3 className="text-sm sm:text-base font-bold font-serif text-[#2C2A29]">
                    {getGenTitle(Number(gen))}
                  </h3>
                  <p className="text-xs text-[#6B5E52]">
                    {genMembers.length} {lang === 'bn' ? 'জন সদস্য তালিকাভুক্ত' : 'members listed'}
                  </p>
                </div>
              </div>

              {/* Members Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 pl-4 border-l-2 border-[#2E5A44]/30">
                {genMembers.map((m) => (
                  <div
                    key={m.id}
                    onClick={() => setSelectedMemberId(m.id)}
                    className="p-3 bg-[#FFFDF9] border border-[#E8DFC8] hover:border-[#2E5A44] rounded-2xl shadow-2xs hover:shadow-md cursor-pointer transition-all flex items-center gap-3"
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
                      {m.nickname && (
                        <span className="text-[11px] text-[#8C6D46] block truncate">
                          ({m.nickname})
                        </span>
                      )}
                      <span className="text-[10px] text-[#A09385] block truncate">
                        {m.branch}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default VerticalGenerationView;
