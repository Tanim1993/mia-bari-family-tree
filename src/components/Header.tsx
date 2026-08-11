import React, { useState } from 'react';
import { useFamily } from '../context/FamilyContext';
import {
  TreeDeciduous,
  Search,
  Shield,
  ShieldCheck,
  Languages,
  Printer,
  X,
  User,
  Plus,
  FileSpreadsheet
} from 'lucide-react';
import AdminLoginModal from './Admin/AdminLoginModal';
import { getMemberPhoto } from '../utils/avatar';
import { BulkCSVImportModal } from './Member/BulkCSVImportModal';

import { toBengaliOrdinal } from '../utils/formatters';

export const Header: React.FC = () => {
  const {
    lang,
    setLang,
    isAdmin,
    logoutAdmin,
    searchQuery,
    setSearchQuery,
    setCurrentTab,
    getFilteredMembers,
    setSelectedMemberId,
    maxGeneration
  } = useFamily();

  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const [showSearchDropdown, setShowSearchDropdown] = useState(false);
  const [showBulkCsvModal, setShowBulkCsvModal] = useState(false);

  const searchResults = searchQuery.trim() ? getFilteredMembers().slice(0, 6) : [];

  return (
    <header className="sticky top-0 z-30 bg-[#FDFBF7]/95 backdrop-blur-md border-b border-[#E6DFD3] shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        {/* Brand / Logo */}
        <div
          onClick={() => setCurrentTab('home')}
          className="flex items-center gap-3 cursor-pointer group select-none"
        >
          <div className="w-11 h-11 rounded-xl bg-[#283618] flex items-center justify-center text-[#FDFBF7] shadow-sm group-hover:scale-105 transition-transform border border-[#1E2912]">
            <TreeDeciduous className="w-6 h-6 stroke-[2.2]" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-black font-display text-[#1E1D1B] leading-tight tracking-tight">
              {lang === 'bn' ? 'বাপ দাদার ঠিকানা - মিয়া বাড়ি' : 'Miah Bari Lineage'}
            </h1>
            <p className="text-xs text-[#524B42] font-semibold flex items-center gap-1.5">
              <span>{lang === 'bn' ? 'গড়ামারা, সোনাগাজী, ফেনী' : 'Garamara, Sonagazi, Feni'}</span>
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#BC6C25]"></span>
              <span className="text-[#BC6C25] font-bold">
                {lang === 'bn' ? `${toBengaliOrdinal(maxGeneration)} প্রজন্ম` : `${maxGeneration} Generations`}
              </span>
            </p>
          </div>
        </div>

        {/* Global Instant Search Bar */}
        <div className="relative flex-1 max-w-md hidden md:block">
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8C6D46]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setShowSearchDropdown(true);
              }}
              onFocus={() => setShowSearchDropdown(true)}
              placeholder={
                lang === 'bn'
                  ? 'নাম, আইডি, শাখা বা পদবি দিয়ে খুঁজুন...'
                  : 'Search by name, ID, branch or role...'
              }
              className="w-full pl-10 pr-9 py-2 bg-[#FFFDF9] border border-[#E8DFC8] rounded-full text-sm text-[#2C2A29] placeholder-[#A09385] focus:outline-hidden focus:ring-2 focus:ring-[#2E5A44]/40 focus:border-[#2E5A44] shadow-2xs transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#A09385] hover:text-[#2C2A29]"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Quick Search Dropdown */}
          {showSearchDropdown && searchResults.length > 0 && (
            <div className="absolute left-0 right-0 top-full mt-2 bg-[#FFFDF9] border border-[#E8DFC8] rounded-2xl shadow-xl py-2 z-50 overflow-hidden">
              <div className="px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#8C6D46] border-b border-[#F0E8D8]">
                {lang === 'bn' ? 'অনুসন্ধান ফলাফল' : 'Quick Search Results'}
              </div>
              {searchResults.map((m) => (
                <div
                  key={m.id}
                  onClick={() => {
                    setSelectedMemberId(m.id);
                    setShowSearchDropdown(false);
                    setSearchQuery('');
                  }}
                  className="px-4 py-2.5 hover:bg-[#F5EFE6] cursor-pointer flex items-center gap-3 transition-colors"
                >
                  <img
                    src={getMemberPhoto(m.photo, m.gender, m.nameEn)}
                    alt={m.nameEn}
                    className="w-9 h-9 rounded-full object-cover border border-[#E8DFC8]"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-semibold text-[#2C2A29] truncate">
                      {lang === 'bn' ? m.nameBn : m.nameEn}
                    </div>
                    <div className="text-xs text-[#6B5E52] flex items-center gap-2">
                      <span>{m.memberId}</span>
                      <span>•</span>
                      <span>{m.branch}</span>
                    </div>
                  </div>
                </div>
              ))}
              <div
                onClick={() => {
                  setCurrentTab('search');
                  setShowSearchDropdown(false);
                }}
                className="px-4 py-2 text-center text-xs font-semibold text-[#2E5A44] bg-[#F5EFE6]/60 hover:bg-[#F5EFE6] cursor-pointer border-t border-[#F0E8D8]"
              >
                {lang === 'bn' ? 'সব ফলাফল বিস্তারিত দেখুন →' : 'View all search results →'}
              </div>
            </div>
          )}
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Language Switcher */}
          <button
            onClick={() => setLang(lang === 'bn' ? 'en' : 'bn')}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FFFDF9] border border-[#E8DFC8] text-xs font-semibold text-[#5C4033] hover:bg-[#F5EFE6] transition-colors shadow-2xs cursor-pointer"
            title={lang === 'bn' ? 'Switch to English' : 'ইংরেজিতে পরিবর্তন করুন'}
          >
            <Languages className="w-3.5 h-3.5 text-[#2E5A44]" />
            <span>{lang === 'bn' ? 'English' : 'বাংলা'}</span>
          </button>

          {/* Excel / CSV Bulk Import (Admin Only) */}
          {isAdmin && (
            <button
              onClick={() => setShowBulkCsvModal(true)}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#283618] text-[#FDFBF7] text-xs font-bold shadow-xs hover:bg-[#1E2912] transition-colors cursor-pointer"
              title={lang === 'bn' ? 'এক্সেল বা CSV দ্বারা আপলোড' : 'Bulk Import Family Tree (Excel/CSV)'}
            >
              <FileSpreadsheet className="w-3.5 h-3.5 text-[#BC6C25]" />
              <span className="hidden md:inline">{lang === 'bn' ? 'এক্সেল / CSV আপলোড' : 'Excel/CSV Import'}</span>
            </button>
          )}

          {/* Export & Print */}
          <button
            onClick={() => setCurrentTab('export')}
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FFFDF9] border border-[#E8DFC8] text-xs font-semibold text-[#5C4033] hover:bg-[#F5EFE6] transition-colors shadow-2xs cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5 text-[#8C6D46]" />
            <span>{lang === 'bn' ? 'প্রিন্ট / ডাউনলোড' : 'Export'}</span>
          </button>

          {/* Admin Auth Toggle */}
          {isAdmin ? (
            <div className="flex items-center gap-2">
              <button
                onClick={() => setCurrentTab('admin')}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#2E5A44] text-[#F5EFE6] text-xs font-semibold shadow-xs hover:bg-[#1E3E2E] transition-colors cursor-pointer"
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>{lang === 'bn' ? 'এডমিন প্যানেল' : 'Admin Area'}</span>
              </button>
              <button
                onClick={logoutAdmin}
                className="px-2.5 py-1.5 rounded-full bg-[#FFFDF9] border border-[#E8DFC8] text-xs text-[#A09385] hover:text-[#2C2A29] cursor-pointer"
                title={lang === 'bn' ? 'এডমিন থেকে বের হন' : 'Logout Admin'}
              >
                {lang === 'bn' ? 'লগআউট' : 'Logout'}
              </button>
            </div>
          ) : (
            <button
              onClick={() => setShowAdminLogin(true)}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FFFDF9] border border-[#E8DFC8] text-xs font-semibold text-[#5C4033] hover:bg-[#F5EFE6] transition-colors shadow-2xs cursor-pointer"
            >
              <Shield className="w-3.5 h-3.5 text-[#8C6D46]" />
              <span>{lang === 'bn' ? 'এডমিন লগইন' : 'Admin Login'}</span>
            </button>
          )}
        </div>
      </div>

      {/* Admin Login Modal */}
      {showAdminLogin && <AdminLoginModal onClose={() => setShowAdminLogin(false)} />}

      {/* Bulk Excel/CSV Import Modal */}
      {showBulkCsvModal && <BulkCSVImportModal onClose={() => setShowBulkCsvModal(false)} />}
    </header>
  );
};

export default Header;
