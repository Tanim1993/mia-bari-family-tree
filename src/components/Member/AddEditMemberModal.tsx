import React, { useState } from 'react';
import ReactDOM from 'react-dom';
import { useFamily } from '../../context/FamilyContext';
import { FamilyMember, Gender, LivingStatus } from '../../types/family';
import { X, Save, User, Calendar, MapPin, Briefcase, Phone, Mail, Shield } from 'lucide-react';

interface Props {
  memberToEdit?: FamilyMember;
  onClose: () => void;
}

export const AddEditMemberModal: React.FC<Props> = ({ memberToEdit, onClose }) => {
  const { addMember, updateMember, members, lang } = useFamily();

  const [nameEn, setNameEn] = useState(memberToEdit?.nameEn || '');
  const [nameBn, setNameBn] = useState(memberToEdit?.nameBn || '');
  const [nickname, setNickname] = useState(memberToEdit?.nickname || '');
  const [gender, setGender] = useState<Gender>(memberToEdit?.gender || 'male');
  const [livingStatus, setLivingStatus] = useState<LivingStatus>(memberToEdit?.livingStatus || 'living');
  const [dob, setDob] = useState(memberToEdit?.dob || '');
  const [dod, setDod] = useState(memberToEdit?.dod || '');
  const [generation, setGeneration] = useState(memberToEdit?.generation || 5);
  const [branch, setBranch] = useState(memberToEdit?.branch || 'Bashir Ahmed Branch');
  const [profession, setProfession] = useState(memberToEdit?.profession || '');
  const [education, setEducation] = useState(memberToEdit?.education || '');
  const [currentLocation, setCurrentLocation] = useState(memberToEdit?.currentLocation || '');
  const [phone, setPhone] = useState(memberToEdit?.phone || '');
  const [email, setEmail] = useState(memberToEdit?.email || '');
  const [bioEn, setBioEn] = useState(memberToEdit?.bio || '');
  const [fatherId, setFatherId] = useState(memberToEdit?.fatherId || '');
  const [motherId, setMotherId] = useState(memberToEdit?.motherId || '');
  const [photo, setPhoto] = useState(memberToEdit?.photo || '');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nameEn || !nameBn) {
      alert(lang === 'bn' ? 'দয়া করে ইংরেজি ও বাংলা নাম প্রদান করুন।' : 'Please enter both English and Bengali names.');
      return;
    }

    if (memberToEdit) {
      updateMember({
        ...memberToEdit,
        nameEn,
        nameBn,
        nickname,
        gender,
        livingStatus,
        dob,
        dod,
        generation,
        branch,
        profession,
        education,
        currentLocation,
        phone,
        email,
        bio: bioEn,
        fatherId: fatherId || undefined,
        motherId: motherId || undefined,
        photo
      });
    } else {
      addMember({
        nameEn,
        nameBn,
        nickname,
        gender,
        livingStatus,
        dob,
        dod,
        generation,
        branch,
        profession,
        education,
        currentLocation,
        phone,
        email,
        bio: bioEn,
        fatherId: fatherId || undefined,
        motherId: motherId || undefined,
        photo,
        spouseIds: [],
        childrenIds: [],
        siblingIds: [],
        skills: [],
        achievements: [],
        lifeEvents: [],
        tags: ['Family Member'],
        contactPrivacy: 'family'
      });
    }
    onClose();
  };

  return ReactDOM.createPortal(
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-[#FFFDF9] border border-[#E6DFD3] w-full max-w-3xl rounded-3xl shadow-2xl overflow-hidden my-8 animate-in fade-in zoom-in duration-200">
        {/* Header */}
        <div className="px-6 py-5 bg-[#283618] text-[#FDFBF7] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <User className="w-6 h-6 text-[#BC6C25]" />
            <h2 className="text-xl font-bold font-display">
              {memberToEdit
                ? lang === 'bn' ? 'সদস্যের তথ্য হালনাগাদ করুন' : 'Edit Family Member'
                : lang === 'bn' ? 'নতুন পারিবারিক সদস্য যোগ করুন' : 'Add New Family Member'}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-white/10 text-[#FDFBF7] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6 max-h-[80vh] overflow-y-auto no-scrollbar">
          {/* Basic Names */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#1E1D1B] mb-1">
                Name (English) *
              </label>
              <input
                type="text"
                required
                value={nameEn}
                onChange={(e) => setNameEn(e.target.value)}
                placeholder="e.g. Major Miah Ahmed"
                className="w-full px-3.5 py-2.5 bg-white border border-[#E6DFD3] rounded-xl text-sm font-medium text-[#1E1D1B] focus:border-[#283618] focus:outline-hidden"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#1E1D1B] mb-1">
                নাম (বাংলা) *
              </label>
              <input
                type="text"
                required
                value={nameBn}
                onChange={(e) => setNameBn(e.target.value)}
                placeholder="যেমন: মেজর মিয়া আহমেদ"
                className="w-full px-3.5 py-2.5 bg-white border border-[#E6DFD3] rounded-xl text-sm font-medium text-[#1E1D1B] focus:border-[#283618] focus:outline-hidden"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#1E1D1B] mb-1">
                Gender / লিঙ্গ
              </label>
              <select
                value={gender}
                onChange={(e) => setGender(e.target.value as Gender)}
                className="w-full px-3.5 py-2.5 bg-white border border-[#E6DFD3] rounded-xl text-sm font-medium text-[#1E1D1B] focus:border-[#283618] focus:outline-hidden"
              >
                <option value="male">Male (পুরুষ)</option>
                <option value="female">Female (নারী)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#1E1D1B] mb-1">
                Living Status
              </label>
              <select
                value={livingStatus}
                onChange={(e) => setLivingStatus(e.target.value as LivingStatus)}
                className="w-full px-3.5 py-2.5 bg-white border border-[#E6DFD3] rounded-xl text-sm font-medium text-[#1E1D1B] focus:border-[#283618] focus:outline-hidden"
              >
                <option value="living">Living (জীবিত)</option>
                <option value="deceased">Deceased / Late (প্রয়াত/মরহুম)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#1E1D1B] mb-1">
                Generation (১-৭)
              </label>
              <input
                type="number"
                min={1}
                max={10}
                value={generation}
                onChange={(e) => setGeneration(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 bg-white border border-[#E6DFD3] rounded-xl text-sm font-medium text-[#1E1D1B] focus:border-[#283618] focus:outline-hidden"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#1E1D1B] mb-1">
                Family Branch / বংশের শাখা
              </label>
              <input
                type="text"
                value={branch}
                onChange={(e) => setBranch(e.target.value)}
                placeholder="Bashir Ahmed Branch"
                className="w-full px-3.5 py-2.5 bg-white border border-[#E6DFD3] rounded-xl text-sm font-medium text-[#1E1D1B] focus:border-[#283618] focus:outline-hidden"
              />
            </div>

            <div className="col-span-1 sm:col-span-2 bg-[#FAF8F5] border border-[#E6DFD3] rounded-2xl p-4">
              <label className="block text-xs font-bold uppercase tracking-wider text-[#BC6C25] mb-2">
                Member Profile Photo / ছবি
              </label>
              <div className="flex flex-col sm:flex-row items-center gap-4">
                <div className="w-16 h-16 rounded-2xl overflow-hidden border-2 border-[#283618] bg-[#E6DFD3] shrink-0 flex items-center justify-center">
                  {photo ? (
                    <img src={photo} alt="Preview" className="w-full h-full object-cover" />
                  ) : (
                    <User className="w-8 h-8 text-[#A09385]" />
                  )}
                </div>
                <div className="flex-1 space-y-2 w-full">
                  <div className="flex flex-wrap items-center gap-2">
                    <label className="px-4 py-2 bg-[#283618] text-[#FDFBF7] text-xs font-bold rounded-xl cursor-pointer hover:bg-[#1E2912] transition-colors">
                      Upload Photo File
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            const reader = new FileReader();
                            reader.onloadend = () => {
                              if (typeof reader.result === 'string') {
                                setPhoto(reader.result);
                              }
                            };
                            reader.readAsDataURL(file);
                          }
                        }}
                      />
                    </label>
                    {photo && (
                      <button
                        type="button"
                        onClick={() => setPhoto('')}
                        className="px-3 py-2 text-xs font-bold text-rose-700 hover:bg-rose-50 rounded-xl"
                      >
                        Remove
                      </button>
                    )}
                  </div>
                  <input
                    type="url"
                    value={photo}
                    onChange={(e) => setPhoto(e.target.value)}
                    placeholder="Or paste image URL (https://...)"
                    className="w-full px-3.5 py-2 bg-white border border-[#E6DFD3] rounded-xl text-xs font-medium text-[#1E1D1B]"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Dates & Location */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#1E1D1B] mb-1">
                Date / Year of Birth
              </label>
              <input
                type="text"
                value={dob}
                onChange={(e) => setDob(e.target.value)}
                placeholder="e.g. 1952"
                className="w-full px-3.5 py-2.5 bg-white border border-[#E6DFD3] rounded-xl text-sm font-medium text-[#1E1D1B] focus:border-[#283618] focus:outline-hidden"
              />
            </div>

            {livingStatus === 'deceased' && (
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#1E1D1B] mb-1">
                  Year of Passing
                </label>
                <input
                  type="text"
                  value={dod}
                  onChange={(e) => setDod(e.target.value)}
                  placeholder="e.g. 2018"
                  className="w-full px-3.5 py-2.5 bg-white border border-[#E6DFD3] rounded-xl text-sm font-medium text-[#1E1D1B] focus:border-[#283618] focus:outline-hidden"
                />
              </div>
            )}

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#1E1D1B] mb-1">
                Current Location
              </label>
              <input
                type="text"
                value={currentLocation}
                onChange={(e) => setCurrentLocation(e.target.value)}
                placeholder="Dhaka, Bangladesh"
                className="w-full px-3.5 py-2.5 bg-white border border-[#E6DFD3] rounded-xl text-sm font-medium text-[#1E1D1B] focus:border-[#283618] focus:outline-hidden"
              />
            </div>
          </div>

          {/* Lineage Connections */}
          <div className="p-4 bg-[#FAF8F5] border border-[#E6DFD3] rounded-2xl space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#BC6C25]">
              Lineage Links (Father & Mother)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-[#524B42] mb-1">Select Father</label>
                <select
                  value={fatherId}
                  onChange={(e) => setFatherId(e.target.value)}
                  className="w-full px-3 py-2 bg-white border border-[#E6DFD3] rounded-xl text-xs font-medium text-[#1E1D1B]"
                >
                  <option value="">-- None / Root Ancestor --</option>
                  {members
                    .filter((m) => m.gender === 'male' && m.id !== memberToEdit?.id)
                    .map((m) => (
                      <option key={m.id} value={m.id}>
                        {m.nameEn} ({m.nameBn}) - Gen {m.generation}
                      </option>
                    ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#524B42] mb-1">Select Mother</label>
                <select
                  value={motherId}
                  onChange={(e) => setMotherId(e.target.value)}
                  className="w-full px-3 py-2 bg-white border border-[#E6DFD3] rounded-xl text-xs font-medium text-[#1E1D1B]"
                >
                  <option value="">-- None / Unknown --</option>
                  {members
                    .filter((m) => m.gender === 'female' && m.id !== memberToEdit?.id)
                    .map((m) => (
                      <option key={m.id} value={m.id}>
                        {m.nameEn} ({m.nameBn}) - Gen {m.generation}
                      </option>
                    ))}
                </select>
              </div>
            </div>
          </div>

          {/* Professional & Contact */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#1E1D1B] mb-1">
                Profession / পেশা
              </label>
              <input
                type="text"
                value={profession}
                onChange={(e) => setProfession(e.target.value)}
                placeholder="Engineer, Teacher, Business..."
                className="w-full px-3.5 py-2.5 bg-white border border-[#E6DFD3] rounded-xl text-sm font-medium text-[#1E1D1B]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#1E1D1B] mb-1">
                Phone Number
              </label>
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+8801700000000"
                className="w-full px-3.5 py-2.5 bg-white border border-[#E6DFD3] rounded-xl text-sm font-medium text-[#1E1D1B]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#1E1D1B] mb-1">
              Biography & Family Notes
            </label>
            <textarea
              rows={3}
              value={bioEn}
              onChange={(e) => setBioEn(e.target.value)}
              placeholder="Write biography, notable contributions, family history..."
              className="w-full px-3.5 py-2.5 bg-white border border-[#E6DFD3] rounded-xl text-sm text-[#1E1D1B]"
            />
          </div>

          {/* Submit Action */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#E6DFD3]">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl border border-[#E6DFD3] text-sm font-bold text-[#524B42] hover:bg-[#F3EFE6] cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-[#283618] text-[#FDFBF7] text-sm font-bold hover:bg-[#1E2912] shadow-md flex items-center gap-2 cursor-pointer"
            >
              <Save className="w-4 h-4 text-[#BC6C25]" />
              <span>{memberToEdit ? 'Save Changes' : 'Add Member'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>,
    document.body
  );
};

export default AddEditMemberModal;
