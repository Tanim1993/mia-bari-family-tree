import React from 'react';
import { useFamily } from '../context/FamilyContext';
import { NavigationTab } from '../types/family';
import {
  Home,
  TreeDeciduous,
  Search,
  Images,
  ShieldCheck,
  Printer
} from 'lucide-react';

export const NavigationTabs: React.FC = () => {
  const { currentTab, setCurrentTab, lang, isAdmin } = useFamily();

  const tabs: { id: NavigationTab; labelEn: string; labelBn: string; icon: React.ReactNode }[] = [
    { id: 'home', labelEn: 'Home', labelBn: 'হোম', icon: <Home className="w-4 h-4" /> },
    { id: 'tree', labelEn: 'Family Tree', labelBn: 'বংশলতিকা', icon: <TreeDeciduous className="w-4 h-4" /> },
    { id: 'search', labelEn: 'Directory', labelBn: 'সদস্য তালিকা', icon: <Search className="w-4 h-4" /> },
    { id: 'gallery', labelEn: 'Photo Gallery', labelBn: 'ছবি গ্যালারি', icon: <Images className="w-4 h-4" /> },
    { id: 'export', labelEn: 'Export & Print', labelBn: 'প্রিন্ট / ডাউনলোড', icon: <Printer className="w-4 h-4" /> },
  ];

  if (isAdmin) {
    tabs.push({
      id: 'admin',
      labelEn: 'Admin Panel',
      labelBn: 'এডমিন কন্ট্রোল',
      icon: <ShieldCheck className="w-4 h-4" />
    });
  }

  return (
    <nav className="bg-[#FDFBF7] border-b border-[#E6DFD3] px-4 sm:px-6 overflow-x-auto no-scrollbar">
      <div className="max-w-7xl mx-auto flex items-center gap-1.5 sm:gap-2 py-2.5">
        {tabs.map((tab) => {
          const active = currentTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setCurrentTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all cursor-pointer ${
                active
                  ? 'bg-[#283618] text-[#FDFBF7] shadow-xs'
                  : 'text-[#524B42] hover:bg-[#F3EFE6] hover:text-[#1E1D1B]'
              }`}
            >
              <span className={active ? 'text-[#FDFBF7]' : 'text-[#BC6C25]'}>{tab.icon}</span>
              <span>{lang === 'bn' ? tab.labelBn : tab.labelEn}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export default NavigationTabs;
