import React, { useState } from 'react';
import { useFamily } from '../../context/FamilyContext';
import { getMemberPhoto } from '../../utils/avatar';
import { Target, User, Heart, Compass } from 'lucide-react';

export const IndividualRelationshipView: React.FC = () => {
  const { members, setSelectedMemberId, lang, getMemberLineage, getMemberById } = useFamily();
  const [selectedId, setSelectedId] = useState<string>('');

  const selectedMember = (selectedId && getMemberById(selectedId)) || getMemberById('m11') || members[0];
  const lineage = selectedMember ? getMemberLineage(selectedMember.id) : { parents: [], spouses: [], children: [], siblings: [], grandparents: [] };

  if (!selectedMember) return null;

  return (
    <div className="bg-[#FAF8F5] border border-[#E8DFC8] rounded-3xl p-4 sm:p-6 shadow-xs space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E8DFC8]">
        <div className="flex items-center gap-2">
          <Target className="w-5 h-5 text-[#8C6D46]" />
          <div>
            <h2 className="text-base sm:text-lg font-bold font-serif text-[#2C2A29]">
              {lang === 'bn' ? 'কেন্দ্রিক নিকটাত্মীয় চিত্র (Radial Relationship Diagram)' : 'Individual Relationship View'}
            </h2>
            <p className="text-xs text-[#6B5E52]">
              {lang === 'bn'
                ? 'নির্দিষ্ট সদস্যকে কেন্দ্রে রেখে চারপাশের প্রথম ও দ্বিতীয় স্তরের পারিবারিক সম্পর্কচিত্র'
                : 'Selected member at the focal center surrounded by immediate relatives'}
            </p>
          </div>
        </div>

        {/* Member Selector */}
        <div className="w-full sm:w-72">
          <label className="block text-xs font-semibold text-[#8C6D46] mb-1">
            {lang === 'bn' ? 'কেন্দ্রীয় সদস্য নির্বাচন করুন:' : 'Select Central Member:'}
          </label>
          <select
            value={selectedId}
            onChange={(e) => setSelectedId(e.target.value)}
            className="w-full px-3 py-2 bg-[#FFFDF9] border border-[#E8DFC8] rounded-xl text-sm font-semibold text-[#2C2A29] focus:outline-hidden focus:ring-2 focus:ring-[#2E5A44]/40"
          >
            {members.map((m) => (
              <option key={m.id} value={m.id}>
                {lang === 'bn' ? m.nameBn : m.nameEn} ({m.memberId})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Concentric Relationship Layout */}
      <div className="bg-[#FFFDF9] border border-[#E8DFC8] rounded-3xl p-6 sm:p-8 space-y-8">
        {/* Level 1: Grandparents (Above) */}
        {lineage.grandparents.length > 0 && (
          <div className="text-center">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#8C6D46] bg-[#FAF8F5] px-3 py-1 rounded-full border border-[#E8DFC8]">
              {lang === 'bn' ? 'দাদা-দাদি / নানা-নানি (Grandparents)' : 'Grandparents'}
            </span>
            <div className="flex flex-wrap justify-center gap-4 mt-3">
              {lineage.grandparents.map((gp) => (
                <div
                  key={gp.id}
                  onClick={() => setSelectedMemberId(gp.id)}
                  className="p-2.5 bg-[#FAF8F5] border border-[#E8DFC8] rounded-2xl flex items-center gap-2.5 cursor-pointer hover:border-[#2E5A44] transition-all"
                >
                  <img
                    src={getMemberPhoto(gp.photo, gp.gender, gp.nameEn)}
                    alt={gp.nameEn}
                    className="w-9 h-9 rounded-full object-cover border border-[#E8DFC8]"
                  />
                  <div className="text-left">
                    <h4 className="text-xs font-bold font-serif text-[#2C2A29]">
                      {lang === 'bn' ? gp.nameBn : gp.nameEn}
                    </h4>
                    <span className="text-[10px] text-[#8C6D46] font-medium">Gen {gp.generation}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Level 2: Parents */}
        {lineage.parents.length > 0 && (
          <div className="text-center">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#8C6D46] bg-[#FAF8F5] px-3 py-1 rounded-full border border-[#E8DFC8]">
              {lang === 'bn' ? 'পিতা ও মাতা (Parents)' : 'Parents'}
            </span>
            <div className="flex flex-wrap justify-center gap-4 mt-3">
              {lineage.parents.map((p) => (
                <div
                  key={p.id}
                  onClick={() => setSelectedMemberId(p.id)}
                  className="p-3 bg-[#FAF8F5] border border-[#E8DFC8] rounded-2xl flex items-center gap-3 cursor-pointer hover:border-[#2E5A44] transition-all"
                >
                  <img
                    src={getMemberPhoto(p.photo, p.gender, p.nameEn)}
                    alt={p.nameEn}
                    className="w-11 h-11 rounded-full object-cover border border-[#E8DFC8]"
                  />
                  <div className="text-left">
                    <h4 className="text-xs font-bold font-serif text-[#2C2A29]">
                      {lang === 'bn' ? p.nameBn : p.nameEn}
                    </h4>
                    <span className="text-[10px] text-[#8C6D46] font-medium">
                      {p.gender === 'male' ? (lang === 'bn' ? 'পিতা' : 'Father') : (lang === 'bn' ? 'মাতা' : 'Mother')}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Central Focal Node & Horizontal Spouses / Siblings */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-8 py-4 border-y border-[#E8DFC8]/60">
          {/* Siblings Left */}
          {lineage.siblings.length > 0 && (
            <div className="text-center md:text-right max-w-xs">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#8C6D46] block mb-2">
                {lang === 'bn' ? 'সহোদর ভাইবোন' : 'Siblings'}
              </span>
              <div className="flex flex-wrap justify-center md:justify-end gap-2">
                {lineage.siblings.map((sib) => (
                  <div
                    key={sib.id}
                    onClick={() => setSelectedMemberId(sib.id)}
                    className="p-2 bg-[#FAF8F5] border border-[#E8DFC8] rounded-xl flex items-center gap-2 cursor-pointer hover:border-[#2E5A44]"
                  >
                    <img
                      src={getMemberPhoto(sib.photo, sib.gender, sib.nameEn)}
                      alt={sib.nameEn}
                      className="w-8 h-8 rounded-full object-cover"
                    />
                    <span className="text-xs font-semibold text-[#2C2A29]">
                      {lang === 'bn' ? sib.nameBn : sib.nameEn}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Core Central Focal Member */}
          <div
            onClick={() => setSelectedMemberId(selectedMember.id)}
            className="p-6 bg-[#2E5A44] text-[#F5EFE6] rounded-3xl shadow-xl flex flex-col items-center text-center w-64 ring-4 ring-[#2E5A44]/20 cursor-pointer transform hover:scale-105 transition-all"
          >
            <div className="relative mb-3">
              <img
                src={getMemberPhoto(selectedMember.photo, selectedMember.gender, selectedMember.nameEn)}
                alt={selectedMember.nameEn}
                className="w-20 h-20 rounded-full object-cover border-4 border-[#F5EFE6] shadow-md"
              />
              <span className="absolute -top-1 -right-1 p-1 bg-[#8C6D46] text-[#FFFDF9] rounded-full text-[10px] font-bold">
                Center
              </span>
            </div>

            <h3 className="text-base font-bold font-serif leading-tight">
              {lang === 'bn' ? selectedMember.nameBn : selectedMember.nameEn}
            </h3>
            <span className="text-xs text-[#E8F0EA] font-mono mt-1">
              {selectedMember.memberId} • Gen {selectedMember.generation}
            </span>
            <p className="text-xs text-[#E8DFC8] mt-1 line-clamp-2">
              {selectedMember.profession || selectedMember.branch}
            </p>
          </div>

          {/* Spouses Right */}
          {lineage.spouses.length > 0 && (
            <div className="text-center md:text-left max-w-xs">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#8C6D46] block mb-2">
                {lang === 'bn' ? 'জীবনসঙ্গী (Spouse)' : 'Spouse'}
              </span>
              <div className="flex flex-wrap justify-center md:justify-start gap-2">
                {lineage.spouses.map((s) => (
                  <div
                    key={s.id}
                    onClick={() => setSelectedMemberId(s.id)}
                    className="p-2 bg-[#FAF8F5] border border-[#E8DFC8] rounded-xl flex items-center gap-2 cursor-pointer hover:border-[#2E5A44]"
                  >
                    <img
                      src={getMemberPhoto(s.photo, s.gender, s.nameEn)}
                      alt={s.nameEn}
                      className="w-8 h-8 rounded-full object-cover"
                    />
                    <span className="text-xs font-semibold text-[#2C2A29]">
                      {lang === 'bn' ? s.nameBn : s.nameEn}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Level 3: Children Below */}
        {lineage.children.length > 0 && (
          <div className="text-center">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#8C6D46] bg-[#FAF8F5] px-3 py-1 rounded-full border border-[#E8DFC8]">
              {lang === 'bn' ? 'সন্তানসন্ততি (Children)' : 'Children'} ({lineage.children.length})
            </span>
            <div className="flex flex-wrap justify-center gap-3 mt-3">
              {lineage.children.map((child) => (
                <div
                  key={child.id}
                  onClick={() => setSelectedMemberId(child.id)}
                  className="p-3 bg-[#FAF8F5] border border-[#E8DFC8] rounded-2xl flex items-center gap-3 cursor-pointer hover:border-[#2E5A44] transition-all"
                >
                  <img
                    src={getMemberPhoto(child.photo, child.gender, child.nameEn)}
                    alt={child.nameEn}
                    className="w-10 h-10 rounded-full object-cover border border-[#E8DFC8]"
                  />
                  <div className="text-left">
                    <h4 className="text-xs font-bold font-serif text-[#2C2A29]">
                      {lang === 'bn' ? child.nameBn : child.nameEn}
                    </h4>
                    <span className="text-[10px] text-[#8C6D46]">
                      {child.gender === 'male' ? (lang === 'bn' ? 'পুত্র' : 'Son') : (lang === 'bn' ? 'কন্যা' : 'Daughter')}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default IndividualRelationshipView;
