import React from 'react';
import { useFamily } from '../../context/FamilyContext';
import { getMemberPhoto } from '../../utils/avatar';
import { Search, Filter, RefreshCw, User, MapPin, Briefcase, ChevronRight, Droplet } from 'lucide-react';

export const SearchTab: React.FC = () => {
  const {
    getFilteredMembers,
    searchQuery,
    setSearchQuery,
    filters,
    setFilters,
    resetFilters,
    setSelectedMemberId,
    lang
  } = useFamily();

  const members = getFilteredMembers();

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Title & Filter Bar Header */}
      <div className="bg-white border border-[#E6DFD3] rounded-3xl p-6 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold font-display text-[#1E1D1B]">
              {lang === 'bn' ? 'সদস্য ডিরেক্টরি ও অনুসন্ধান' : 'Family Member Directory'}
            </h1>
            <p className="text-xs text-[#524B42] font-semibold mt-0.5">
              {lang === 'bn' ? `সর্বমোট ${members.length} জন সদস্য পাওয়া গেছে` : `Showing ${members.length} member records`}
            </p>
          </div>

          <button
            onClick={resetFilters}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl border border-[#E6DFD3] text-xs font-bold text-[#524B42] hover:bg-[#F3EFE6] transition-colors cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5 text-[#BC6C25]" />
            <span>{lang === 'bn' ? 'ফিল্টার রিসেট করুন' : 'Reset Filters'}</span>
          </button>
        </div>

        {/* Global Text Search */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#BC6C25]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={
              lang === 'bn'
                ? 'নাম, আইডি, শাখা, পদবি বা মোবাইল নাম্বার দিয়ে খুঁজুন...'
                : 'Search by name, member ID, branch, profession or phone...'
            }
            className="w-full pl-12 pr-4 py-3 bg-[#FDFBF7] border border-[#E6DFD3] rounded-2xl text-sm font-medium text-[#1E1D1B] focus:outline-hidden focus:ring-2 focus:ring-[#283618]/30 focus:border-[#283618] transition-all shadow-inner"
          />
        </div>

        {/* Dropdown Filters Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-3 pt-2">
          {/* Living Status */}
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-[#524B42] mb-1">
              {lang === 'bn' ? 'অবস্থা' : 'Status'}
            </label>
            <select
              value={filters.livingStatus}
              onChange={(e) => setFilters((f) => ({ ...f, livingStatus: e.target.value as any }))}
              className="w-full px-3 py-2 bg-white border border-[#E6DFD3] rounded-xl text-xs font-semibold text-[#1E1D1B]"
            >
              <option value="all">All (সব)</option>
              <option value="living">Living (জীবিত)</option>
              <option value="deceased">Deceased (প্রয়াত)</option>
            </select>
          </div>

          {/* Gender */}
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-[#524B42] mb-1">
              {lang === 'bn' ? 'লিঙ্গ' : 'Gender'}
            </label>
            <select
              value={filters.gender}
              onChange={(e) => setFilters((f) => ({ ...f, gender: e.target.value as any }))}
              className="w-full px-3 py-2 bg-white border border-[#E6DFD3] rounded-xl text-xs font-semibold text-[#1E1D1B]"
            >
              <option value="all">All (সব)</option>
              <option value="male">Male (পুরুষ)</option>
              <option value="female">Female (নারী)</option>
            </select>
          </div>

          {/* Generation */}
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-[#524B42] mb-1">
              {lang === 'bn' ? 'প্রজন্ম' : 'Generation'}
            </label>
            <select
              value={filters.generation}
              onChange={(e) => setFilters((f) => ({ ...f, generation: e.target.value }))}
              className="w-full px-3 py-2 bg-white border border-[#E6DFD3] rounded-xl text-xs font-semibold text-[#1E1D1B]"
            >
              <option value="all">All Generations (সব)</option>
              {[1, 2, 3, 4, 5, 6, 7].map((gen) => (
                <option key={gen} value={gen.toString()}>
                  Gen {gen} (প্রজন্ম {gen})
                </option>
              ))}
            </select>
          </div>

          {/* Branch */}
          <div className="col-span-2 sm:col-span-1">
            <label className="block text-[11px] font-bold uppercase tracking-wider text-[#524B42] mb-1">
              {lang === 'bn' ? 'শাখা' : 'Branch'}
            </label>
            <select
              value={filters.branch}
              onChange={(e) => setFilters((f) => ({ ...f, branch: e.target.value }))}
              className="w-full px-3 py-2 bg-white border border-[#E6DFD3] rounded-xl text-xs font-semibold text-[#1E1D1B]"
            >
              <option value="all">All Branches (সব শাখা)</option>
              <option value="Sheikh Ikhtiyar Lineage">Sheikh Ikhtiyar Lineage</option>
              <option value="Bashir Ahmed Branch">Bashir Ahmed Branch</option>
              <option value="Sultan Ahmed Branch">Sultan Ahmed Branch</option>
              <option value="Abdul Maksud Branch">Abdul Maksud Branch</option>
              <option value="Abdul Odud Branch">Abdul Odud Branch</option>
            </select>
          </div>
        </div>
      </div>

      {/* Directory Grid View */}
      {members.length === 0 ? (
        <div className="bg-white border border-[#E6DFD3] rounded-3xl p-12 text-center space-y-3">
          <User className="w-12 h-12 text-[#BC6C25] mx-auto opacity-50" />
          <h3 className="text-lg font-bold font-display text-[#1E1D1B]">
            {lang === 'bn' ? 'কোনো সদস্য পাওয়া যায়নি' : 'No Members Match Your Criteria'}
          </h3>
          <p className="text-xs text-[#524B42]">
            {lang === 'bn' ? 'অনুগ্রহ করে অনুসন্ধানের শব্দ পরিবর্তন করে চেষ্টা করুন।' : 'Try clearing your filters or typing a different search phrase.'}
          </p>
          <button
            onClick={resetFilters}
            className="px-5 py-2.5 rounded-xl bg-[#283618] text-[#FDFBF7] font-bold text-xs"
          >
            {lang === 'bn' ? 'সব ফিল্টার সাফ করুন' : 'Reset Search'}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {members.map((m) => (
            <div
              key={m.id}
              onClick={() => setSelectedMemberId(m.id)}
              className="group bg-white border border-[#E6DFD3] hover:border-[#283618] rounded-2xl p-5 shadow-2xs hover:shadow-md transition-all cursor-pointer flex flex-col justify-between"
            >
              <div className="flex items-start gap-4">
                <img
                  src={getMemberPhoto(m.photo, m.gender, m.nameEn)}
                  alt={m.nameEn}
                  className="w-16 h-16 rounded-2xl object-cover border-2 border-[#E6DFD3] group-hover:border-[#283618] transition-colors shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-1 mb-1">
                    <span className="text-[10px] font-mono font-bold text-[#BC6C25]">{m.memberId}</span>
                    <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${
                      m.livingStatus === 'deceased' ? 'bg-[#524B42] text-white' : 'bg-[#283618] text-white'
                    }`}>
                      Gen {m.generation}
                    </span>
                  </div>

                  <h3 className="text-base font-bold font-display text-[#1E1D1B] group-hover:text-[#283618] truncate">
                    {lang === 'bn' ? m.nameBn : m.nameEn}
                  </h3>

                  <p className="text-xs text-[#524B42] font-semibold truncate mt-0.5">
                    {m.branch}
                  </p>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-[#E6DFD3]/60 flex items-center justify-between text-xs text-[#524B42]">
                <div className="flex items-center gap-1.5 truncate">
                  <Briefcase className="w-3.5 h-3.5 text-[#BC6C25] shrink-0" />
                  <span className="truncate">{m.profession || 'Family Member'}</span>
                </div>

                <ChevronRight className="w-4 h-4 text-[#BC6C25] group-hover:translate-x-0.5 transition-transform shrink-0" />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SearchTab;
