import React from 'react';
import { useFamily } from '../../context/FamilyContext';
import { GitBranch } from 'lucide-react';
import { getMemberPhoto } from '../../utils/avatar';

export const BranchView: React.FC = () => {
  const { members, selectedBranch, setSelectedBranch, setSelectedMemberId, lang } = useFamily();

  const branches = [
    { id: 'all', nameEn: 'All Family Branches', nameBn: 'সব শাখা মিলিয়ে' },
    { id: 'Bashir Ahmed Branch', nameEn: 'Bashir Ahmed Branch (Borodada)', nameBn: 'বশির আহমেদ চৌধুরী শাখা (বড় দাদা)' },
    { id: 'Sultan Ahmed Branch', nameEn: 'Sultan Ahmed Branch (Mejodada)', nameBn: 'সুলতান আহমেদ চৌধুরী শাখা (মেজ দাদা)' },
    { id: 'Abdul Maksud Branch', nameEn: 'Abdul Maksud Branch (Sejodada)', nameBn: 'আবদুল মাকসুদ চৌধুরী শাখা (সেজ দাদা)' },
    { id: 'Abdul Odud Branch', nameEn: 'Abdul Odud Branch (Chotodada)', nameBn: 'আবদুল অদুদ চৌধুরী শাখা (ছোট দাদা)' },
    { id: 'Hasmot Lineage (New House)', nameEn: 'Hasmot Ali Branch (New Homestead)', nameBn: 'হাসমত আলী শাখা (নতুন বাড়ি)' },
    { id: 'Ikhtiyar Lineage', nameEn: 'Ikhtiyar Founder Core', nameBn: 'ইখতিয়ার প্রতিষ্ঠাতা শাখা' },
  ];

  const filteredMembers = selectedBranch === 'all'
    ? members
    : members.filter((m) => m.branch === selectedBranch);

  return (
    <div className="bg-[#FAF8F5] border border-[#E8DFC8] rounded-3xl p-4 sm:p-6 shadow-xs space-y-6">
      <div className="flex items-center gap-2 pb-3 border-b border-[#E8DFC8]">
        <GitBranch className="w-5 h-5 text-[#8C6D46]" />
        <h2 className="text-base sm:text-lg font-bold font-serif text-[#2C2A29]">
          {lang === 'bn' ? 'পারিবারিক শাখাভিত্তিক ভিউ (Specific Branch Selector)' : 'Family Branch Tree Explorer'}
        </h2>
      </div>

      <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
        {branches.map((b) => {
          const active = selectedBranch === b.id;
          return (
            <button
              key={b.id}
              onClick={() => setSelectedBranch(b.id)}
              className={`px-4 py-2 rounded-2xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all cursor-pointer ${
                active
                  ? 'bg-[#2E5A44] text-[#F5EFE6] shadow-xs'
                  : 'bg-[#FFFDF9] border border-[#E8DFC8] text-[#5C4033] hover:bg-[#F5EFE6]'
              }`}
            >
              {lang === 'bn' ? b.nameBn : b.nameEn}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
        {filteredMembers.map((m) => (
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
                {m.memberId} • Gen {m.generation}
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

export default BranchView;
