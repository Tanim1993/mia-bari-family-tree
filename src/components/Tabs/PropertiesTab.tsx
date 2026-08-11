import React, { useState } from 'react';
import { useFamily } from '../../context/FamilyContext';
import { PropertyItem } from '../../types/family';
import { Landmark, MapPin, Calendar, Plus, X, UserCheck, FileText, Edit, Trash2, Upload } from 'lucide-react';

export const PropertiesTab: React.FC = () => {
  const { properties, isAdmin, addProperty, updateProperty, deleteProperty, lang } = useFamily();
  const [selectedProperty, setSelectedProperty] = useState<PropertyItem | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingProperty, setEditingProperty] = useState<PropertyItem | null>(null);

  // Form State
  const [name, setName] = useState('');
  const [nameBn, setNameBn] = useState('');
  const [coverPhoto, setCoverPhoto] = useState('');
  const [address, setAddress] = useState('');
  const [description, setDescription] = useState('');
  const [constructionYear, setConstructionYear] = useState('');

  const handleAddProperty = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name) return;
    addProperty({
      name,
      nameBn: nameBn || name,
      coverPhoto: coverPhoto || 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&auto=format&fit=crop&q=80',
      address,
      description,
      constructionYear,
      photos: [],
      documents: []
    });
    setName('');
    setNameBn('');
    setCoverPhoto('');
    setAddress('');
    setDescription('');
    setConstructionYear('');
    setShowAddModal(false);
  };

  const handleUpdateProperty = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProperty || !editingProperty.name) return;
    updateProperty(editingProperty);
    if (selectedProperty?.id === editingProperty.id) {
      setSelectedProperty(editingProperty);
    }
    setEditingProperty(null);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Title Header */}
      <div className="bg-white border border-[#E6DFD3] rounded-3xl p-6 sm:p-8 shadow-xs flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold font-display text-[#1E1D1B]">
            {lang === 'bn' ? 'ঐতিহাসিক বাস্তু, দীঘি ও পারিবারিক সম্পত্তি' : 'Ancestral Homesteads & Lands'}
          </h1>
          <p className="text-xs sm:text-sm text-[#524B42] font-semibold mt-1">
            {lang === 'bn' ? 'মিয়া বাড়ির মূল জামে মসজিদ, ঐতিহ্যবাহী দীঘি, হাই স্কুল ও ঐতিহাসিক ভিটাসমূহ' : 'Historical homesteads, ponds, mosques, and heritage lands in Garamara, Feni.'}
          </p>
        </div>

        {isAdmin && (
          <button
            onClick={() => setShowAddModal(true)}
            className="px-5 py-2.5 rounded-2xl bg-[#283618] text-[#FDFBF7] font-bold text-xs flex items-center gap-2 hover:bg-[#1E2912] shadow-md cursor-pointer"
          >
            <Plus className="w-4 h-4 text-[#BC6C25]" />
            <span>{lang === 'bn' ? 'নতুন সম্পত্তি যোগ করুন' : 'Add Property'}</span>
          </button>
        )}
      </div>

      {/* Property Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {properties.map((prop) => (
          <div
            key={prop.id}
            className="group bg-white border border-[#E6DFD3] hover:border-[#283618] rounded-3xl overflow-hidden shadow-2xs hover:shadow-lg transition-all cursor-pointer flex flex-col justify-between"
          >
            <div onClick={() => setSelectedProperty(prop)} className="h-52 overflow-hidden relative">
              <img
                src={prop.coverPhoto}
                alt={prop.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <span className="absolute top-3 right-3 px-3 py-1 rounded-full bg-[#1E1D1B]/80 text-[#FDFBF7] text-xs font-bold backdrop-blur-xs">
                {prop.constructionYear || 'Ancestral'}
              </span>
            </div>

            <div className="p-6 flex-1 flex flex-col justify-between space-y-3">
              <div onClick={() => setSelectedProperty(prop)}>
                <h3 className="text-xl font-bold font-display text-[#1E1D1B] group-hover:text-[#BC6C25] transition-colors">
                  {lang === 'bn' ? prop.nameBn : prop.name}
                </h3>

                <p className="text-xs text-[#524B42] line-clamp-3 mt-2 leading-relaxed">
                  {lang === 'bn' ? prop.descriptionBn || prop.description : prop.description}
                </p>
              </div>

              <div className="pt-3 border-t border-[#E6DFD3]/60 flex items-center justify-between text-xs font-semibold text-[#BC6C25]">
                <div className="flex items-center gap-1.5 truncate">
                  <MapPin className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">{lang === 'bn' ? prop.addressBn || prop.address : prop.address}</span>
                </div>

                <div className="flex items-center gap-2">
                  {isAdmin && (
                    <>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setEditingProperty(prop);
                        }}
                        className="p-1.5 rounded-lg text-[#283618] hover:bg-[#F3EFE6]"
                        title="Edit Property"
                      >
                        <Edit className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          if (window.confirm(`Delete property "${prop.name}"?`)) deleteProperty(prop.id);
                        }}
                        className="p-1.5 rounded-lg text-rose-700 hover:bg-rose-50"
                        title="Delete Property"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </>
                  )}
                  <span onClick={() => setSelectedProperty(prop)} className="font-bold shrink-0">Details →</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Selected Property Detail Modal */}
      {selectedProperty && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-[#FFFDF9] border border-[#E6DFD3] w-full max-w-3xl rounded-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="relative h-64 overflow-hidden">
              <img src={selectedProperty.coverPhoto} alt={selectedProperty.name} className="w-full h-full object-cover" />
              <button
                onClick={() => setSelectedProperty(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-black/50 text-white hover:bg-black/80 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold font-display text-[#1E1D1B]">
                  {lang === 'bn' ? selectedProperty.nameBn : selectedProperty.name}
                </h2>
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-[#283618] text-white text-xs font-bold">
                    Est. {selectedProperty.constructionYear || 'Ancestral Era'}
                  </span>
                  {isAdmin && (
                    <button
                      onClick={() => setEditingProperty(selectedProperty)}
                      className="px-3 py-1 bg-[#BC6C25] text-white rounded-full text-xs font-bold cursor-pointer flex items-center gap-1"
                    >
                      <Edit className="w-3 h-3" />
                      <span>Edit</span>
                    </button>
                  )}
                </div>
              </div>

              <p className="text-xs font-bold text-[#BC6C25] flex items-center gap-1">
                <MapPin className="w-4 h-4" />
                <span>{lang === 'bn' ? selectedProperty.addressBn || selectedProperty.address : selectedProperty.address}</span>
              </p>

              <div className="bg-white border border-[#E6DFD3] rounded-2xl p-4">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#524B42] mb-1">
                  Description & Cultural Significance
                </h3>
                <p className="text-sm text-[#1E1D1B] leading-relaxed">
                  {lang === 'bn' ? selectedProperty.descriptionBn || selectedProperty.description : selectedProperty.description}
                </p>
              </div>

              {selectedProperty.history && (
                <div className="bg-[#FDFBF7] border border-[#E6DFD3] rounded-2xl p-4">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#BC6C25] mb-1">
                    Historical Background
                  </h3>
                  <p className="text-sm text-[#1E1D1B] leading-relaxed">
                    {lang === 'bn' ? selectedProperty.historyBn || selectedProperty.history : selectedProperty.history}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Add Property Modal with Local File Upload */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-[#FFFDF9] border border-[#E6DFD3] w-full max-w-lg rounded-3xl p-6 shadow-xl space-y-4">
            <h3 className="text-lg font-bold font-display text-[#1E1D1B]">Add Ancestral Property</h3>
            <form onSubmit={handleAddProperty} className="space-y-3">
              <input
                type="text"
                required
                placeholder="Property Name (English)"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-white border border-[#E6DFD3] rounded-xl text-sm font-medium"
              />
              <input
                type="text"
                placeholder="Property Name (Bengali)"
                value={nameBn}
                onChange={(e) => setNameBn(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-white border border-[#E6DFD3] rounded-xl text-sm font-medium"
              />
              <input
                type="text"
                placeholder="Address / Location"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-white border border-[#E6DFD3] rounded-xl text-sm font-medium"
              />
              <textarea
                placeholder="Description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-white border border-[#E6DFD3] rounded-xl text-sm font-medium"
              />
              <input
                type="text"
                placeholder="Construction / Establishment Year"
                value={constructionYear}
                onChange={(e) => setConstructionYear(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-white border border-[#E6DFD3] rounded-xl text-sm font-medium"
              />

              {/* Photo Upload or URL */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-[#524B42]">Property Photo</label>
                <div className="flex items-center gap-2">
                  <label className="px-3.5 py-2 bg-[#283618] text-white text-xs font-bold rounded-xl cursor-pointer hover:bg-[#1E2912]">
                    Choose Photo File
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          const reader = new FileReader();
                          reader.onloadend = () => {
                            if (typeof reader.result === 'string') setCoverPhoto(reader.result);
                          };
                          reader.readAsDataURL(file);
                        }
                      }}
                    />
                  </label>
                  <input
                    type="url"
                    placeholder="Or paste Image URL"
                    value={coverPhoto}
                    onChange={(e) => setCoverPhoto(e.target.value)}
                    className="flex-1 px-3.5 py-2 bg-white border border-[#E6DFD3] rounded-xl text-xs font-medium"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 border rounded-xl text-xs font-bold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#283618] text-white rounded-xl text-xs font-bold cursor-pointer"
                >
                  Save Property
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Property Modal */}
      {editingProperty && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-[#FFFDF9] border border-[#E6DFD3] w-full max-w-lg rounded-3xl p-6 shadow-xl space-y-4">
            <h3 className="text-lg font-bold font-display text-[#1E1D1B]">Edit Property Details</h3>
            <form onSubmit={handleUpdateProperty} className="space-y-3">
              <input
                type="text"
                required
                value={editingProperty.name}
                onChange={(e) => setEditingProperty({ ...editingProperty, name: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-white border border-[#E6DFD3] rounded-xl text-sm font-medium"
              />
              <input
                type="text"
                placeholder="বাংলা নাম"
                value={editingProperty.nameBn || ''}
                onChange={(e) => setEditingProperty({ ...editingProperty, nameBn: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-white border border-[#E6DFD3] rounded-xl text-sm font-medium"
              />
              <input
                type="text"
                value={editingProperty.address}
                onChange={(e) => setEditingProperty({ ...editingProperty, address: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-white border border-[#E6DFD3] rounded-xl text-sm font-medium"
              />
              <textarea
                value={editingProperty.description}
                onChange={(e) => setEditingProperty({ ...editingProperty, description: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-white border border-[#E6DFD3] rounded-xl text-sm font-medium"
              />
              <input
                type="text"
                value={editingProperty.constructionYear || ''}
                onChange={(e) => setEditingProperty({ ...editingProperty, constructionYear: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-white border border-[#E6DFD3] rounded-xl text-sm font-medium"
              />

              {/* Photo Upload or URL */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-[#524B42]">Cover Photo</label>
                <div className="flex items-center gap-2">
                  <label className="px-3.5 py-2 bg-[#283618] text-white text-xs font-bold rounded-xl cursor-pointer">
                    Change File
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
                              setEditingProperty({ ...editingProperty, coverPhoto: reader.result });
                            }
                          };
                          reader.readAsDataURL(file);
                        }
                      }}
                    />
                  </label>
                  <input
                    type="url"
                    value={editingProperty.coverPhoto}
                    onChange={(e) => setEditingProperty({ ...editingProperty, coverPhoto: e.target.value })}
                    className="flex-1 px-3.5 py-2 bg-white border border-[#E6DFD3] rounded-xl text-xs font-medium"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingProperty(null)}
                  className="px-4 py-2 border rounded-xl text-xs font-bold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#283618] text-white rounded-xl text-xs font-bold cursor-pointer"
                >
                  Update Property
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default PropertiesTab;
