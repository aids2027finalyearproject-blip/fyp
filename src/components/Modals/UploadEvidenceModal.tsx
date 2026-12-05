import React, { useState } from 'react';
import { X, Upload, FileText, Link, Globe, Plus, Tag } from 'lucide-react';
import { EvidenceItem } from '../../types';

interface UploadEvidenceModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUpload: (
    item: Omit<EvidenceItem, 'id' | 'facultyId' | 'status' | 'date' | 'size'>
  ) => void;
  availableCategories?: string[];
  onAddNewCategory?: (category: string) => void;
}

const DEFAULT_CATEGORIES = [
  'Publication',
  'Conference',
  'Project',
  'Teaching',
  'Official Order',
  'Awards & Honors',
  'Patent / IPR',
  'MoU / Linkage',
  'Consultancy',
  'Workshop / FDP',
  'Student Welfare',
];

export const UploadEvidenceModal: React.FC<UploadEvidenceModalProps> = ({
  isOpen,
  onClose,
  onUpload,
  availableCategories = [],
  onAddNewCategory,
}) => {
  const [docName, setDocName] = useState('');
  const [category, setCategory] = useState('Publication');
  const [isCustomCategory, setIsCustomCategory] = useState(false);
  const [customCategoryName, setCustomCategoryName] = useState('');
  const [refNo, setRefNo] = useState('');
  const [url, setUrl] = useState('');
  const [description, setDescription] = useState('');

  if (!isOpen) return null;

  // Merge default categories with any existing or custom categories
  const allCategories = Array.from(
    new Set([...DEFAULT_CATEGORIES, ...availableCategories])
  );

  const handleCategorySelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const val = e.target.value;
    if (val === '__ADD_NEW__') {
      setIsCustomCategory(true);
      setCustomCategoryName('');
    } else {
      setIsCustomCategory(false);
      setCategory(val);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!docName.trim()) return;

    let finalCategory = category;
    if (isCustomCategory) {
      const trimmedCustom = customCategoryName.trim();
      if (!trimmedCustom) {
        return;
      }
      finalCategory = trimmedCustom;
      if (onAddNewCategory) {
        onAddNewCategory(trimmedCustom);
      }
    }

    const formattedName = docName.toLowerCase().endsWith('.pdf')
      ? docName.trim()
      : `${docName.trim()}.pdf`;

    onUpload({
      name: formattedName,
      type: finalCategory,
      refNo: refNo.trim() || `EVD-${Math.floor(100 + Math.random() * 900)}`,
      url: url.trim() || undefined,
      description: description.trim() || undefined,
    });

    // Reset fields
    setDocName('');
    setCategory('Publication');
    setIsCustomCategory(false);
    setCustomCategoryName('');
    setRefNo('');
    setUrl('');
    setDescription('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs no-print overflow-y-auto">
      <div className="bg-white rounded-xl shadow-2xl border border-slate-200 w-full max-w-lg overflow-hidden animate-in fade-in zoom-in-95 duration-150 my-6">
        <div className="px-6 py-4 bg-[#0F2744] text-white flex items-center justify-between">
          <h3 className="font-bold text-sm flex items-center gap-2">
            <Upload className="w-4 h-4 text-blue-300" />
            <span>Upload Supporting Evidence & Proof</span>
          </h3>
          <button
            onClick={onClose}
            className="text-slate-300 hover:text-white p-1 rounded-md transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4 text-xs">
          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Document Title / File Name <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              required
              placeholder="e.g. IEEE_Access_Journal_Publication_Proof.pdf"
              value={docName}
              onChange={(e) => setDocName(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 text-xs"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="font-semibold text-slate-700">
                  Category / Section Type <span className="text-rose-500">*</span>
                </label>
                <button
                  type="button"
                  onClick={() => setIsCustomCategory(!isCustomCategory)}
                  className="text-[11px] text-blue-600 hover:text-blue-800 font-semibold flex items-center gap-0.5 cursor-pointer"
                >
                  {isCustomCategory ? (
                    'Choose Existing'
                  ) : (
                    <>
                      <Plus className="w-3 h-3" />
                      <span>Create New</span>
                    </>
                  )}
                </button>
              </div>

              {isCustomCategory ? (
                <div className="space-y-1">
                  <div className="relative">
                    <input
                      type="text"
                      required
                      placeholder="e.g. Industry Consultancy"
                      value={customCategoryName}
                      onChange={(e) => setCustomCategoryName(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg border border-blue-400 bg-blue-50/30 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 text-xs font-semibold text-blue-900"
                    />
                    <Tag className="w-3.5 h-3.5 text-blue-500 absolute right-2.5 top-2.5" />
                  </div>
                  <span className="text-[10px] text-blue-700 block">
                    Custom category will be saved and added to the evidence list.
                  </span>
                </div>
              ) : (
                <select
                  value={category}
                  onChange={handleCategorySelectChange}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 text-xs"
                >
                  {allCategories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                  <option value="__ADD_NEW__" className="font-bold text-blue-600">
                    + Create New Category...
                  </option>
                </select>
              )}
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Reference Code (optional)
              </label>
              <input
                type="text"
                placeholder="e.g. EVD-007"
                value={refNo}
                onChange={(e) => setRefNo(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 text-xs"
              />
            </div>
          </div>

          {/* Optional Description Section for Evidence (Requirement 3) */}
          <div>
            <label className="block font-semibold text-slate-700 mb-1 flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-slate-800 font-bold">
                <FileText className="w-3.5 h-3.5 text-blue-600" />
                <span>Evidence Description <span className="text-slate-400 font-normal">(Optional)</span></span>
              </span>
              <span className="text-[10px] text-slate-400 font-normal">
                Brief context, scope, or co-authors
              </span>
            </label>
            <textarea
              rows={2}
              placeholder="e.g. Scopus indexed paper with student co-authors; corroborates Table B1 research marks and NBA Criterion 5."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 text-xs resize-none"
            />
          </div>

          {/* Option for URL enter in the evidence section */}
          <div>
            <label className="block font-semibold text-slate-700 mb-1 flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-blue-900 font-bold">
                <Globe className="w-3.5 h-3.5 text-blue-600" />
                <span>Evidence / Document URL Link</span>
              </span>
              <span className="text-[10px] text-slate-400 font-normal">
                Drive, Repository, DOI, ERP link
              </span>
            </label>
            <input
              type="url"
              placeholder="https://drive.google.com/... or https://doi.org/10.1109/..."
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-blue-200 bg-blue-50/30 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 text-xs font-mono"
            />
            <p className="text-[10px] text-slate-500 mt-1">
              Provide direct link to cloud storage, journal DOI, ERP log, or patent registry for online officer verification.
            </p>
          </div>

          <div className="border-2 border-dashed border-slate-300 rounded-xl p-4 text-center hover:border-blue-500 transition-colors cursor-pointer bg-slate-50">
            <Upload className="w-6 h-6 text-slate-400 mx-auto mb-1.5" />
            <p className="text-xs font-semibold text-slate-700">
              Click to browse or drop local PDF attachment
            </p>
            <p className="text-[10px] text-slate-400 mt-0.5">
              Supports PDF, PNG, JPEG up to 10MB
            </p>
          </div>

          <div className="pt-3 flex justify-end gap-2 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border border-slate-300 rounded-lg font-semibold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-bold shadow transition-colors cursor-pointer"
            >
              Upload & Attach
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
