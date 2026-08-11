import React, { useState } from 'react';
import { useFamily } from '../../context/FamilyContext';
import { DocumentItem } from '../../types/family';
import { FileText, Download, Plus, Shield, Calendar, BookOpen, Edit, Trash2 } from 'lucide-react';

export const DocumentsTab: React.FC = () => {
  const { documents, isAdmin, addDocument, updateDocument, deleteDocument, lang } = useFamily();
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingDoc, setEditingDoc] = useState<DocumentItem | null>(null);

  // Form state
  const [title, setTitle] = useState('');
  const [titleBn, setTitleBn] = useState('');
  const [description, setDescription] = useState('');
  const [url, setUrl] = useState('');
  const [category, setCategory] = useState<'historical_record' | 'story' | 'property_doc'>('historical_record');

  const handleAddDocument = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title) return;
    addDocument({
      title,
      titleBn: titleBn || title,
      description,
      url: url || '#',
      category,
      privacy: 'family',
      date: new Date().toISOString().split('T')[0]
    });
    setTitle('');
    setTitleBn('');
    setDescription('');
    setUrl('');
    setShowAddModal(false);
  };

  const handleUpdateDocument = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingDoc || !editingDoc.title) return;
    updateDocument(editingDoc);
    setEditingDoc(null);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Title Header */}
      <div className="bg-white border border-[#E6DFD3] rounded-3xl p-6 sm:p-8 shadow-xs flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold font-display text-[#1E1D1B]">
            {lang === 'bn' ? 'ইতিহাস, স্মৃতিকথা ও বংশীয় দলিলপত্র' : 'Historical Documents & Memoirs'}
          </h1>
          <p className="text-xs sm:text-sm text-[#524B42] font-semibold mt-1">
            {lang === 'bn' ? 'পূর্বপুরুষদের হাতে লেখা স্মৃতিকথা, দলিলপত্র ও প্রকাশিত ঐতিহাসিক তথ্যধারা' : 'Handwritten ancestral logs, deeds, marriage certificates, and written histories.'}
          </p>
        </div>

        {isAdmin && (
          <button
            onClick={() => setShowAddModal(true)}
            className="px-5 py-2.5 rounded-2xl bg-[#283618] text-[#FDFBF7] font-bold text-xs flex items-center gap-2 hover:bg-[#1E2912] shadow-md cursor-pointer"
          >
            <Plus className="w-4 h-4 text-[#BC6C25]" />
            <span>{lang === 'bn' ? 'নতুন দলিল যোগ করুন' : 'Add Document'}</span>
          </button>
        )}
      </div>

      {/* Documents List Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {documents.map((doc) => (
          <div
            key={doc.id}
            className="bg-white border border-[#E6DFD3] rounded-3xl p-6 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between space-y-4"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-full bg-[#283618]/10 text-[#283618] text-xs font-bold uppercase tracking-wider">
                  {doc.category.replace('_', ' ')}
                </span>
                {doc.date && <span className="text-xs font-mono font-bold text-[#BC6C25]">{doc.date}</span>}
              </div>

              <h3 className="text-xl font-bold font-display text-[#1E1D1B]">
                {lang === 'bn' ? doc.titleBn || doc.title : doc.title}
              </h3>

              <p className="text-xs text-[#524B42] leading-relaxed">
                {lang === 'bn' ? doc.descriptionBn || doc.description : doc.description}
              </p>
            </div>

            <div className="pt-4 border-t border-[#E6DFD3] flex items-center justify-between">
              <a
                href={doc.url}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 rounded-xl bg-[#283618] text-[#FDFBF7] text-xs font-bold hover:bg-[#1E2912] flex items-center gap-2 transition-colors cursor-pointer"
              >
                <BookOpen className="w-4 h-4 text-[#BC6C25]" />
                <span>{lang === 'bn' ? 'দলিল / নথি দেখুন' : 'View Document'}</span>
              </a>

              {isAdmin && (
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setEditingDoc(doc)}
                    className="p-1.5 rounded-lg text-[#283618] hover:bg-[#F3EFE6] cursor-pointer"
                    title="Edit Document"
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => {
                      if (window.confirm(`Delete document "${doc.title}"?`)) deleteDocument(doc.id);
                    }}
                    className="p-1.5 rounded-lg text-rose-700 hover:bg-rose-50 cursor-pointer"
                    title="Delete Document"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Add Document Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-[#FFFDF9] border border-[#E6DFD3] w-full max-w-lg rounded-3xl p-6 shadow-xl space-y-4">
            <h3 className="text-lg font-bold font-display text-[#1E1D1B]">Add Historical Document</h3>
            <form onSubmit={handleAddDocument} className="space-y-3">
              <input
                type="text"
                required
                placeholder="Document Title (English)"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-white border border-[#E6DFD3] rounded-xl text-sm font-medium"
              />
              <input
                type="text"
                placeholder="Document Title (Bengali)"
                value={titleBn}
                onChange={(e) => setTitleBn(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-white border border-[#E6DFD3] rounded-xl text-sm font-medium"
              />
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as any)}
                className="w-full px-3.5 py-2.5 bg-white border border-[#E6DFD3] rounded-xl text-sm font-medium"
              >
                <option value="historical_record">Historical Record (ইতিহাস নথি)</option>
                <option value="story">Memoir / Family Story (স্মৃতিকথা)</option>
                <option value="property_doc">Property / Deed (জমিজমির কবালা/দলিল)</option>
              </select>
              <textarea
                placeholder="Description / History"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-white border border-[#E6DFD3] rounded-xl text-sm font-medium"
              />

              {/* Upload or Link */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-[#524B42]">Document File / Image</label>
                <div className="flex items-center gap-2">
                  <label className="px-3.5 py-2 bg-[#283618] text-white text-xs font-bold rounded-xl cursor-pointer hover:bg-[#1E2912]">
                    Upload File
                    <input
                      type="file"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          const reader = new FileReader();
                          reader.onloadend = () => {
                            if (typeof reader.result === 'string') setUrl(reader.result);
                          };
                          reader.readAsDataURL(file);
                        }
                      }}
                    />
                  </label>
                  <input
                    type="url"
                    placeholder="Or paste File URL"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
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
                  Save Document
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Document Modal */}
      {editingDoc && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-[#FFFDF9] border border-[#E6DFD3] w-full max-w-lg rounded-3xl p-6 shadow-xl space-y-4">
            <h3 className="text-lg font-bold font-display text-[#1E1D1B]">Edit Document Details</h3>
            <form onSubmit={handleUpdateDocument} className="space-y-3">
              <input
                type="text"
                required
                value={editingDoc.title}
                onChange={(e) => setEditingDoc({ ...editingDoc, title: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-white border border-[#E6DFD3] rounded-xl text-sm font-medium"
              />
              <input
                type="text"
                placeholder="বাংলা শিরোনাম"
                value={editingDoc.titleBn || ''}
                onChange={(e) => setEditingDoc({ ...editingDoc, titleBn: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-white border border-[#E6DFD3] rounded-xl text-sm font-medium"
              />
              <textarea
                value={editingDoc.description}
                onChange={(e) => setEditingDoc({ ...editingDoc, description: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-white border border-[#E6DFD3] rounded-xl text-sm font-medium"
              />
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-[#524B42]">Document URL / File</label>
                <div className="flex items-center gap-2">
                  <label className="px-3.5 py-2 bg-[#283618] text-white text-xs font-bold rounded-xl cursor-pointer">
                    Upload File
                    <input
                      type="file"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          const reader = new FileReader();
                          reader.onloadend = () => {
                            if (typeof reader.result === 'string') setEditingDoc({ ...editingDoc, url: reader.result });
                          };
                          reader.readAsDataURL(file);
                        }
                      }}
                    />
                  </label>
                  <input
                    type="url"
                    value={editingDoc.url}
                    onChange={(e) => setEditingDoc({ ...editingDoc, url: e.target.value })}
                    className="flex-1 px-3.5 py-2 bg-white border border-[#E6DFD3] rounded-xl text-xs font-medium"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingDoc(null)}
                  className="px-4 py-2 border rounded-xl text-xs font-bold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#283618] text-white rounded-xl text-xs font-bold cursor-pointer"
                >
                  Update Document
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default DocumentsTab;
