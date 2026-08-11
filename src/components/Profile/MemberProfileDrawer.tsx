import React, { useState } from 'react';
import { useFamily } from '../../context/FamilyContext';
import { getMemberPhoto } from '../../utils/avatar';
import {
  X,
  User,
  Heart,
  Baby,
  Briefcase,
  GraduationCap,
  MapPin,
  Calendar,
  Phone,
  Mail,
  Award,
  Sparkles,
  ShieldAlert,
  Edit,
  Trash2,
  ChevronRight,
  Clock,
  Droplet
} from 'lucide-react';
import AddEditMemberModal from '../Member/AddEditMemberModal';

export const MemberProfileDrawer: React.FC = () => {
  const {
    selectedMemberId,
    setSelectedMemberId,
    getMemberById,
    getMemberLineage,
    lang,
    isAdmin,
    deleteMember
  } = useFamily();

  const [showEditModal, setShowEditModal] = useState(false);

  if (!selectedMemberId) return null;

  const member = getMemberById(selectedMemberId);
  if (!member) return null;

  const lineage = getMemberLineage(selectedMemberId);
  const isDeceased = member.livingStatus === 'deceased';

  const handleDelete = () => {
    deleteMember(member.id);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/40 backdrop-blur-xs flex justify-end">
      <div className="w-full max-w-2xl bg-[#FFFDF9] h-full shadow-2xl flex flex-col border-l border-[#E8DFC8] animate-in slide-in-from-right duration-300">
        {/* Drawer Header */}
        <div className="p-4 sm:p-6 bg-[#FAF8F5] border-b border-[#E8DFC8] flex items-center justify-between sticky top-0 z-10">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#2E5A44] bg-[#E8F0EA] px-3 py-1 rounded-full border border-[#2E5A44]/20">
              {lang === 'bn' ? 'সদস্য পরিচিতি প্রোফাইল' : 'Family Member Profile'}
            </span>
            <span className="text-xs font-mono font-semibold text-[#8C6D46]">{member.memberId}</span>
          </div>

          <div className="flex items-center gap-2">
            {isAdmin && (
              <>
                <button
                  onClick={() => setShowEditModal(true)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#2E5A44] text-[#F5EFE6] text-xs font-semibold hover:bg-[#1E3E2E] transition-colors cursor-pointer shadow-xs"
                >
                  <Edit className="w-3.5 h-3.5" />
                  <span>{lang === 'bn' ? 'সম্পাদনা' : 'Edit'}</span>
                </button>
                <button
                  onClick={handleDelete}
                  className="p-1.5 rounded-xl bg-rose-50 text-rose-700 hover:bg-rose-100 border border-rose-200 cursor-pointer"
                  title={lang === 'bn' ? 'মুছে ফেলুন' : 'Delete Member'}
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </>
            )}
            <button
              onClick={() => setSelectedMemberId(null)}
              className="p-2 rounded-full text-[#A09385] hover:bg-[#F5EFE6] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6 no-scrollbar">
          {/* Main Hero Card */}
          <div className="bg-gradient-to-br from-[#FAF8F5] to-[#F5EFE6] border border-[#E8DFC8] rounded-3xl p-5 sm:p-6 flex flex-col sm:flex-row items-center sm:items-start gap-5 shadow-xs relative">
            <div className="relative shrink-0">
              <img
                src={getMemberPhoto(member.photo, member.gender, member.nameEn)}
                alt={member.nameEn}
                className={`w-24 h-24 sm:w-28 sm:h-28 rounded-3xl object-cover border-4 shadow-md ${
                  isDeceased ? 'border-[#A09385] grayscale-20' : 'border-[#2E5A44]'
                }`}
              />
              <span
                className={`absolute -bottom-2 left-1/2 -translate-x-1/2 text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full shadow-2xs ${
                  isDeceased ? 'bg-[#5C4033] text-[#FAF8F5]' : 'bg-[#2E5A44] text-[#F5EFE6]'
                }`}
              >
                {isDeceased
                  ? lang === 'bn'
                    ? 'মরহুম / প্রয়াত'
                    : 'Late / Deceased'
                  : lang === 'bn'
                  ? 'জীবিত'
                  : 'Living'}
              </span>
            </div>

            <div className="flex-1 text-center sm:text-left min-w-0">
              <h2 className="text-xl sm:text-2xl font-bold font-serif text-[#2C2A29] leading-tight">
                {lang === 'bn' ? member.nameBn : member.nameEn}
              </h2>

              {member.nickname && (
                <p className="text-sm text-[#8C6D46] font-semibold mt-0.5">
                  ডাকনাম: {lang === 'bn' ? member.nicknameBn || member.nickname : member.nickname}
                </p>
              )}

              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 mt-3">
                <span className="px-2.5 py-1 rounded-full bg-[#E8F0EA] text-[#2E5A44] border border-[#2E5A44]/20 text-xs font-bold">
                  {lang === 'bn' ? `প্রজন্ম ${member.generation}` : `Gen ${member.generation}`}
                </span>
                <span className="px-2.5 py-1 rounded-full bg-[#FFFDF9] text-[#8C6D46] border border-[#E8DFC8] text-xs font-semibold">
                  {member.branch}
                </span>
                {member.bloodGroup && (
                  <span className="px-2.5 py-1 rounded-full bg-rose-50 text-rose-800 border border-rose-200 text-xs font-bold flex items-center gap-1">
                    <Droplet className="w-3 h-3 text-rose-600 fill-rose-600" />
                    <span>{member.bloodGroup}</span>
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Quick Lineage Relationships */}
          <div className="bg-[#FAF8F5] border border-[#E8DFC8] rounded-2xl p-4 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#8C6D46]">
              {lang === 'bn' ? 'নিকটতম পারিবারিক সম্পর্কধারা (Click to jump)' : 'Immediate Family Links'}
            </h3>

            {/* Parents */}
            {lineage.parents.length > 0 && (
              <div>
                <span className="text-[11px] font-semibold text-[#6B5E52] block mb-1">
                  {lang === 'bn' ? 'পিতা-মাতা:' : 'Parents:'}
                </span>
                <div className="flex flex-wrap gap-2">
                  {lineage.parents.map((p) => (
                    <button
                      key={p.id}
                      onClick={() => setSelectedMemberId(p.id)}
                      className="px-3 py-1.5 rounded-xl bg-[#FFFDF9] border border-[#E8DFC8] hover:border-[#2E5A44] text-xs font-semibold text-[#2C2A29] flex items-center gap-1.5 cursor-pointer shadow-2xs"
                    >
                      <User className="w-3.5 h-3.5 text-[#2E5A44]" />
                      <span>{lang === 'bn' ? p.nameBn : p.nameEn}</span>
                      <ChevronRight className="w-3 h-3 text-[#A09385]" />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Spouses */}
            {lineage.spouses.length > 0 && (
              <div>
                <span className="text-[11px] font-semibold text-[#6B5E52] block mb-1">
                  {lang === 'bn' ? 'স্ত্রী/স্বামী:' : 'Spouse:'}
                </span>
                <div className="flex flex-wrap gap-2">
                  {lineage.spouses.map((s) => (
                    <button
                      key={s.id}
                      onClick={() => setSelectedMemberId(s.id)}
                      className="px-3 py-1.5 rounded-xl bg-[#FFFDF9] border border-[#E8DFC8] hover:border-[#2E5A44] text-xs font-semibold text-[#2C2A29] flex items-center gap-1.5 cursor-pointer shadow-2xs"
                    >
                      <Heart className="w-3.5 h-3.5 text-[#8C6D46]" />
                      <span>{lang === 'bn' ? s.nameBn : s.nameEn}</span>
                      <ChevronRight className="w-3 h-3 text-[#A09385]" />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Children */}
            {lineage.children.length > 0 && (
              <div>
                <span className="text-[11px] font-semibold text-[#6B5E52] block mb-1">
                  {lang === 'bn' ? 'সন্তানসন্ততি:' : 'Children:'} ({lineage.children.length})
                </span>
                <div className="flex flex-wrap gap-2">
                  {lineage.children.map((c) => (
                    <button
                      key={c.id}
                      onClick={() => setSelectedMemberId(c.id)}
                      className="px-3 py-1.5 rounded-xl bg-[#FFFDF9] border border-[#E8DFC8] hover:border-[#2E5A44] text-xs font-semibold text-[#2C2A29] flex items-center gap-1.5 cursor-pointer shadow-2xs"
                    >
                      <Baby className="w-3.5 h-3.5 text-[#2E5A44]" />
                      <span>{lang === 'bn' ? c.nameBn : c.nameEn}</span>
                      <ChevronRight className="w-3 h-3 text-[#A09385]" />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Biography / Bio */}
          {(member.bioEn || member.bioBn) && (
            <div className="bg-[#FFFDF9] border border-[#E8DFC8] rounded-2xl p-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#8C6D46] mb-2 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-[#2E5A44]" />
                <span>{lang === 'bn' ? 'সংক্ষিপ্ত জীবনবৃত্তান্ত' : 'Biography & History'}</span>
              </h3>
              <p className="text-xs sm:text-sm text-[#2C2A29] leading-relaxed whitespace-pre-line font-sans">
                {lang === 'bn' ? member.bioBn || member.bioEn : member.bioEn || member.bioBn}
              </p>
            </div>
          )}

          {/* Key Facts / Attributes */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {member.dob && (
              <div className="p-3 bg-[#FAF8F5] border border-[#E8DFC8] rounded-xl flex items-center gap-3">
                <Calendar className="w-4 h-4 text-[#8C6D46] shrink-0" />
                <div>
                  <span className="text-[10px] text-[#A09385] font-semibold block uppercase">
                    {lang === 'bn' ? 'জন্ম তারিখ / সাল' : 'Date of Birth'}
                  </span>
                  <span className="text-xs font-bold text-[#2C2A29]">{member.dob}</span>
                </div>
              </div>
            )}

            {member.dod && (
              <div className="p-3 bg-[#FAF8F5] border border-[#E8DFC8] rounded-xl flex items-center gap-3">
                <Clock className="w-4 h-4 text-[#5C4033] shrink-0" />
                <div>
                  <span className="text-[10px] text-[#A09385] font-semibold block uppercase">
                    {lang === 'bn' ? 'ওফাত / প্রয়াণ' : 'Date of Passing'}
                  </span>
                  <span className="text-xs font-bold text-[#2C2A29]">{member.dod}</span>
                </div>
              </div>
            )}

            {member.profession && (
              <div className="p-3 bg-[#FAF8F5] border border-[#E8DFC8] rounded-xl flex items-center gap-3">
                <Briefcase className="w-4 h-4 text-[#8C6D46] shrink-0" />
                <div>
                  <span className="text-[10px] text-[#A09385] font-semibold block uppercase">
                    {lang === 'bn' ? 'পেশা / কর্মক্ষেত্র' : 'Profession'}
                  </span>
                  <span className="text-xs font-bold text-[#2C2A29]">
                    {lang === 'bn' ? member.professionBn || member.profession : member.profession}
                  </span>
                </div>
              </div>
            )}

            {member.education && (
              <div className="p-3 bg-[#FAF8F5] border border-[#E8DFC8] rounded-xl flex items-center gap-3">
                <GraduationCap className="w-4 h-4 text-[#8C6D46] shrink-0" />
                <div>
                  <span className="text-[10px] text-[#A09385] font-semibold block uppercase">
                    {lang === 'bn' ? 'শিক্ষাগত যোগ্যতা' : 'Education'}
                  </span>
                  <span className="text-xs font-bold text-[#2C2A29]">
                    {lang === 'bn' ? member.educationBn || member.education : member.education}
                  </span>
                </div>
              </div>
            )}

            {member.currentLocation && (
              <div className="p-3 bg-[#FAF8F5] border border-[#E8DFC8] rounded-xl flex items-center gap-3 sm:col-span-2">
                <MapPin className="w-4 h-4 text-[#2E5A44] shrink-0" />
                <div>
                  <span className="text-[10px] text-[#A09385] font-semibold block uppercase">
                    {lang === 'bn' ? 'বর্তমান আবাসস্থল' : 'Current Residence'}
                  </span>
                  <span className="text-xs font-bold text-[#2C2A29]">
                    {lang === 'bn' ? member.currentLocationBn || member.currentLocation : member.currentLocation}
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Contact Details & Privacy */}
          <div className="bg-[#FFFDF9] border border-[#E8DFC8] rounded-2xl p-4 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#8C6D46]">
                {lang === 'bn' ? 'যোগাযোগের ঠিকানা' : 'Contact Information'}
              </h3>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#E8DFC8]/60 text-[#5C4033] font-semibold">
                Privacy: {member.privacy || 'family_only'}
              </span>
            </div>

            {member.privacy === 'private' && !isAdmin ? (
              <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl flex items-center gap-2 text-xs text-amber-800">
                <ShieldAlert className="w-4 h-4 shrink-0 text-amber-600" />
                <span>
                  {lang === 'bn'
                    ? 'গোপনীয়তার সুরক্ষার জন্য মোবাইল ও ইমেইল কেবল অনুমোদিত পারিবারিক সদস্যদের নিকট দৃশ্যমান।'
                    : 'Contact details are private and hidden for general public.'}
                </span>
              </div>
            ) : (
              <div className="space-y-2">
                {member.phone && (
                  <div className="flex items-center gap-2 text-xs text-[#2C2A29]">
                    <Phone className="w-4 h-4 text-[#2E5A44]" />
                    <a href={`tel:${member.phone}`} className="font-mono font-semibold hover:underline">
                      {member.phone}
                    </a>
                  </div>
                )}
                {member.email && (
                  <div className="flex items-center gap-2 text-xs text-[#2C2A29]">
                    <Mail className="w-4 h-4 text-[#2E5A44]" />
                    <a href={`mailto:${member.email}`} className="font-mono hover:underline">
                      {member.email}
                    </a>
                  </div>
                )}
                {!member.phone && !member.email && (
                  <p className="text-xs text-[#A09385] italic">
                    {lang === 'bn' ? 'যোগাযোগের মোবাইল বা ইমেইল সংযুক্ত নেই।' : 'No phone or email provided.'}
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Life Timeline Events */}
          {member.lifeEvents && member.lifeEvents.length > 0 && (
            <div className="bg-[#FFFDF9] border border-[#E8DFC8] rounded-2xl p-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#8C6D46] mb-3">
                {lang === 'bn' ? 'জীবনের উল্লেখযোগ্য ঘটনাবলী' : 'Life Events & Timeline'}
              </h3>
              <div className="relative border-l-2 border-[#2E5A44]/30 pl-4 space-y-3">
                {member.lifeEvents.map((ev, idx) => (
                  <div key={idx} className="relative">
                    <span className="absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full bg-[#2E5A44] border-2 border-[#FFFDF9]"></span>
                    <span className="text-[10px] font-bold text-[#2E5A44] font-mono">{ev.year}</span>
                    <h4 className="text-xs font-bold text-[#2C2A29]">
                      {lang === 'bn' ? ev.titleBn || ev.title : ev.title}
                    </h4>
                    {ev.description && (
                      <p className="text-[11px] text-[#6B5E52] mt-0.5">{ev.description}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Achievements / Honors */}
          {member.achievements && member.achievements.length > 0 && (
            <div className="bg-[#FFFDF9] border border-[#E8DFC8] rounded-2xl p-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#8C6D46] mb-2 flex items-center gap-1.5">
                <Award className="w-4 h-4 text-[#8C6D46]" />
                <span>{lang === 'bn' ? 'সম্মাননা ও কৃতি অবদান' : 'Achievements & Honors'}</span>
              </h3>
              <ul className="list-disc list-inside text-xs text-[#2C2A29] space-y-1">
                {member.achievements.map((ach, idx) => (
                  <li key={idx}>{ach}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      {/* Edit Member Modal */}
      {showEditModal && (
        <AddEditMemberModal
          memberToEdit={member}
          onClose={() => setShowEditModal(false)}
        />
      )}
    </div>
  );
};

export default MemberProfileDrawer;
