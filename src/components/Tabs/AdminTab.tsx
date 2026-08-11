import React, { useState } from 'react';
import { useFamily } from '../../context/FamilyContext';
import { Plus, Edit, Trash2, RefreshCw, ShieldCheck, UserCheck, AlertTriangle, FileSpreadsheet, Download } from 'lucide-react';
import AddEditMemberModal from '../Member/AddEditMemberModal';
import BulkCSVImportModal from '../Member/BulkCSVImportModal';
import { getMemberPhoto } from '../../utils/avatar';
import { downloadCSVTemplate } from '../../utils/csvImporter';

import { toBengaliNumeral } from '../../utils/formatters';

export const AdminTab: React.FC = () => {
  const { members, resetToDefaultData, clearAllMembersData, deleteMember, setSelectedMemberId, lang, maxGeneration } = useFamily();
  const [showAddModal, setShowAddModal] = useState(false);
  const [showBulkCsvModal, setShowBulkCsvModal] = useState(false);
  const [showClearConfirmModal, setShowClearConfirmModal] = useState(false);
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);

  const [showResetBanner, setShowResetBanner] = useState(false);
  const [showClearBanner, setShowClearBanner] = useState(false);

  const handleReset = () => {
    resetToDefaultData();
    setShowResetBanner(true);
    setTimeout(() => setShowResetBanner(false), 5000);
  };

  const handleConfirmClearAll = () => {
    clearAllMembersData();
    setShowClearConfirmModal(false);
    setShowClearBanner(true);
    setTimeout(() => setShowClearBanner(false), 5000);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Admin Title Header */}
      <div className="bg-[#283618] text-[#FDFBF7] rounded-3xl p-6 sm:p-8 shadow-md flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <ShieldCheck className="w-5 h-5 text-[#BC6C25]" />
            <span className="text-xs font-bold uppercase tracking-widest text-[#BC6C25]">
              System Control Panel
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold font-display">
            {lang === 'bn' ? 'এডমিন ব্যবস্থাপনা কন্ট্রোল সেন্টার' : 'Family Management Center'}
          </h1>
          <p className="text-xs text-[#D4C9B8] font-semibold mt-1">
            {lang === 'bn' ? 'সদস্য যোগ, সম্পাদনা, পারিবারিক সম্পর্ক সংশোধন ও তথ্য ডাটাবেজ পরিচালনা করুন।' : 'Manage, edit, add members, update lineages, and manage data.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={() => setShowBulkCsvModal(true)}
            className="px-5 py-2.5 rounded-2xl bg-[#DDA15E] text-[#1E1D1B] font-bold text-xs flex items-center gap-2 hover:bg-[#c28c4b] shadow-md cursor-pointer transition-colors"
          >
            <FileSpreadsheet className="w-4 h-4 text-[#283618]" />
            <span>{lang === 'bn' ? 'এক্সেল / CSV আপলোড' : 'Bulk Excel/CSV Import'}</span>
          </button>

          <button
            onClick={() => setShowAddModal(true)}
            className="px-5 py-2.5 rounded-2xl bg-[#BC6C25] text-white font-bold text-xs flex items-center gap-2 hover:bg-[#A35B1D] shadow-md cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>{lang === 'bn' ? 'নতুন সদস্য যুক্ত করুন' : 'Add New Member'}</span>
          </button>

          <button
            onClick={() => setShowClearConfirmModal(true)}
            className="px-4 py-2.5 rounded-2xl bg-rose-800 text-white font-bold text-xs flex items-center gap-1.5 hover:bg-rose-900 shadow-md transition-colors cursor-pointer"
            title="Wipe database members to upload a fresh CSV"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>{lang === 'bn' ? 'সকল তথ্য মুছুন (Clean Slate)' : 'Clear All Members'}</span>
          </button>
        </div>
      </div>

      {/* Clear Banner */}
      {showClearBanner && (
        <div className="bg-rose-50 border border-rose-200 text-rose-900 rounded-2xl p-4 flex items-center gap-2 text-xs font-bold animate-in fade-in slide-in-from-top-2 duration-300">
          <Trash2 className="w-5 h-5 text-rose-600" />
          <span>
            {lang === 'bn'
              ? 'সকল সদস্য ডাটা মুছে ফেলা হয়েছে! এখন আপনি নতুন এক্সেল বা সিএসভি আপলোড করতে পারেন।'
              : 'All member records cleared! Database is completely empty and ready for your new CSV upload.'}
          </span>
        </div>
      )}

      {/* Success Notification */}
      {showResetBanner && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-900 rounded-2xl p-4 flex items-center justify-between text-xs font-bold animate-in fade-in slide-in-from-top-2 duration-300">
          <div className="flex items-center gap-2">
            <UserCheck className="w-5 h-5 text-emerald-600" />
            <span>
              {lang === 'bn'
                ? 'মূল বংশলতিকা সফলভাবে রিস্টোর ও রিসেট করা হয়েছে! সকল প্রাথমিক তথ্য উদ্ধার করা হয়েছে।'
                : 'Clean default family tree restored successfully! All original member data recovered.'}
            </span>
          </div>
        </div>
      )}

      {/* Revert / Undo Alert Banner */}
      <div className="bg-amber-50 border border-amber-200 rounded-3xl p-5 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-amber-200/70 text-amber-900 flex items-center justify-center shrink-0">
            <AlertTriangle className="w-5 h-5 text-amber-800" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-amber-950">
              {lang === 'bn' ? 'ফাইল আপলোডে ভুল বা তথ্য এলোমেলো হয়েছে?' : 'Need to revert a messy CSV import or reset data?'}
            </h4>
            <p className="text-xs text-amber-800 font-medium mt-0.5">
              {lang === 'bn'
                ? `১-ক্লিকে পূর্বের মূল ${toBengaliNumeral(maxGeneration)}-প্রজন্মের বিশুদ্ধ বংশলতিকায় ফিরে যেতে নীচের "রিস্টোর" বাটনে চাপুন।`
                : 'Click "Revert Data" to instantly clean up duplicate imports and restore original family records.'}
            </p>
          </div>
        </div>

        <button
          onClick={handleReset}
          className="px-4 py-2.5 bg-amber-800 hover:bg-amber-900 text-white font-bold rounded-2xl text-xs flex items-center gap-2 shrink-0 transition-colors cursor-pointer shadow-xs"
        >
          <RefreshCw className="w-4 h-4" />
          <span>{lang === 'bn' ? 'মূল বংশলতিকায় রিস্টোর (Revert)' : 'Revert to Clean Tree'}</span>
        </button>
      </div>

      {/* Bulk Import Card Banner */}
      <div className="bg-white border border-[#E6DFD3] rounded-3xl p-6 shadow-xs flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-[#283618] text-[#FDFBF7] flex items-center justify-center shrink-0 shadow-sm">
            <FileSpreadsheet className="w-7 h-7 text-[#BC6C25]" />
          </div>
          <div className="space-y-1">
            <h3 className="text-lg font-bold font-display text-[#1E1D1B]">
              {lang === 'bn' ? 'সম্পূর্ণ বংশ তালিকা এক্সেল বা CSV ফাইল থেকে আপলোড করুন' : 'Upload Full Family Tree via Excel or CSV Format'}
            </h3>
            <p className="text-xs text-[#524B42]">
              {lang === 'bn'
                ? 'এককভাবে সদস্য যুক্ত করার ঝামেলা এড়িয়ে এক্সেল ফাইল এর সাহায্যে পুরো পরিবার এর তথ্য ২ ক্লিকে ডাটাবেজে যুক্ত করুন।'
                : 'Skip manual entry! Fill out our standardized Excel template and import dozens of members at once with automatic relationship linking.'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={() => downloadCSVTemplate(members)}
            className="px-4 py-2.5 rounded-2xl border border-[#E6DFD3] bg-[#FAF8F5] text-[#1E1D1B] font-bold text-xs flex items-center gap-2 hover:bg-[#F3EFE6] cursor-pointer"
          >
            <Download className="w-4 h-4 text-[#BC6C25]" />
            <span>{lang === 'bn' ? 'বর্তমান বংশলতিকা ডাউনলোড' : 'Download Current Tree CSV'}</span>
          </button>
          <button
            onClick={() => setShowBulkCsvModal(true)}
            className="px-5 py-2.5 rounded-2xl bg-[#283618] text-[#FDFBF7] font-bold text-xs flex items-center gap-2 hover:bg-[#1E2912] shadow-sm cursor-pointer"
          >
            <FileSpreadsheet className="w-4 h-4 text-[#BC6C25]" />
            <span>{lang === 'bn' ? 'ফাইল আপলোড করুন' : 'Upload CSV / Excel'}</span>
          </button>
        </div>
      </div>

      {/* Members Management Table */}
      <div className="bg-white border border-[#E6DFD3] rounded-3xl p-6 shadow-xs space-y-4">
        <h3 className="text-lg font-bold font-display text-[#1E1D1B]">
          {lang === 'bn' ? 'নিবন্ধিত সদস্য তালিকা (' + members.length + ' জন)' : 'Registered Family Members (' + members.length + ' Total)'}
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b-2 border-[#1E1D1B] bg-[#FAF8F5]">
                <th className="py-3 px-3 font-bold text-[#1E1D1B]">Photo</th>
                <th className="py-3 px-3 font-bold text-[#1E1D1B]">ID</th>
                <th className="py-3 px-3 font-bold text-[#1E1D1B]">Name</th>
                <th className="py-3 px-3 font-bold text-[#1E1D1B]">Gen</th>
                <th className="py-3 px-3 font-bold text-[#1E1D1B]">Branch</th>
                <th className="py-3 px-3 font-bold text-[#1E1D1B] text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {members.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-[#8C8275]">
                    <div className="space-y-3">
                      <FileSpreadsheet className="w-8 h-8 text-[#BC6C25] mx-auto opacity-70" />
                      <p className="text-sm font-bold text-[#1E1D1B]">
                        {lang === 'bn' ? 'ডাটাবেজে বর্তমানে কোনো সদস্যের তথ্য নেই' : 'No members currently in database'}
                      </p>
                      <p className="text-xs text-[#524B42] max-w-sm mx-auto">
                        {lang === 'bn'
                          ? 'আপনার নতুন সিএসভি বা এক্সেল ফাইল আপলোড করতে উপরে "ফাইল আপলোড করুন" বাটনে ক্লিক করুন।'
                          : 'Click "Upload CSV / Excel" above to import your new family tree data.'}
                      </p>
                      <button
                        onClick={() => setShowBulkCsvModal(true)}
                        className="px-4 py-2 rounded-xl bg-[#283618] text-[#FDFBF7] font-bold text-xs hover:bg-[#1E2912] cursor-pointer"
                      >
                        {lang === 'bn' ? 'এক্সেল / সিএসভি ফাইল আপলোড করুন' : 'Upload CSV / Excel File'}
                      </button>
                    </div>
                  </td>
                </tr>
              ) : (
                members.map((m) => (
                <tr key={m.id} className="border-b border-[#E6DFD3] hover:bg-[#FDFBF7]">
                  <td className="py-2.5 px-3">
                    <img
                      src={getMemberPhoto(m.photo, m.gender, m.nameEn)}
                      alt={m.nameEn}
                      className="w-9 h-9 rounded-full object-cover border border-[#E6DFD3]"
                    />
                  </td>
                  <td className="py-2.5 px-3 font-mono font-bold text-[#BC6C25]">{m.memberId}</td>
                  <td className="py-2.5 px-3 font-bold text-[#1E1D1B]">
                    {m.nameEn} <span className="text-[#524B42] font-normal">({m.nameBn})</span>
                  </td>
                  <td className="py-2.5 px-3">Gen {m.generation}</td>
                  <td className="py-2.5 px-3">{m.branch}</td>
                  <td className="py-2.5 px-3 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => setSelectedMemberId(m.id)}
                        className="px-3 py-1 rounded-lg bg-[#283618] text-[#FDFBF7] font-bold text-[11px] cursor-pointer"
                      >
                        Profile
                      </button>
                      <button
                        onClick={() => setDeleteTargetId(m.id)}
                        className="p-1.5 rounded-lg bg-rose-50 text-rose-700 hover:bg-rose-100 cursor-pointer transition-colors"
                        title="Delete member"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              )))}
            </tbody>
          </table>
        </div>
      </div>

      {showAddModal && <AddEditMemberModal onClose={() => setShowAddModal(false)} />}
      {showBulkCsvModal && <BulkCSVImportModal onClose={() => setShowBulkCsvModal(false)} />}

      {/* Custom Clear All Confirm Modal */}
      {showClearConfirmModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-[#FFFDF9] border border-[#E6DFD3] w-full max-w-md rounded-3xl shadow-2xl p-6 space-y-5 animate-in fade-in zoom-in duration-200">
            <div className="flex items-center gap-3 text-rose-700">
              <div className="w-10 h-10 rounded-2xl bg-rose-100 flex items-center justify-center shrink-0">
                <Trash2 className="w-5 h-5 text-rose-700" />
              </div>
              <h3 className="text-lg font-bold font-display text-[#1E1D1B]">
                {lang === 'bn' ? 'সকল ডাটা মুছে ফেলার নিশ্চিতকরণ' : 'Clear All Database Records'}
              </h3>
            </div>
            <p className="text-xs text-[#524B42] leading-relaxed">
              {lang === 'bn'
                ? 'আপনি কি নিশ্চিত যে ডাটাবেজের সকল সদস্য মুছে ফেলতে চান? নতুন করে সিএসভি/এক্সেল আপলোড করার জন্য এটি ডাটাবেজ সম্পূর্ণ ক্লিয়ার করে তৈরি করবে।'
                : 'Are you sure you want to clear ALL family members? This creates a completely clean database ready for your new CSV/Excel upload.'}
            </p>
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={() => setShowClearConfirmModal(false)}
                className="px-4 py-2 rounded-xl border border-[#D4C9B8] text-[#524B42] text-xs font-bold hover:bg-[#F2EBDC] cursor-pointer"
              >
                {lang === 'bn' ? 'বাতিল' : 'Cancel'}
              </button>
              <button
                onClick={handleConfirmClearAll}
                className="px-5 py-2 rounded-xl bg-rose-700 text-white text-xs font-bold hover:bg-rose-800 shadow-sm cursor-pointer"
              >
                {lang === 'bn' ? 'হ্যাঁ, ডাটা ক্লিয়ার করুন' : 'Yes, Clear All Data'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Custom Delete Member Confirm Modal */}
      {deleteTargetId && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-[#FFFDF9] border border-[#E6DFD3] w-full max-w-md rounded-3xl shadow-2xl p-6 space-y-5 animate-in fade-in zoom-in duration-200">
            <div className="flex items-center gap-3 text-rose-700">
              <div className="w-10 h-10 rounded-2xl bg-rose-100 flex items-center justify-center shrink-0">
                <Trash2 className="w-5 h-5 text-rose-700" />
              </div>
              <h3 className="text-lg font-bold font-display text-[#1E1D1B]">
                {lang === 'bn' ? 'সদস্য মুছে ফেলুন' : 'Delete Member'}
              </h3>
            </div>
            <p className="text-xs text-[#524B42] leading-relaxed">
              {lang === 'bn'
                ? 'আপনি কি নিশ্চিত যে এই সদস্যকে ডাটাবেজ থেকে মুছে ফেলতে চান?'
                : 'Are you sure you want to delete this member from the database?'}
            </p>
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={() => setDeleteTargetId(null)}
                className="px-4 py-2 rounded-xl border border-[#D4C9B8] text-[#524B42] text-xs font-bold hover:bg-[#F2EBDC] cursor-pointer"
              >
                {lang === 'bn' ? 'বাতিল' : 'Cancel'}
              </button>
              <button
                onClick={() => {
                  deleteMember(deleteTargetId);
                  setDeleteTargetId(null);
                }}
                className="px-5 py-2 rounded-xl bg-rose-700 text-white text-xs font-bold hover:bg-rose-800 shadow-sm cursor-pointer"
              >
                {lang === 'bn' ? 'মুছে ফেলুন' : 'Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminTab;
