import React from 'react';
import { useFamily } from '../../context/FamilyContext';
import { getMemberPhoto } from '../../utils/avatar';
import {
  TreeDeciduous,
  Users,
  Award,
  Landmark,
  Images,
  ArrowRight,
  Sparkles,
  MapPin,
  Calendar,
  Shield,
  Heart
} from 'lucide-react';

import { toBengaliNumeral } from '../../utils/formatters';

export const HomeTab: React.FC = () => {
  const { members, albums, properties, setCurrentTab, setSelectedMemberId, lang, maxGeneration } = useFamily();

  const totalMembers = members.length;
  const livingMembers = members.filter((m) => m.livingStatus === 'living').length;
  const deceasedMembers = members.filter((m) => m.livingStatus === 'deceased').length;
  const rootAncestors = members.filter((m) => m.generation === 1);

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Hero Banner with Bold Typography */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#283618] via-[#1E2912] to-[#121A0A] text-[#FDFBF7] rounded-3xl p-8 sm:p-12 border border-[#3A4D23] shadow-xl">
        <div className="absolute right-0 top-0 bottom-0 w-1/2 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-[#BC6C25]/20 via-transparent to-transparent opacity-60 pointer-events-none"></div>

        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#BC6C25]/20 border border-[#BC6C25]/40 text-[#BC6C25] text-xs font-bold uppercase tracking-widest">
            <Sparkles className="w-4 h-4 text-[#BC6C25]" />
            <span>{lang === 'bn' ? 'ঐতিহ্যবাহী মিয়া বাড়ি বংশলতিকা' : 'Miah Bari Ancestral Lineage'}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black font-display tracking-tight text-[#FDFBF7] leading-tight">
            {lang === 'bn' ? 'আমাদের পূর্বপুরুষের স্মৃতি ও ইতিহাসের স্বর্ণোজ্জ্বল পথচলা' : 'Preserving Our Ancestral Roots & Family Legacy'}
          </h1>

          <p className="text-sm sm:text-base text-[#D4C9B8] leading-relaxed font-sans">
            {lang === 'bn'
              ? `ফেনীর সোনাগাজী উপজেলার ঐতিহাসিক গড়ামারা গ্রামের ঐতিহ্যবাহী মিয়া পরিবারের ${toBengaliNumeral(maxGeneration)} প্রজন্মের পারিবারিক ইতিহাস, সম্পর্কের মেলবন্ধন, বিস্তৃত ভূমিসম্পদ ও স্মৃতিকথার সমন্বিত কেন্দ্র।`
              : `Explore ${maxGeneration} generations of Miah Bari in Garamara, Feni. Seamlessly navigate family trees, historical land deeds, photo archives, and lineage records.`}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-4">
            <button
              onClick={() => setCurrentTab('tree')}
              className="px-6 py-3 rounded-2xl bg-[#BC6C25] text-white font-bold text-sm hover:bg-[#A35B1D] shadow-lg flex items-center gap-2 transition-all cursor-pointer"
            >
              <TreeDeciduous className="w-4 h-4" />
              <span>{lang === 'bn' ? 'বংশলতিকা দেখুন' : 'Explore Family Tree'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => setCurrentTab('search')}
              className="px-6 py-3 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/20 text-[#FDFBF7] font-bold text-sm backdrop-blur-xs flex items-center gap-2 transition-all cursor-pointer"
            >
              <Users className="w-4 h-4 text-[#BC6C25]" />
              <span>{lang === 'bn' ? 'সদস্য তালিকা' : 'Member Directory'}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Key Quick Stats Cards */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white border border-[#E6DFD3] rounded-2xl p-5 shadow-xs hover:border-[#D4C9B8] transition-all">
          <div className="w-10 h-10 rounded-xl bg-[#283618]/10 text-[#283618] flex items-center justify-center mb-3">
            <Users className="w-5 h-5" />
          </div>
          <div className="text-2xl sm:text-3xl font-black font-display text-[#1E1D1B]">{totalMembers}</div>
          <div className="text-xs font-bold uppercase tracking-wider text-[#524B42] mt-0.5">
            {lang === 'bn' ? 'মোট নিবন্ধিত সদস্য' : 'Total Members'}
          </div>
        </div>

        <div className="bg-white border border-[#E6DFD3] rounded-2xl p-5 shadow-xs hover:border-[#D4C9B8] transition-all">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center mb-3">
            <Heart className="w-5 h-5" />
          </div>
          <div className="text-2xl sm:text-3xl font-black font-display text-emerald-800">{livingMembers}</div>
          <div className="text-xs font-bold uppercase tracking-wider text-[#524B42] mt-0.5">
            {lang === 'bn' ? 'জীবিত স্বজন' : 'Living Kinfolk'}
          </div>
        </div>

        <div className="bg-white border border-[#E6DFD3] rounded-2xl p-5 shadow-xs hover:border-[#D4C9B8] transition-all">
          <div className="w-10 h-10 rounded-xl bg-[#BC6C25]/10 text-[#BC6C25] flex items-center justify-center mb-3">
            <Landmark className="w-5 h-5" />
          </div>
          <div className="text-2xl sm:text-3xl font-black font-display text-[#1E1D1B]">{properties.length}</div>
          <div className="text-xs font-bold uppercase tracking-wider text-[#524B42] mt-0.5">
            {lang === 'bn' ? 'পারিবারিক ঐতিহ্য ও বাস্তু' : 'Ancestral Lands'}
          </div>
        </div>

        <div className="bg-white border border-[#E6DFD3] rounded-2xl p-5 shadow-xs hover:border-[#D4C9B8] transition-all">
          <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center mb-3">
            <Images className="w-5 h-5" />
          </div>
          <div className="text-2xl sm:text-3xl font-black font-display text-[#1E1D1B]">{albums.length}</div>
          <div className="text-xs font-bold uppercase tracking-wider text-[#524B42] mt-0.5">
            {lang === 'bn' ? 'ছবি গ্যালারি অ্যালবাম' : 'Photo Albums'}
          </div>
        </div>
      </section>

      {/* Root Lineage & Foundational Ancestors */}
      <section className="bg-white border border-[#E6DFD3] rounded-3xl p-6 sm:p-8 space-y-6 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E6DFD3] pb-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold font-display text-[#1E1D1B]">
              {lang === 'bn' ? 'বংশের মূল গোড়াপত্তনকারী পূর্বপুরুষ' : 'Foundational Ancestors'}
            </h2>
            <p className="text-xs text-[#524B42] font-semibold mt-0.5">
              {lang === 'bn' ? 'মিয়া বাড়ির ১ম প্রজন্মের প্রতিষ্ঠাতা ব্যক্তিত্বগণ' : 'Generation 1 Founders of Miah Bari Lineage'}
            </p>
          </div>
          <button
            onClick={() => setCurrentTab('tree')}
            className="text-xs font-bold text-[#283618] hover:text-[#BC6C25] flex items-center gap-1 cursor-pointer"
          >
            <span>{lang === 'bn' ? 'সম্পূর্ণ গাছ দেখুন →' : 'View Full Tree →'}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {rootAncestors.length === 0 ? (
            <div className="col-span-full text-center py-10 px-4 bg-[#FDFBF7] border border-dashed border-[#E6DFD3] rounded-2xl space-y-3">
              <p className="text-sm font-bold text-[#1E1D1B]">
                {lang === 'bn' ? 'ডাটাবেজে বর্তমানে কোনো সদস্যের তথ্য নেই' : 'No family members currently in database'}
              </p>
              <p className="text-xs text-[#524B42]">
                {lang === 'bn'
                  ? 'উপরে "এডমিন প্যানেল" বা "এক্সেল / CSV আপলোড" চাপ দিয়ে আপনার নতুন বংশতালিকা ফাইল আপলোড করুন।'
                  : 'Use Admin Panel or click "Excel / CSV Upload" to import your new family data.'}
              </p>
              <button
                onClick={() => setCurrentTab('admin')}
                className="px-4 py-2 rounded-xl bg-[#283618] text-[#FDFBF7] font-bold text-xs hover:bg-[#1E2912] cursor-pointer"
              >
                {lang === 'bn' ? 'এডমিন প্যানেলে যান' : 'Go to Admin Panel'}
              </button>
            </div>
          ) : (
            rootAncestors.map((ancestor) => (
            <div
              key={ancestor.id}
              onClick={() => setSelectedMemberId(ancestor.id)}
              className="group bg-[#FDFBF7] border border-[#E6DFD3] hover:border-[#283618] rounded-2xl p-5 transition-all cursor-pointer shadow-2xs hover:shadow-md flex items-center gap-4"
            >
              <img
                src={getMemberPhoto(ancestor.photo, ancestor.gender, ancestor.nameEn)}
                alt={ancestor.nameEn}
                className="w-16 h-16 rounded-2xl object-cover border-2 border-[#283618] shrink-0"
              />
              <div className="min-w-0 flex-1">
                <span className="inline-block px-2 py-0.5 rounded-full bg-[#283618] text-[#FDFBF7] text-[10px] font-bold uppercase tracking-wider mb-1">
                  Gen 1 Ancestor
                </span>
                <h3 className="text-base font-bold text-[#1E1D1B] truncate group-hover:text-[#283618]">
                  {lang === 'bn' ? ancestor.nameBn : ancestor.nameEn}
                </h3>
                <p className="text-xs text-[#524B42] font-semibold truncate mt-0.5">
                  {ancestor.branch}
                </p>
              </div>
            </div>
          )))}
        </div>
      </section>

      {/* Featured Ancestral Properties */}
      <section className="bg-white border border-[#E6DFD3] rounded-3xl p-6 sm:p-8 space-y-6 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E6DFD3] pb-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold font-display text-[#1E1D1B]">
              {lang === 'bn' ? 'ঐতিহাসিক বাস্তু ও পারিবারিক সম্পত্তি' : 'Ancestral Heritage & Properties'}
            </h2>
            <p className="text-xs text-[#524B42] font-semibold mt-0.5">
              {lang === 'bn' ? 'মিয়া বাড়ির ঐতিহ্যবাহী দীঘি, মসজিদ, হাই স্কুল ও মূল ভবনসমূহ' : 'Key historical locations, lands, and monuments'}
            </p>
          </div>
          <button
            onClick={() => setCurrentTab('properties')}
            className="text-xs font-bold text-[#283618] hover:text-[#BC6C25] flex items-center gap-1 cursor-pointer"
          >
            <span>{lang === 'bn' ? 'সব দেখুন →' : 'View All →'}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {properties.slice(0, 3).map((prop) => (
            <div
              key={prop.id}
              onClick={() => setCurrentTab('properties')}
              className="group bg-[#FDFBF7] border border-[#E6DFD3] rounded-2xl overflow-hidden shadow-2xs hover:shadow-md transition-all cursor-pointer flex flex-col"
            >
              <div className="h-44 overflow-hidden relative">
                <img
                  src={prop.coverPhoto}
                  alt={prop.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <span className="absolute top-3 right-3 px-3 py-1 rounded-full bg-[#1E1D1B]/80 text-[#FDFBF7] text-xs font-bold backdrop-blur-xs">
                  {prop.constructionYear || 'Ancestral'}
                </span>
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <h3 className="text-lg font-bold font-display text-[#1E1D1B] group-hover:text-[#BC6C25] transition-colors">
                    {lang === 'bn' ? prop.nameBn : prop.name}
                  </h3>
                  <p className="text-xs text-[#524B42] font-medium line-clamp-2 mt-1">
                    {lang === 'bn' ? prop.descriptionBn || prop.description : prop.description}
                  </p>
                </div>
                <div className="flex items-center gap-1.5 text-xs font-semibold text-[#BC6C25] pt-2 border-t border-[#E6DFD3]/60">
                  <MapPin className="w-3.5 h-3.5" />
                  <span className="truncate">{lang === 'bn' ? prop.addressBn || prop.address : prop.address}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default HomeTab;
