import React, { useState } from 'react';
import { useFamily } from '../../context/FamilyContext';
import { GalleryAlbum, PhotoItem } from '../../types/family';
import { Images, Calendar, Plus, X, Eye, Edit, Trash2, Upload, Camera } from 'lucide-react';

export const GalleryTab: React.FC = () => {
  const { albums, isAdmin, addAlbum, updateAlbum, deleteAlbum, addPhotoToAlbum, lang } = useFamily();

  const [activeAlbum, setActiveAlbum] = useState<GalleryAlbum | null>(null);
  const [showAddAlbum, setShowAddAlbum] = useState(false);
  const [editingAlbum, setEditingAlbum] = useState<GalleryAlbum | null>(null);
  const [showAddPhoto, setShowAddPhoto] = useState(false);

  // New Album Form State
  const [newTitle, setNewTitle] = useState('');
  const [newTitleBn, setNewTitleBn] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newCover, setNewCover] = useState('');

  // Add Photo Form State
  const [photoUrl, setPhotoUrl] = useState('');
  const [photoCaption, setPhotoCaption] = useState('');

  const handleCreateAlbum = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle) return;
    addAlbum({
      title: newTitle,
      titleBn: newTitleBn || newTitle,
      description: newDesc,
      coverPhoto: newCover || 'https://images.unsplash.com/photo-1511895426328-dc8714191300?w=600&auto=format&fit=crop&q=80',
      category: 'events',
      photos: [],
      privacy: 'family'
    });
    setNewTitle('');
    setNewTitleBn('');
    setNewDesc('');
    setNewCover('');
    setShowAddAlbum(false);
  };

  const handleUpdateAlbum = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingAlbum || !editingAlbum.title) return;
    updateAlbum(editingAlbum);
    setEditingAlbum(null);
  };

  const handleAddPhoto = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeAlbum || !photoUrl) return;
    addPhotoToAlbum(activeAlbum.id, photoUrl, photoCaption);

    // Keep activeAlbum in sync
    setActiveAlbum((prev) => {
      if (!prev) return null;
      const newPhotoObj: PhotoItem = {
        id: `p-${Date.now()}`,
        url: photoUrl,
        caption: photoCaption,
        date: new Date().toISOString().split('T')[0],
        taggedMemberIds: []
      };
      return {
        ...prev,
        photos: [newPhotoObj, ...prev.photos]
      };
    });

    setPhotoUrl('');
    setPhotoCaption('');
    setShowAddPhoto(false);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Header Banner */}
      <div className="bg-white border border-[#E6DFD3] rounded-3xl p-6 sm:p-8 shadow-xs flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold font-display text-[#1E1D1B]">
            {lang === 'bn' ? 'মিয়া বাড়ির ঐতিহাসিক ছবি ও মুহূর্ত গ্যালারি' : 'Photo Gallery & Historical Archives'}
          </h1>
          <p className="text-xs sm:text-sm text-[#524B42] font-semibold mt-1">
            {lang === 'bn' ? 'পারিবারিক অনুষ্ঠান, স্মরণীয় মিলনমেলা ও ঐতিহ্যবাহী স্থিরচিত্রসমূহ' : 'Historical portraits, family reunions, and cherished memories.'}
          </p>
        </div>

        {isAdmin && (
          <button
            onClick={() => setShowAddAlbum(true)}
            className="px-5 py-2.5 rounded-2xl bg-[#283618] text-[#FDFBF7] font-bold text-xs flex items-center gap-2 hover:bg-[#1E2912] shadow-md cursor-pointer"
          >
            <Plus className="w-4 h-4 text-[#BC6C25]" />
            <span>{lang === 'bn' ? 'নতুন অ্যালবাম তৈরি করুন' : 'Create New Album'}</span>
          </button>
        )}
      </div>

      {/* Album Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {albums.map((album) => (
          <div
            key={album.id}
            className="group bg-white border border-[#E6DFD3] hover:border-[#283618] rounded-3xl overflow-hidden shadow-2xs hover:shadow-lg transition-all cursor-pointer flex flex-col justify-between"
          >
            <div
              onClick={() => setActiveAlbum(album)}
              className="h-52 overflow-hidden relative"
            >
              <img
                src={album.coverPhoto}
                alt={album.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
              <span className="absolute bottom-3 left-4 text-[#FDFBF7] text-xs font-bold font-mono px-3 py-1 rounded-full bg-black/40 backdrop-blur-xs border border-white/20">
                {album.photos.length} {lang === 'bn' ? 'টি ছবি' : 'Photos'}
              </span>
            </div>

            <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
              <div onClick={() => setActiveAlbum(album)}>
                <h3 className="text-lg font-bold font-display text-[#1E1D1B] group-hover:text-[#BC6C25] transition-colors">
                  {lang === 'bn' ? album.titleBn || album.title : album.title}
                </h3>
                <p className="text-xs text-[#524B42] line-clamp-2 mt-1">
                  {lang === 'bn' ? album.descriptionBn || album.description : album.description}
                </p>
              </div>

              <div className="flex items-center justify-between text-xs font-semibold text-[#BC6C25] pt-2 border-t border-[#E6DFD3]/60">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{album.createdAt}</span>
                </span>

                <div className="flex items-center gap-2">
                  {isAdmin && (
                    <>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setEditingAlbum(album);
                        }}
                        className="p-1.5 rounded-lg text-[#283618] hover:bg-[#F3EFE6]"
                        title="Edit Album"
                      >
                        <Edit className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          if (window.confirm(`Delete album "${album.title}"?`)) deleteAlbum(album.id);
                        }}
                        className="p-1.5 rounded-lg text-rose-700 hover:bg-rose-50"
                        title="Delete Album"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </>
                  )}
                  <span
                    onClick={() => setActiveAlbum(album)}
                    className="flex items-center gap-1 font-bold group-hover:translate-x-1 transition-transform"
                  >
                    <span>{lang === 'bn' ? 'ছবিগুলো দেখুন' : 'View'}</span>
                    <span>→</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Active Album Modal */}
      {activeAlbum && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#FFFDF9] border border-[#E6DFD3] w-full max-w-4xl rounded-3xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col animate-in fade-in zoom-in duration-200">
            <div className="px-6 py-5 bg-[#283618] text-[#FDFBF7] flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold font-display">{lang === 'bn' ? activeAlbum.titleBn || activeAlbum.title : activeAlbum.title}</h2>
                <p className="text-xs text-[#D4C9B8]">{activeAlbum.photos.length} Photos in Album</p>
              </div>
              <div className="flex items-center gap-2">
                {isAdmin && (
                  <button
                    onClick={() => setShowAddPhoto(true)}
                    className="px-4 py-1.5 rounded-xl bg-[#BC6C25] text-white text-xs font-bold hover:bg-[#A35B1D] cursor-pointer flex items-center gap-1.5"
                  >
                    <Upload className="w-3.5 h-3.5" />
                    <span>Upload Photo</span>
                  </button>
                )}
                <button
                  onClick={() => setActiveAlbum(null)}
                  className="p-1.5 rounded-full hover:bg-white/10 text-white cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="p-6 overflow-y-auto space-y-6 flex-1 no-scrollbar">
              {activeAlbum.photos.length === 0 ? (
                <div className="text-center py-12 space-y-3">
                  <Camera className="w-12 h-12 text-[#BC6C25] mx-auto opacity-40" />
                  <p className="text-sm font-semibold text-[#524B42]">No photos in this album yet.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {activeAlbum.photos.map((photo) => (
                    <div key={photo.id} className="bg-white border border-[#E6DFD3] rounded-2xl overflow-hidden shadow-2xs group relative">
                      <img src={photo.url} alt={photo.caption} className="w-full h-48 object-cover" />
                      {photo.caption && (
                        <p className="p-3 text-xs font-medium text-[#1E1D1B] bg-[#FDFBF7]">
                          {photo.caption}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Add New Album Modal */}
      {showAddAlbum && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-[#FFFDF9] border border-[#E6DFD3] w-full max-w-md rounded-3xl p-6 shadow-xl space-y-4">
            <h3 className="text-lg font-bold font-display text-[#1E1D1B]">Create New Photo Album</h3>
            <form onSubmit={handleCreateAlbum} className="space-y-3">
              <input
                type="text"
                required
                placeholder="Album Title (English)"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-white border border-[#E6DFD3] rounded-xl text-sm font-medium"
              />
              <input
                type="text"
                placeholder="অ্যালবাম শিরোনাম (বাংলা)"
                value={newTitleBn}
                onChange={(e) => setNewTitleBn(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-white border border-[#E6DFD3] rounded-xl text-sm font-medium"
              />
              <textarea
                placeholder="Album Description"
                value={newDesc}
                onChange={(e) => setNewDesc(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-white border border-[#E6DFD3] rounded-xl text-sm font-medium"
              />

              {/* Cover Photo Upload or URL */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-[#524B42]">Cover Photo</label>
                <div className="flex items-center gap-2">
                  <label className="px-3 py-2 bg-[#283618] text-white text-xs font-bold rounded-xl cursor-pointer">
                    Upload Cover File
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          const reader = new FileReader();
                          reader.onloadend = () => {
                            if (typeof reader.result === 'string') setNewCover(reader.result);
                          };
                          reader.readAsDataURL(file);
                        }
                      }}
                    />
                  </label>
                  <input
                    type="url"
                    placeholder="Or Image URL"
                    value={newCover}
                    onChange={(e) => setNewCover(e.target.value)}
                    className="flex-1 px-3 py-2 bg-white border border-[#E6DFD3] rounded-xl text-xs"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddAlbum(false)}
                  className="px-4 py-2 border rounded-xl text-xs font-bold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#283618] text-white rounded-xl text-xs font-bold cursor-pointer"
                >
                  Save Album
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Album Modal */}
      {editingAlbum && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-[#FFFDF9] border border-[#E6DFD3] w-full max-w-md rounded-3xl p-6 shadow-xl space-y-4">
            <h3 className="text-lg font-bold font-display text-[#1E1D1B]">Edit Album Details</h3>
            <form onSubmit={handleUpdateAlbum} className="space-y-3">
              <input
                type="text"
                required
                value={editingAlbum.title}
                onChange={(e) => setEditingAlbum({ ...editingAlbum, title: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-white border border-[#E6DFD3] rounded-xl text-sm font-medium"
              />
              <input
                type="text"
                placeholder="বাংলা নাম"
                value={editingAlbum.titleBn || ''}
                onChange={(e) => setEditingAlbum({ ...editingAlbum, titleBn: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-white border border-[#E6DFD3] rounded-xl text-sm font-medium"
              />
              <textarea
                value={editingAlbum.description}
                onChange={(e) => setEditingAlbum({ ...editingAlbum, description: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-white border border-[#E6DFD3] rounded-xl text-sm font-medium"
              />

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingAlbum(null)}
                  className="px-4 py-2 border rounded-xl text-xs font-bold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#283618] text-white rounded-xl text-xs font-bold cursor-pointer"
                >
                  Update Album
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add Photo Modal with File Upload */}
      {showAddPhoto && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-[#FFFDF9] border border-[#E6DFD3] w-full max-w-md rounded-3xl p-6 shadow-xl space-y-4">
            <h3 className="text-lg font-bold font-display text-[#1E1D1B]">Add Photo to Album</h3>
            <form onSubmit={handleAddPhoto} className="space-y-3">
              <div className="space-y-2">
                <label className="block text-xs font-bold text-[#524B42]">Select Image File / Photo URL</label>
                <div className="flex items-center gap-2">
                  <label className="px-3.5 py-2 bg-[#283618] text-white text-xs font-bold rounded-xl cursor-pointer hover:bg-[#1E2912]">
                    Choose File
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          const reader = new FileReader();
                          reader.onloadend = () => {
                            if (typeof reader.result === 'string') setPhotoUrl(reader.result);
                          };
                          reader.readAsDataURL(file);
                        }
                      }}
                    />
                  </label>
                  <input
                    type="url"
                    required
                    placeholder="Or paste Image URL"
                    value={photoUrl}
                    onChange={(e) => setPhotoUrl(e.target.value)}
                    className="flex-1 px-3.5 py-2 bg-white border border-[#E6DFD3] rounded-xl text-xs font-medium"
                  />
                </div>
              </div>

              {photoUrl && (
                <div className="h-32 rounded-xl overflow-hidden border border-[#E6DFD3] relative">
                  <img src={photoUrl} alt="Preview" className="w-full h-full object-cover" />
                </div>
              )}

              <input
                type="text"
                placeholder="Photo Caption (e.g. 1982 Family Reunion)"
                value={photoCaption}
                onChange={(e) => setPhotoCaption(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-white border border-[#E6DFD3] rounded-xl text-sm font-medium"
              />

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddPhoto(false)}
                  className="px-4 py-2 border rounded-xl text-xs font-bold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#BC6C25] text-white rounded-xl text-xs font-bold cursor-pointer"
                >
                  Upload Photo
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default GalleryTab;
