import React, { useState } from 'react';
import { useFamily } from '../../context/FamilyContext';
import { getMemberPhoto } from '../../utils/avatar';
import { Users, Heart, Baby, UserCheck } from 'lucide-react';

export const SpecificFamilyView: React.FC = () => {
  const { members, setSelectedMemberId, lang, getMemberLineage, getMemberById } = useFamily();
  const [focusedId, setFocusedId] = useState<string>('');

  const selectedHead = (focusedId && getMemberById(focusedId)) || getMemberById('m8') || members[0];
  const lineage = selectedHead ? getMemberLineage(selectedHead.id) : { parents: [], spouses: [], children: [], siblings: [], grandparents: [] };

  if (!selectedHead) return null;

  return (
    <div className="bg-[#FAF8F5] border border-[#E8DFC8] rounded-3xl p-4 sm:p-6 shadow-xs space-y-6">
      {/* Header & Selector */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E8DFC8]">
        <div className="flex items-center gap-2">
          <Users className="w-5 h-5 text-[#8C6D46]" />
          <div>
            <h2 className="text-base sm:text-lg font-bold font-serif text-[#2C2A29]">
              {lang === 'bn' ? 'একক পরিবার ইউনিট ভিউ' : 'Specific Family Unit View'}
            </h2>
            <p className="text-xs text-[#6B5E52]">
              {lang === 'bn'
                ? 'গৃহপ্রধান, স্বামী/স্ত্রী, সন্তানাদি, পিতা-মাতা ও ভাইবোনদের কেন্দ্রিক সমন্বিত ভিউ'
                : 'Focus on nuclear family unit: parents, spouses, children, & siblings'}
            </p>
          </div>
        </div>

        {/* Member Focus Selector */}
        <div className="w-full sm:w-72">
          <label className="block text-xs font-semibold text-[#8C6D46] mb-1">
            {lang === 'bn' ? 'পরিবার কেন্দ্র নির্বাচন করুন:' : 'Select Family Unit Head:'}
          </label>
          <select
            value={focusedId}
            onChange={(e) => setFocusedId(e.target.value)}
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

      {/* Main Family Unit Grid */}
      <div className="space-y-6">
        {/* Parents Level */}
        {lineage.parents.length > 0 && (
          <div className="bg-[#FFFDF9] border border-[#E8DFC8] rounded-2xl p-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#8C6D46] mb-3 flex items-center gap-1.5">
              <UserCheck className="w-4 h-4 text-[#2E5A44]" />
              <span>{lang === 'bn' ? 'পিতা-মাতা (Parents)' : 'Parents'}</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {lineage.parents.map((p) => (
                <div
                  key={p.id}
                  onClick={() => setSelectedMemberId(p.id)}
                  className="p-3 bg-[#FAF8F5] border border-[#E8DFC8] rounded-xl flex items-center gap-3 cursor-pointer hover:border-[#2E5A44] transition-all"
                >
                  <img
                    src={getMemberPhoto(p.photo, p.gender, p.nameEn)}
                    alt={p.nameEn}
                    className="w-10 h-10 rounded-full object-cover border border-[#E8DFC8]"
                  />
                  <div>
                    <h4 className="text-xs font-bold font-serif text-[#2C2A29]">
                      {lang === 'bn' ? p.nameBn : p.nameEn}
                    </h4>
                    <span className="text-[10px] text-[#8C6D46] block">
                      {p.gender === 'male' ? (lang === 'bn' ? 'পিতা' : 'Father') : (lang === 'bn' ? 'মাতা' : 'Mother')}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Central Couple / Head */}
        <div className="bg-gradient-to-r from-[#2E5A44]/10 via-[#FAF8F5] to-[#2E5A44]/10 border-2 border-[#2E5A44]/30 rounded-3xl p-5 shadow-xs">
          <div className="text-center mb-4">
            <span className="text-xs font-bold uppercase tracking-wider text-[#2E5A44] bg-[#E8F0EA] px-3 py-1 rounded-full border border-[#2E5A44]/20">
              {lang === 'bn' ? 'মূল পরিবার দম্পতি / গৃহপ্রধান' : 'Core Family Unit Head & Spouse'}
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-12">
            {/* Primary Head */}
            <div
              onClick={() => setSelectedMemberId(selectedHead.id)}
              className="p-4 bg-[#FFFDF9] border-2 border-[#2E5A44] rounded-2xl shadow-md cursor-pointer transition-transform hover:scale-105 flex flex-col items-center text-center w-52"
            >
              <img
                src={getMemberPhoto(selectedHead.photo, selectedHead.gender, selectedHead.nameEn)}
                alt={selectedHead.nameEn}
                className="w-16 h-16 rounded-full object-cover border-2 border-[#2E5A44] mb-2 shadow-xs"
              />
              <h3 className="text-sm font-bold font-serif text-[#2C2A29]">
                {lang === 'bn' ? selectedHead.nameBn : selectedHead.nameEn}
              </h3>
              <span className="text-xs text-[#8C6D46] font-medium">
                {selectedHead.memberId} • Gen {selectedHead.generation}
              </span>
              <p className="text-[11px] text-[#6B5E52] mt-1">{selectedHead.profession || selectedHead.branch}</p>
            </div>

            {/* Spouses */}
            {lineage.spouses.length > 0 ? (
              lineage.spouses.map((spouse) => (
                <div key={spouse.id} className="flex items-center gap-4">
                  <div className="text-[#8C6D46] flex flex-col items-center">
                    <Heart className="w-5 h-5 fill-[#8C6D46]/20 stroke-[2]" />
                    <span className="text-[10px] font-bold uppercase">{lang === 'bn' ? 'দম্পতি' : 'Spouse'}</span>
                  </div>
                  <div
                    onClick={() => setSelectedMemberId(spouse.id)}
                    className="p-4 bg-[#FFFDF9] border border-[#E8DFC8] rounded-2xl shadow-sm cursor-pointer transition-transform hover:scale-105 flex flex-col items-center text-center w-52"
                  >
                    <img
                      src={getMemberPhoto(spouse.photo, spouse.gender, spouse.nameEn)}
                      alt={spouse.nameEn}
                      className="w-16 h-16 rounded-full object-cover border-2 border-[#E8DFC8] mb-2"
                    />
                    <h3 className="text-sm font-bold font-serif text-[#2C2A29]">
                      {lang === 'bn' ? spouse.nameBn : spouse.nameEn}
                    </h3>
                    <span className="text-xs text-[#8C6D46] font-medium">{spouse.memberId}</span>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-xs text-[#A09385] italic">
                {lang === 'bn' ? '(স্ত্রী/স্বামীর তথ্য সংযোজিত নেই)' : '(No spouse records linked)'}
              </div>
            )}
          </div>
        </div>

        {/* Children Level */}
        <div className="bg-[#FFFDF9] border border-[#E8DFC8] rounded-2xl p-4">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#8C6D46] mb-3 flex items-center gap-1.5">
            <Baby className="w-4 h-4 text-[#2E5A44]" />
            <span>
              {lang === 'bn' ? 'সন্তানসন্ততি (Children)' : 'Children'} ({lineage.children.length})
            </span>
          </h3>

          {lineage.children.length === 0 ? (
            <p className="text-xs text-[#A09385] italic p-3">
              {lang === 'bn' ? 'কোনো সন্তান রেকর্ডযুক্ত নেই।' : 'No children recorded.'}
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {lineage.children.map((c) => (
                <div
                  key={c.id}
                  onClick={() => setSelectedMemberId(c.id)}
                  className="p-3 bg-[#FAF8F5] border border-[#E8DFC8] rounded-xl flex items-center gap-3 cursor-pointer hover:border-[#2E5A44] transition-all"
                >
                  <img
                    src={getMemberPhoto(c.photo, c.gender, c.nameEn)}
                    alt={c.nameEn}
                    className="w-10 h-10 rounded-full object-cover border border-[#E8DFC8]"
                  />
                  <div>
                    <h4 className="text-xs font-bold font-serif text-[#2C2A29]">
                      {lang === 'bn' ? c.nameBn : c.nameEn}
                    </h4>
                    <span className="text-[10px] text-[#8C6D46] block">
                      {c.gender === 'male' ? (lang === 'bn' ? 'পুত্র' : 'Son') : (lang === 'bn' ? 'কন্যা' : 'Daughter')} • Gen {c.generation}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Siblings Level */}
        {lineage.siblings.length > 0 && (
          <div className="bg-[#FFFDF9] border border-[#E8DFC8] rounded-2xl p-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#8C6D46] mb-3">
              {lang === 'bn' ? 'ভাইবোন (Siblings)' : 'Siblings'} ({lineage.siblings.length})
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {lineage.siblings.map((sib) => (
                <div
                  key={sib.id}
                  onClick={() => setSelectedMemberId(sib.id)}
                  className="p-3 bg-[#FAF8F5] border border-[#E8DFC8] rounded-xl flex items-center gap-3 cursor-pointer hover:border-[#2E5A44] transition-all"
                >
                  <img
                    src={getMemberPhoto(sib.photo, sib.gender, sib.nameEn)}
                    alt={sib.nameEn}
                    className="w-10 h-10 rounded-full object-cover border border-[#E8DFC8]"
                  />
                  <div>
                    <h4 className="text-xs font-bold font-serif text-[#2C2A29]">
                      {lang === 'bn' ? sib.nameBn : sib.nameEn}
                    </h4>
                    <span className="text-[10px] text-[#8C6D46] block">
                      {sib.gender === 'male' ? (lang === 'bn' ? 'ভাই' : 'Brother') : (lang === 'bn' ? 'বোন' : 'Sister')}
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

export default SpecificFamilyView;
