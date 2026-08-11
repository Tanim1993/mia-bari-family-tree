import React, { useState } from 'react';
import { useFamily } from '../../context/FamilyContext';
import { FamilyMember } from '../../types/family';
import { ZoomIn, ZoomOut, RefreshCw, ChevronDown, ChevronRight, Sparkles } from 'lucide-react';

import { getMemberPhoto } from '../../utils/avatar';

interface TreeNodeProps {
  member: FamilyMember;
  level: number;
  allMembers: FamilyMember[];
  onSelect: (id: string) => void;
  lang: 'en' | 'bn';
}

const TreeNode: React.FC<TreeNodeProps> = ({ member, level, allMembers, onSelect, lang }) => {
  const [collapsed, setCollapsed] = useState(false);

  const children = allMembers.filter((m) => {
    if (m.fatherId === member.id || m.motherId === member.id || member.childrenIds.includes(m.id)) return true;
    if (member.memberId) {
      if (m.fatherId && m.fatherId.toLowerCase() === member.memberId.toLowerCase()) return true;
      if (m.motherId && m.motherId.toLowerCase() === member.memberId.toLowerCase()) return true;
      if (m.memberId && member.childrenIds.some((c) => c.toLowerCase() === m.memberId!.toLowerCase())) return true;
    }
    return false;
  });

  const isDeceased = member.livingStatus === 'deceased';

  return (
    <div className="flex flex-col items-center relative transition-all my-2">
      <div className="relative group">
        <div
          onClick={() => onSelect(member.id)}
          className={`w-44 sm:w-52 p-3 rounded-2xl bg-[#FFFDF9] border shadow-xs hover:shadow-md cursor-pointer transition-all hover:-translate-y-0.5 flex flex-col items-center text-center relative z-10 ${
            isDeceased ? 'border-[#D9CFC0] bg-[#FAF8F5]' : 'border-[#2E5A44]/30 ring-1 ring-[#2E5A44]/10'
          }`}
        >
          <span className="absolute -top-2.5 right-3 px-2 py-0.5 rounded-full bg-[#E8F0EA] text-[#2E5A44] border border-[#2E5A44]/20 text-[10px] font-bold">
            Gen {member.generation}
          </span>

          <div className="relative mb-2">
            <img
              src={getMemberPhoto(member.photo, member.gender, member.nameEn)}
              alt={member.nameEn}
              className={`w-14 h-14 rounded-full object-cover border-2 shadow-2xs ${
                isDeceased ? 'border-[#A09385] grayscale-30' : 'border-[#2E5A44]'
              }`}
            />
            {isDeceased && (
              <span className="absolute bottom-0 right-0 px-1 py-0.2 rounded-full bg-[#5C4033] text-[#FAF8F5] text-[9px] font-semibold">
                {lang === 'bn' ? 'মরহুম' : 'Late'}
              </span>
            )}
          </div>

          <h3 className="text-xs sm:text-sm font-bold font-serif text-[#2C2A29] line-clamp-1 leading-snug">
            {lang === 'bn' ? member.nameBn : member.nameEn}
          </h3>

          {member.nickname && (
            <span className="text-[11px] text-[#8C6D46] font-medium">
              ({lang === 'bn' ? member.nicknameBn || member.nickname : member.nickname})
            </span>
          )}

          <p className="text-[11px] text-[#6B5E52] mt-0.5 line-clamp-1">
            {member.profession || member.branch}
          </p>
        </div>

        {children.length > 0 && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              setCollapsed(!collapsed);
            }}
            className="absolute -bottom-3 left-1/2 -translate-x-1/2 z-20 w-6 h-6 rounded-full bg-[#2E5A44] text-[#F5EFE6] flex items-center justify-center hover:scale-110 transition-transform shadow-xs cursor-pointer"
            title={collapsed ? 'Expand branch' : 'Collapse branch'}
          >
            {collapsed ? <ChevronRight className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>
        )}
      </div>

      {!collapsed && children.length > 0 && (
        <div className="flex flex-col items-center mt-3">
          <div className="w-0.5 h-6 bg-[#8C6D46]/40"></div>

          <div className="flex items-start justify-center relative pt-4 gap-4 sm:gap-8">
            {children.length > 1 && (
              <div
                className="absolute top-0 h-0.5 bg-[#8C6D46]/40"
                style={{
                  left: `calc(100% / ${children.length * 2})`,
                  right: `calc(100% / ${children.length * 2})`
                }}
              ></div>
            )}

            {children.map((child) => (
              <div key={child.id} className="relative flex flex-col items-center">
                <div className="absolute -top-4 w-0.5 h-4 bg-[#8C6D46]/40"></div>
                <TreeNode
                  member={child}
                  level={level + 1}
                  allMembers={allMembers}
                  onSelect={onSelect}
                  lang={lang}
                />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export const TraditionalTreeView: React.FC = () => {
  const { members, setSelectedMemberId, lang, selectedBranch } = useFamily();
  const [zoom, setZoom] = useState(1);

  let rootMembers = members.filter((m) => m.generation === 1 || (!m.fatherId && !m.motherId));

  if (selectedBranch !== 'all') {
    const branchFiltered = members.filter((m) => m.branch === selectedBranch);
    if (branchFiltered.length > 0) {
      const minGen = Math.min(...branchFiltered.map((b) => b.generation));
      rootMembers = branchFiltered.filter((b) => b.generation === minGen);
    }
  }

  return (
    <div className="bg-[#FAF8F5] border border-[#E8DFC8] rounded-3xl p-4 sm:p-6 shadow-xs relative overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-4 border-b border-[#E8DFC8]">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-[#8C6D46]" />
          <h2 className="text-base sm:text-lg font-bold font-serif text-[#2C2A29]">
            {lang === 'bn' ? 'ঐতিহ্যবাহী বংশবৃক্ষ (Top-Down Tree)' : 'Traditional Ancestral Tree'}
          </h2>
        </div>

        <div className="flex items-center gap-2 bg-[#FFFDF9] p-1 rounded-full border border-[#E8DFC8] shadow-2xs">
          <button
            onClick={() => setZoom((z) => Math.min(z + 0.15, 1.5))}
            className="p-1.5 rounded-full hover:bg-[#F5EFE6] text-[#5C4033] cursor-pointer"
            title="Zoom In"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          <span className="text-xs font-semibold px-2 text-[#8C6D46] font-mono">
            {Math.round(zoom * 100)}%
          </span>
          <button
            onClick={() => setZoom((z) => Math.max(z - 0.15, 0.6))}
            className="p-1.5 rounded-full hover:bg-[#F5EFE6] text-[#5C4033] cursor-pointer"
            title="Zoom Out"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <button
            onClick={() => setZoom(1)}
            className="p-1.5 rounded-full hover:bg-[#F5EFE6] text-[#5C4033] cursor-pointer border-l border-[#E8DFC8] pl-2"
            title="Reset Zoom"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="overflow-x-auto overflow-y-auto min-h-[500px] p-6 pb-12 no-scrollbar">
        <div
          className="flex items-start justify-center gap-12 min-w-max transition-transform origin-top duration-200"
          style={{ transform: `scale(${zoom})` }}
        >
          {rootMembers.length === 0 ? (
            <div className="flex flex-col items-center justify-center p-12 text-center text-[#8C8275]">
              <p className="text-base font-bold text-[#1E1D1B] mb-2">
                {lang === 'bn' ? 'ডাটাবেজে বর্তমানে কোনো বংশলতিকা পাওয়া যায়নি' : 'No family tree members found in database'}
              </p>
              <p className="text-xs text-[#524B42] max-w-sm">
                {lang === 'bn'
                  ? 'আপনার কাছে থাকা সিএসভি বা এক্সেল ফাইল আপলোড করে এক ক্লিকে সম্পূর্ণ বংশলতিকা তথ্য যুক্ত করুন।'
                  : 'Upload your CSV/Excel file or add members via Admin Panel to generate the family tree.'}
              </p>
            </div>
          ) : (
            rootMembers.map((root) => (
              <TreeNode
                key={root.id}
                member={root}
                level={1}
                allMembers={members}
                onSelect={setSelectedMemberId}
                lang={lang}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default TraditionalTreeView;
