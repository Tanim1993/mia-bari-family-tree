import React, { useState } from 'react';
import ReactDOM from 'react-dom';
import { useFamily } from '../../context/FamilyContext';
import { downloadCSVTemplate, parseCSVToMembers, CSVParseResult } from '../../utils/csvImporter';
import { FileSpreadsheet, Download, Upload, X, CheckCircle2, AlertCircle, FileText, Info } from 'lucide-react';

interface Props {
  onClose: () => void;
}

export const BulkCSVImportModal: React.FC<Props> = ({ onClose }) => {
  const { members, bulkAddMembers, resetToDefaultData, lang } = useFamily();

  const [rawText, setRawText] = useState('');
  const [fileFileName, setFileFileName] = useState('');
  const [parseResult, setParseResult] = useState<CSVParseResult | null>(null);
  const [importMode, setImportMode] = useState<'append' | 'replace'>('replace');
  const [isSuccess, setIsSuccess] = useState(false);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setFileFileName(file.name);
    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      if (content) {
        setRawText(content);
        const result = parseCSVToMembers(content, members);
        setParseResult(result);
      }
    };
    reader.readAsText(file);
  };

  const handleTextChange = (text: string) => {
    setRawText(text);
    if (text.trim().length > 10) {
      const result = parseCSVToMembers(text, members);
      setParseResult(result);
    } else {
      setParseResult(null);
    }
  };

  const handleExecuteImport = () => {
    if (!parseResult || parseResult.members.length === 0) return;
    bulkAddMembers(parseResult.members, importMode);
    setIsSuccess(true);
    setTimeout(() => {
      onClose();
    }, 1500);
  };

  const handleRevertData = () => {
    resetToDefaultData();
    onClose();
  };

  return ReactDOM.createPortal(
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-[#FFFDF9] border border-[#E6DFD3] w-full max-w-2xl rounded-3xl shadow-2xl p-6 sm:p-8 space-y-6 animate-in fade-in zoom-in duration-200">
        
        {/* Header */}
        <div className="flex items-start justify-between border-b border-[#E6DFD3] pb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-[#283618] text-[#FDFBF7] flex items-center justify-center shadow-sm">
              <FileSpreadsheet className="w-6 h-6 text-[#BC6C25]" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-bold font-display text-[#1E1D1B]">
                {lang === 'bn' ? 'এক্সেল / CSV দ্বারা বংশলতিকা আপলোড' : 'Bulk Family Import (Excel / CSV)'}
              </h2>
              <p className="text-xs text-[#524B42] font-semibold mt-0.5">
                {lang === 'bn'
                  ? 'একসাথে সম্পূর্ণ বংশ তালিকা বা বহু সদস্যের তথ্য ফাইল থেকে আমদানি করুন'
                  : 'Import entire family trees or multi-member datasets directly from spreadsheets.'}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-[#E6DFD3]/50 text-[#524B42] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Step 1: Download Template Banner */}
        <div className="bg-[#FAF8F5] border border-[#E6DFD3] rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Info className="w-5 h-5 text-[#BC6C25] shrink-0" />
            <div className="text-xs space-y-0.5">
              <p className="font-bold text-[#1E1D1B]">
                {lang === 'bn' ? 'প্রথমে এক্সেল নমুনা ফাইল টি ডাউনলোড করে নিন' : 'Download CSV/Excel Format Template'}
              </p>
              <p className="text-[#524B42]">
                {lang === 'bn'
                  ? 'এমএস এক্সেল বা গুগল শীটে ওপেন করে সকল সদস্যের তথ্য পূরণ করুন।'
                  : 'Open in MS Excel or Google Sheets, add member details, then save & upload.'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => downloadCSVTemplate(members)}
            className="px-4 py-2 bg-[#BC6C25] text-white rounded-xl text-xs font-bold hover:bg-[#A35B1D] shrink-0 flex items-center gap-1.5 shadow-xs cursor-pointer transition-colors"
          >
            <Download className="w-4 h-4" />
            <span>{lang === 'bn' ? 'বর্তমান বংশলতিকা CSV ডাউনলোড' : 'Export Current Tree CSV'}</span>
          </button>
        </div>

        {/* Success Alert */}
        {isSuccess ? (
          <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-2xl p-6 text-center space-y-2 animate-in fade-in">
            <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
            <h3 className="text-lg font-bold">
              {lang === 'bn' ? 'সফলভাবে আপলোড সম্পূর্ণ হয়েছে!' : 'Family Members Imported Successfully!'}
            </h3>
            <p className="text-xs font-medium">
              {parseResult?.members.length} {lang === 'bn' ? 'জন সদস্য বংশলতিকায় যুক্ত হয়েছেন।' : 'members added to lineage.'}
            </p>
          </div>
        ) : (
          <>
            {/* Step 2: Upload File or Paste CSV */}
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="block text-xs font-bold uppercase tracking-wider text-[#1E1D1B]">
                  {lang === 'bn' ? 'ফাইল নির্বাচন করুন (.csv / .tsv / .txt)' : 'Choose CSV / Spreadsheet Export File'}
                </label>

                <label className="border-2 border-dashed border-[#E6DFD3] hover:border-[#283618] bg-white rounded-2xl p-6 text-center flex flex-col items-center justify-center gap-2 cursor-pointer transition-all">
                  <Upload className="w-8 h-8 text-[#BC6C25]" />
                  <span className="text-xs font-bold text-[#1E1D1B]">
                    {fileFileName || (lang === 'bn' ? 'ব্রাউজ করতে এখানে ক্লিক করুন' : 'Click to select CSV File')}
                  </span>
                  <span className="text-[11px] text-[#524B42]">Supports UTF-8 CSV exports with Bengali text support</span>
                  <input
                    type="file"
                    accept=".csv,.tsv,.txt"
                    className="hidden"
                    onChange={handleFileUpload}
                  />
                </label>
              </div>

              {/* Paste Raw CSV Area */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold uppercase tracking-wider text-[#524B42]">
                  {lang === 'bn' ? 'অথবা সরাসরি CSV টেক্সট পেস্ট করুন' : 'Or Paste CSV Raw Text Directly'}
                </label>
                <textarea
                  rows={4}
                  value={rawText}
                  onChange={(e) => handleTextChange(e.target.value)}
                  placeholder="MemberID,Name_EN,Name_BN,Gender,Generation,Branch..."
                  className="w-full px-3.5 py-2.5 bg-white border border-[#E6DFD3] rounded-xl text-xs font-mono text-[#1E1D1B]"
                />
              </div>

              {/* Parse Preview Card */}
              {parseResult && (
                <div className="bg-[#FAF8F5] border border-[#E6DFD3] rounded-2xl p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#1E1D1B] flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      <span>{parseResult.members.length} Members Recognized</span>
                    </span>

                    <div className="flex items-center gap-2 text-xs">
                      <label className="flex items-center gap-1 font-bold text-[#1E1D1B] cursor-pointer">
                        <input
                          type="radio"
                          name="mode"
                          checked={importMode === 'append'}
                          onChange={() => setImportMode('append')}
                          className="accent-[#283618]"
                        />
                        <span>Append</span>
                      </label>
                      <label className="flex items-center gap-1 font-bold text-[#1E1D1B] cursor-pointer">
                        <input
                          type="radio"
                          name="mode"
                          checked={importMode === 'replace'}
                          onChange={() => setImportMode('replace')}
                          className="accent-rose-700"
                        />
                        <span>Replace Tree</span>
                      </label>
                    </div>
                  </div>

                  {/* Sample parsed member names */}
                  <div className="max-h-32 overflow-y-auto space-y-1 border-t border-[#E6DFD3] pt-2 text-xs">
                    {parseResult.members.slice(0, 5).map((m, idx) => (
                      <div key={idx} className="flex items-center justify-between py-1 border-b border-[#E6DFD3]/40 text-[11px]">
                        <span className="font-bold text-[#1E1D1B]">{m.nameEn} ({m.nameBn})</span>
                        <span className="font-mono text-[#BC6C25]">{m.memberId} • Gen {m.generation} • {m.gender}</span>
                      </div>
                    ))}
                    {parseResult.members.length > 5 && (
                      <p className="text-[10px] text-[#524B42] italic pt-1 text-center">
                        + {parseResult.members.length - 5} more member rows parsed...
                      </p>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Actions */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E6DFD3] pt-4">
              <button
                type="button"
                onClick={handleRevertData}
                className="px-4 py-2.5 bg-rose-50 border border-rose-200 text-rose-800 rounded-xl text-xs font-bold hover:bg-rose-100 flex items-center gap-1.5 cursor-pointer transition-colors"
                title={lang === 'bn' ? 'আগের ভুল বা দ্বৈত তথ্য মুছে দিয়ে মূল ডাটা ফেরত আনুন' : 'Reset corrupted imports back to clean default tree'}
              >
                <AlertCircle className="w-4 h-4 text-rose-600" />
                <span>{lang === 'bn' ? 'মূল বংশলতিকা রিস্টোর (Revert)' : 'Revert to Clean Tree'}</span>
              </button>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-5 py-2.5 border border-[#E6DFD3] rounded-xl text-xs font-bold text-[#524B42] hover:bg-white cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={!parseResult || parseResult.members.length === 0}
                  onClick={handleExecuteImport}
                  className="px-6 py-2.5 bg-[#283618] text-[#FDFBF7] disabled:opacity-50 rounded-xl text-xs font-bold hover:bg-[#1E2912] shadow-md cursor-pointer flex items-center gap-2"
                >
                  <FileSpreadsheet className="w-4 h-4 text-[#BC6C25]" />
                  <span>
                    {lang === 'bn' ? `${parseResult?.members.length || 0} জন সদস্য অন্তর্ভুক্ত করুন` : `Import ${parseResult?.members.length || 0} Members`}
                  </span>
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>,
    document.body
  );
};

export default BulkCSVImportModal;
