import React from 'react';
import { useFamily } from '../../context/FamilyContext';
import { Printer, Download, FileSpreadsheet, ShieldCheck, TreeDeciduous } from 'lucide-react';
import { downloadCSVTemplate } from '../../utils/csvImporter';

export const ExportTab: React.FC = () => {
  const { members, albums, properties, lang } = useFamily();

  const handlePrint = () => {
    window.print();
  };

  const handleExportCSV = () => {
    downloadCSVTemplate(members);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Title Header */}
      <div className="bg-white border border-[#E6DFD3] rounded-3xl p-6 sm:p-8 shadow-xs space-y-2">
        <h1 className="text-2xl sm:text-3xl font-bold font-display text-[#1E1D1B]">
          {lang === 'bn' ? 'প্রিন্ট ও ডিজিটাল ডাউনলোড কেন্দ্র' : 'Export & Print Center'}
        </h1>
        <p className="text-xs sm:text-sm text-[#524B42] font-semibold">
          {lang === 'bn' ? 'বংশলতিকা রিপোর্ট, সদস্য তালিকা ও সম্পূর্ণ ডাটাবেজ প্রিন্ট অথবা CSV এ রূপান্তর করুন।' : 'Generate printable PDF reports, export family member spreadsheets, or preserve lineage summaries.'}
        </p>
      </div>

      {/* Action Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white border border-[#E6DFD3] rounded-3xl p-6 shadow-2xs space-y-4 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-[#283618]/10 text-[#283618] flex items-center justify-center">
              <Printer className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold font-display text-[#1E1D1B]">
              {lang === 'bn' ? 'প্রিন্টযোগ্য পারিবারিক প্রতিবেদন' : 'Printable Family Lineage Document'}
            </h3>
            <p className="text-xs text-[#524B42] leading-relaxed">
              {lang === 'bn'
                ? 'ব্রাউজারের প্রিন্ট ডায়ালগ ব্যবহার করে সরাসরি পুরো পারিবারিক তথ্য ও বংশলতিকা হাই-রেজুলুশন পেপারে সংরক্ষণ করুন।'
                : 'Directly invoke your browser print engine formatted specifically for crisp physical copies and PDF save.'}
            </p>
          </div>

          <button
            onClick={handlePrint}
            className="w-full py-3 rounded-2xl bg-[#283618] text-[#FDFBF7] font-bold text-sm hover:bg-[#1E2912] shadow-md flex items-center justify-center gap-2 transition-all cursor-pointer"
          >
            <Printer className="w-4 h-4 text-[#BC6C25]" />
            <span>{lang === 'bn' ? 'এখনই প্রিন্ট করুন / PDF হিসেবে সেভ করুন' : 'Print / Save PDF Now'}</span>
          </button>
        </div>

        <div className="bg-white border border-[#E6DFD3] rounded-3xl p-6 shadow-2xs space-y-4 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-[#BC6C25]/10 text-[#BC6C25] flex items-center justify-center">
              <FileSpreadsheet className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold font-display text-[#1E1D1B]">
              {lang === 'bn' ? 'স্প্রেডশীট (CSV) ফাইল হিসেবে ডাউনলোড' : 'Export Member Data (CSV)'}
            </h3>
            <p className="text-xs text-[#524B42] leading-relaxed">
              {lang === 'bn'
                ? 'মাইক্রোসফট এক্সেল বা গুগল শীটে ব্যবহারের জন্য সকল সদস্যের তথ্য এক্সপোর্ট করুন।'
                : 'Download all member records as a structured CSV spreadsheet compatible with Microsoft Excel and Google Sheets.'}
            </p>
          </div>

          <button
            onClick={handleExportCSV}
            className="w-full py-3 rounded-2xl bg-[#BC6C25] text-white font-bold text-sm hover:bg-[#A35B1D] shadow-md flex items-center justify-center gap-2 transition-all cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>{lang === 'bn' ? 'CSV ফাইল ডাউনলোড করুন' : 'Export CSV File'}</span>
          </button>
        </div>
      </div>

      {/* Printable Area Preview */}
      <div className="bg-white border border-[#E6DFD3] rounded-3xl p-8 shadow-xs space-y-6">
        <div className="text-center border-b border-[#E6DFD3] pb-6 space-y-2">
          <div className="w-14 h-14 rounded-2xl bg-[#283618] text-[#FDFBF7] flex items-center justify-center mx-auto mb-2">
            <TreeDeciduous className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-bold font-display text-[#1E1D1B]">
            {lang === 'bn' ? 'বাপ দাদার ঠিকানা - ঐতিহ্যবাহী মিয়া বাড়ি বংশ তালিকা' : 'Miah Bari Ancestral Registry Summary'}
          </h2>
          <p className="text-xs text-[#524B42] font-semibold">
            Garamara, Sonagazi, Feni, Bangladesh • 7 Generations
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b-2 border-[#1E1D1B] bg-[#FAF8F5]">
                <th className="py-2.5 px-3 font-bold text-[#1E1D1B]">Member ID</th>
                <th className="py-2.5 px-3 font-bold text-[#1E1D1B]">Name (EN / BN)</th>
                <th className="py-2.5 px-3 font-bold text-[#1E1D1B]">Generation</th>
                <th className="py-2.5 px-3 font-bold text-[#1E1D1B]">Branch</th>
                <th className="py-2.5 px-3 font-bold text-[#1E1D1B]">Status</th>
              </tr>
            </thead>
            <tbody>
              {members.map((m) => (
                <tr key={m.id} className="border-b border-[#E6DFD3] hover:bg-[#FDFBF7]">
                  <td className="py-2 px-3 font-mono font-bold text-[#BC6C25]">{m.memberId}</td>
                  <td className="py-2 px-3 font-bold text-[#1E1D1B]">
                    {m.nameEn} ({m.nameBn})
                  </td>
                  <td className="py-2 px-3">Gen {m.generation}</td>
                  <td className="py-2 px-3">{m.branch}</td>
                  <td className="py-2 px-3 font-semibold">{m.livingStatus}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ExportTab;
