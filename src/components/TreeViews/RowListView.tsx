import React from 'react';
import { useFamily } from '../../context/FamilyContext';
import { List, MapPin, Briefcase, Phone, ChevronRight } from 'lucide-react';
import { getMemberPhoto } from '../../utils/avatar';

export const RowListView: React.FC = () => {
  const { getFilteredMembers, setSelectedMemberId, lang } = useFamily();
  const members = getFilteredMembers();

  return (
    <div className="bg-[#FAF8F5] border border-[#E8DFC8] rounded-3xl p-4 sm:p-6 shadow-xs space-y-4">
      <div className="flex items-center justify-between pb-3 border-b border-[#E8DFC8]">
        <div className="flex items-center gap-2">
          <List className="w-5 h-5 text-[#8C6D46]" />
          <h2 className="text-base sm:text-lg font-bold font-serif text-[#2C2A29]">
            {lang === 'bn' ? 'সহজ তালিকা ভিউ (Elderly & Mobile Friendly List)' : 'Family Directory List'}
          </h2>
        </div>
        <span className="text-xs font-semibold text-[#8C6D46] bg-[#FFFDF9] px-3 py-1 rounded-full border border-[#E8DFC8]">
          {members.length} {lang === 'bn' ? 'জন সদস্য' : 'members'}
        </span>
      </div>

      <div className="divide-y divide-[#E8DFC8]/60 bg-[#FFFDF9] border border-[#E8DFC8] rounded-2xl overflow-hidden shadow-2xs">
        {members.length === 0 ? (
          <div className="p-8 text-center text-[#6B5E52] text-sm">
            {lang === 'bn' ? 'কোনো পারিবারিক সদস্য পাওয়া যায়নি।' : 'No family members found.'}
          </div>
        ) : (
          members.map((m) => {
            const isDeceased = m.livingStatus === 'deceased';
            return (
              <div
                key={m.id}
                onClick={() => setSelectedMemberId(m.id)}
                className="p-3.5 sm:p-4 hover:bg-[#F5EFE6]/60 transition-colors cursor-pointer flex items-center justify-between gap-3 sm:gap-4 group"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <img
                    src={getMemberPhoto(m.photo, m.gender, m.nameEn)}
                    alt={m.nameEn}
                    className="w-12 h-12 sm:w-14 sm:h-14 rounded-full object-cover border-2 border-[#E8DFC8] shrink-0"
                  />
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="text-sm sm:text-base font-bold font-serif text-[#2C2A29] group-hover:text-[#2E5A44] transition-colors">
                        {lang === 'bn' ? m.nameBn : m.nameEn}
                      </h3>
                      {m.nickname && (
                        <span className="text-xs text-[#8C6D46] font-medium">
                          ({lang === 'bn' ? m.nicknameBn || m.nickname : m.nickname})
                        </span>
                      )}
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#E8F0EA] text-[#2E5A44] border border-[#2E5A44]/20">
                        {m.memberId}
                      </span>
                    </div>

                    <div className="flex items-center gap-x-4 gap-y-1 flex-wrap text-xs text-[#6B5E52] mt-1">
                      <span className="font-medium text-[#8C6D46]">
                        {lang === 'bn' ? `প্রজন্ম ${m.generation}` : `Gen ${m.generation}`} • {m.branch}
                      </span>
                      {m.profession && (
                        <span className="flex items-center gap-1">
                          <Briefcase className="w-3 h-3 text-[#8C6D46]" />
                          <span>{lang === 'bn' ? m.professionBn || m.profession : m.profession}</span>
                        </span>
                      )}
                      {m.currentLocation && (
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-[#8C6D46]" />
                          <span>{lang === 'bn' ? m.currentLocationBn || m.currentLocation : m.currentLocation}</span>
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <span
                    className={`text-xs px-2.5 py-1 rounded-full font-semibold ${
                      isDeceased ? 'bg-[#5C4033]/10 text-[#5C4033]' : 'bg-emerald-100 text-emerald-800'
                    }`}
                  >
                    {isDeceased
                      ? lang === 'bn'
                        ? 'মরহুম'
                        : 'Deceased'
                      : lang === 'bn'
                      ? 'জীবিত'
                      : 'Living'}
                  </span>
                  <ChevronRight className="w-5 h-5 text-[#A09385] group-hover:text-[#2E5A44] group-hover:translate-x-0.5 transition-all" />
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default RowListView;
