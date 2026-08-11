import React from 'react';
import { useFamily } from '../../context/FamilyContext';
import { ViewType } from '../../types/family';
import {
  GitFork,
  MoveRight,
  Rows3,
  List,
  Users,
  Target,
  GitBranch,
  Layers
} from 'lucide-react';

export const ViewSelector: React.FC = () => {
  const { currentView, setCurrentView, lang } = useFamily();

  const options: { id: ViewType; labelEn: string; labelBn: string; icon: React.ReactNode }[] = [
    { id: 'traditional', labelEn: 'Traditional Tree', labelBn: 'ঐতিহ্যবাহী বংশলতিকা', icon: <GitFork className="w-4 h-4 rotate-180" /> },
    { id: 'horizontal', labelEn: 'Horizontal Tree', labelBn: 'পাসাপাশি ভিউ', icon: <MoveRight className="w-4 h-4" /> },
    { id: 'vertical', labelEn: 'Vertical Generation', labelBn: 'উল্লম্ব প্রজন্ম ভিউ', icon: <Rows3 className="w-4 h-4" /> },
    { id: 'row', labelEn: 'Row / List View', labelBn: 'সহজ তালিকা (মোবাইল)', icon: <List className="w-4 h-4" /> },
    { id: 'specific_family', labelEn: 'Specific Family', labelBn: 'একক পরিবার ভিউ', icon: <Users className="w-4 h-4" /> },
    { id: 'individual', labelEn: 'Individual Radial', labelBn: 'কেন্দ্রিক সম্পর্ক ভিউ', icon: <Target className="w-4 h-4" /> },
    { id: 'branch', labelEn: 'Family Branch', labelBn: 'শাখাভিত্তিক ভিউ', icon: <GitBranch className="w-4 h-4" /> },
    { id: 'generation', labelEn: 'Generation Group', labelBn: 'প্রজন্ম গ্রুপ ভিউ', icon: <Layers className="w-4 h-4" /> },
  ];

  return (
    <div className="bg-[#FFFDF9] border border-[#E8DFC8] rounded-2xl p-2.5 shadow-2xs mb-6">
      <div className="text-xs font-semibold uppercase tracking-wider text-[#8C6D46] px-2 mb-2 flex items-center justify-between">
        <span>{lang === 'bn' ? 'বংশলতিকা প্রদর্শন লেআউট' : 'Family Tree View Layouts'}</span>
        <span className="text-[11px] text-[#A09385] font-normal">{options.length} {lang === 'bn' ? 'টি অপশন' : 'Options'}</span>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-1.5">
        {options.map((opt) => {
          const active = currentView === opt.id;
          return (
            <button
              key={opt.id}
              onClick={() => setCurrentView(opt.id)}
              className={`flex flex-col items-center justify-center p-2 rounded-xl text-xs font-medium text-center transition-all cursor-pointer ${
                active
                  ? 'bg-[#2E5A44] text-[#F5EFE6] shadow-xs font-semibold scale-[1.02]'
                  : 'bg-[#FAF8F5] text-[#5C4033] hover:bg-[#F5EFE6] hover:text-[#2C2A29] border border-[#E8DFC8]/60'
              }`}
            >
              <span className={`mb-1 ${active ? 'text-[#F5EFE6]' : 'text-[#8C6D46]'}`}>{opt.icon}</span>
              <span className="line-clamp-1">{lang === 'bn' ? opt.labelBn : opt.labelEn}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default ViewSelector;
