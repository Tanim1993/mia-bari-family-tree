import React, { useState } from 'react';
import ReactDOM from 'react-dom';
import { useFamily } from '../../context/FamilyContext';
import { Lock, KeyRound, X, CheckCircle2, AlertCircle } from 'lucide-react';

interface Props {
  onClose: () => void;
}

export const AdminLoginModal: React.FC<Props> = ({ onClose }) => {
  const { loginAdmin, lang } = useFamily();
  const [passcode, setPasscode] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!passcode.trim()) {
      setError(lang === 'bn' ? 'অনুগ্রহ করে পাসকোড লিখুন' : 'Please enter passcode');
      return;
    }

    const ok = loginAdmin(passcode.trim());
    if (ok) {
      setSuccess(true);
      setError('');
      setTimeout(() => {
        onClose();
      }, 600);
    } else {
      setError(
        lang === 'bn'
          ? 'ভুল পাসকোড!'
          : 'Invalid passcode!'
      );
    }
  };

  return ReactDOM.createPortal(
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-[#FFFDF9] border border-[#E8DFC8] rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl relative animate-in fade-in zoom-in duration-200">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 p-2 rounded-full text-[#A09385] hover:bg-[#F5EFE6] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="w-14 h-14 rounded-2xl bg-[#E8F0EA] text-[#2E5A44] flex items-center justify-center mb-5 mx-auto">
          <Lock className="w-7 h-7 stroke-[2.2]" />
        </div>

        <h2 className="text-xl sm:text-2xl font-serif font-bold text-[#2C2A29] text-center mb-2">
          {lang === 'bn' ? 'এডমিন অ্যাক্সেস পাসকোড' : 'Admin Passcode Login'}
        </h2>
        <p className="text-xs sm:text-sm text-[#6B5E52] text-center mb-6">
          {lang === 'bn'
            ? 'নতুন সদস্য যুক্তকরণ, সম্পাদনা ও তথ্য ব্যবস্থাপনার জন্য এডমিন পিন দিন।'
            : 'Enter admin passcode to add, edit, or manage family records.'}
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[#5C4033] uppercase tracking-wider mb-2">
              {lang === 'bn' ? 'এডমিন পাসকোড' : 'Admin Passcode'}
            </label>
            <div className="relative">
              <KeyRound className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-[#8C6D46]" />
              <input
                type="password"
                value={passcode}
                onChange={(e) => {
                  setPasscode(e.target.value);
                  setError('');
                }}
                placeholder="••••••••"
                className="w-full pl-11 pr-4 py-3 bg-[#FAF8F5] border border-[#E8DFC8] rounded-2xl text-base text-[#2C2A29] font-mono focus:outline-hidden focus:ring-2 focus:ring-[#2E5A44]/40 focus:border-[#2E5A44]"
                autoFocus
              />
            </div>
          </div>

          {error && (
            <div className="flex items-center gap-2 text-xs font-medium text-rose-700 bg-rose-50 p-3 rounded-xl border border-rose-200">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {success && (
            <div className="flex items-center gap-2 text-xs font-medium text-emerald-700 bg-emerald-50 p-3 rounded-xl border border-emerald-200">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{lang === 'bn' ? 'সফলভাবে লগইন হয়েছে!' : 'Logged in successfully!'}</span>
            </div>
          )}

          <div className="pt-2">
            <button
              type="submit"
              className="w-full py-3 px-4 rounded-2xl bg-[#2E5A44] hover:bg-[#1E3E2E] text-[#F5EFE6] font-semibold text-sm shadow-md transition-all cursor-pointer"
            >
              {lang === 'bn' ? 'লগইন নিশ্চিত করুন' : 'Confirm Login'}
            </button>
          </div>
        </form>

        <div className="mt-6 pt-4 border-t border-[#F0E8D8] text-center">
          <p className="text-xs text-[#A09385]">
            {lang === 'bn'
              ? 'টিপস: সাধারণ ভিজিটররা কেবল তথ্য দেখতে ও ডাউনলোড করতে পারবেন।'
              : 'Public visitors have view-only & export access.'}
          </p>
        </div>
      </div>
    </div>,
    document.body
  );
};

export default AdminLoginModal;
