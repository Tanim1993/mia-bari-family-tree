import React from 'react';
import { useFamily } from '../../context/FamilyContext';
import { FamilyMember } from '../../types/family';
import { MoveRight, ChevronRight } from 'lucide-react';
import { getMemberPhoto } from '../../utils/avatar';

interface Props {}

export const HorizontalTreeView: React.FC<Props> = () => {
  const { members, setSelectedMemberId, lang } = useFamily();

  // Root members
  const rootMembers = members.filter((m) => m.generation === 1 || (!m.fatherId && !m.motherId));

  const renderHorizontalNode = (member: FamilyMember) => {
    const children = members.filter((m) => {
      if (m.fatherId === member.id || m.motherId === member.id || member.childrenIds.includes(m.id)) return true;
      if (member.memberId) {
        if (m.fatherId && m.fatherId.toLowerCase() === member.memberId.toLowerCase()) return true;
        if (m.motherId && m.motherId.toLowerCase() === member.memberId.toLowerCase()) return true;
        if (m.memberId && member.childrenIds.some((c) => c.toLowerCase() === m.memberId!.toLowerCase())) return true;
      }
      return false;
    });

    return (
      <div key={member.id} className="flex items-center gap-4 my-2">
        {/* Node */}
        <div
          onClick={() => setSelectedMemberId(member.id)}
          className="w-52 p-3 rounded-2xl bg-[#FFFDF9] border border-[#E8DFC8] shadow-2xs hover:shadow-md cursor-pointer transition-all flex items-center gap-3 shrink-0 hover:border-[#2E5A44]"
        >
          <img
            src={getMemberPhoto(member.photo, member.gender, member.nameEn)}
            alt={member.nameEn}
            className="w-11 h-11 rounded-full object-cover border border-[#E8DFC8]"
          />
          <div className="min-w-0 flex-1">
            <h4 className="text-xs font-bold text-[#2C2A29] truncate font-serif">
              {lang === 'bn' ? member.nameBn : member.nameEn}
            </h4>
            <span className="text-[10px] text-[#8C6D46] block truncate">
              {member.memberId} • Gen {member.generation}
            </span>
            <span className="text-[10px] text-[#6B5E52] block truncate">
              {member.profession || member.branch}
            </span>
          </div>
        </div>

        {/* Children connector & list */}
        {children.length > 0 && (
          <div className="flex items-center gap-3">
            <div className="w-6 h-0.5 bg-[#8C6D46]/40"></div>
            <div className="flex flex-col border-l-2 border-[#8C6D46]/30 pl-4 space-y-2">
              {children.map((child) => renderHorizontalNode(child))}
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="bg-[#FAF8F5] border border-[#E8DFC8] rounded-3xl p-4 sm:p-6 shadow-xs overflow-x-auto no-scrollbar">
      <div className="flex items-center gap-2 mb-4 pb-3 border-b border-[#E8DFC8]">
        <MoveRight className="w-5 h-5 text-[#8C6D46]" />
        <h2 className="text-base sm:text-lg font-bold font-serif text-[#2C2A29]">
          {lang === 'bn' ? 'পাশাপাশি বংশবৃক্ষ (Left-to-Right View)' : 'Horizontal Family Hierarchy'}
        </h2>
      </div>

      <div className="min-w-max space-y-6">
        {rootMembers.map((root) => renderHorizontalNode(root))}
      </div>
    </div>
  );
};

export default HorizontalTreeView;
