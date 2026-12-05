import React, { useState } from 'react';
import {
  Upload,
  FileText,
  Eye,
  Download,
  Trash2,
  CheckCircle,
  XCircle,
  UserCheck,
  ExternalLink,
  Globe,
  Link,
  CheckCircle2,
  Plus,
  Tag,
  Edit2,
  Check,
  X,
} from 'lucide-react';
import { EvidenceItem, UserProfile, UserRole } from '../../types';

interface EvidenceScreenProps {
  evidenceList: EvidenceItem[];
  onOpenUploadModal: () => void;
  onDeleteEvidence: (id: number) => void;
  onUpdateEvidenceStatus?: (id: number, status: 'Verified' | 'Rejected') => void;
  onUpdateEvidenceUrl?: (id: number, url: string) => void;
  onUpdateEvidenceDescription?: (id: number, description: string) => void;
  onShowToast: (msg: string) => void;
  currentUserRole: UserRole;
  currentFaculty: UserProfile;
  searchTerm?: string;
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

export const EvidenceScreen: React.FC<EvidenceScreenProps> = ({
  evidenceList,
  onOpenUploadModal,
  onDeleteEvidence,
  onUpdateEvidenceStatus,
  onUpdateEvidenceUrl,
  onUpdateEvidenceDescription,
  onShowToast,
  currentUserRole,
  currentFaculty,
  searchTerm = '',
  availableCategories = [],
  onAddNewCategory,
}) => {
  const [selectedType, setSelectedType] = useState('All');
  const [editingUrlId, setEditingUrlId] = useState<number | null>(null);
  const [inputUrl, setInputUrl] = useState('');
  const [editingDescId, setEditingDescId] = useState<number | null>(null);
  const [inputDesc, setInputDesc] = useState('');
  const [isCreatingCategory, setIsCreatingCategory] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState('');

  const isReviewerOrAdmin =
    currentUserRole === 'Reporting Officer' ||
    currentUserRole === 'Reviewing Officer' ||
    currentUserRole === 'Admin';
  const isFaculty = currentUserRole === 'Faculty';

  // Compute all unique categories available
  const allCategories = Array.from(
    new Set([
      ...DEFAULT_CATEGORIES,
      ...availableCategories,
      ...evidenceList.map((e) => e.type),
    ])
  );

  const filteredDocs = evidenceList.filter((doc) => {
    const matchesSearch =
      searchTerm === '' ||
      doc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doc.refNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doc.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (doc.description &&
        doc.description.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (doc.url && doc.url.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesType = selectedType === 'All' || doc.type === selectedType;

    return matchesSearch && matchesType;
  });

  const handleStartEditUrl = (doc: EvidenceItem) => {
    setEditingUrlId(doc.id);
    setInputUrl(doc.url || '');
  };

  const handleSaveUrl = (id: number) => {
    if (onUpdateEvidenceUrl) {
      onUpdateEvidenceUrl(id, inputUrl.trim());
    }
    setEditingUrlId(null);
    onShowToast('Evidence URL updated successfully!');
  };

  const handleStartEditDesc = (doc: EvidenceItem) => {
    setEditingDescId(doc.id);
    setInputDesc(doc.description || '');
  };

  const handleSaveDesc = (id: number) => {
    if (onUpdateEvidenceDescription) {
      onUpdateEvidenceDescription(id, inputDesc.trim());
    }
    setEditingDescId(null);
    onShowToast('Evidence description updated successfully!');
  };

  const handleCreateCategorySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newCategoryName.trim();
    if (!trimmed) return;

    if (onAddNewCategory) {
      onAddNewCategory(trimmed);
    }
    setSelectedType(trimmed);
    setNewCategoryName('');
    setIsCreatingCategory(false);
    onShowToast(`New category "${trimmed}" created and selected!`);
  };

  return (
    <div className="space-y-6">
      {/* Dossier Owner Context Bar */}
      <div className="p-3 bg-white rounded-xl border border-slate-200 shadow-xs flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2">
          <UserCheck className="w-4 h-4 text-blue-600" />
          <span className="text-slate-600">
            Evidence Portfolio for:{' '}
            <strong className="text-slate-900">{currentFaculty.name}</strong> (
            {currentFaculty.department})
          </span>
        </div>
        <div>
          {isReviewerOrAdmin ? (
            <span className="text-indigo-700 bg-indigo-50 border border-indigo-200 px-2.5 py-1 rounded-md font-semibold text-[11px]">
              {currentUserRole} Mode: Audit documents and verify proofs to update dashboard KPI scores
            </span>
          ) : (
            <span className="text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-md font-semibold text-[11px]">
              Faculty Portfolio: Upload and manage your supporting documentation & URLs
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
        <div>
          <h2 className="text-lg font-bold text-slate-900">
            Evidence Management
          </h2>
          <p className="text-xs text-slate-500">
            Documentary proofs, peer-review certificates, descriptions, and repository URLs
            for statutory corroboration
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Category Filter and Add Category Button (Requirement 4) */}
          <div className="flex items-center gap-2 relative">
            <span className="text-xs font-semibold text-slate-600">Category:</span>
            <select
              value={selectedType}
              onChange={(e) => {
                if (e.target.value === '__CREATE__') {
                  setIsCreatingCategory(true);
                } else {
                  setSelectedType(e.target.value);
                }
              }}
              className="text-xs border border-slate-300 rounded-lg px-2.5 py-1.5 bg-slate-50 font-medium focus:outline-none focus:ring-2 focus:ring-blue-600/20"
            >
              <option value="All">All Categories ({evidenceList.length})</option>
              {allCategories.map((cat) => {
                const count = evidenceList.filter((e) => e.type === cat).length;
                return (
                  <option key={cat} value={cat}>
                    {cat} {count > 0 ? `(${count})` : ''}
                  </option>
                );
              })}
              <option value="__CREATE__" className="font-bold text-blue-600">
                + Create New Category...
              </option>
            </select>

            <button
              onClick={() => setIsCreatingCategory(!isCreatingCategory)}
              className="px-2.5 py-1.5 border border-dashed border-blue-400 bg-blue-50/60 hover:bg-blue-100 text-blue-700 rounded-lg text-xs font-semibold flex items-center gap-1 transition cursor-pointer"
              title="Create a new custom category if not present"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>New Category</span>
            </button>
          </div>

          {(isFaculty || currentUserRole === 'Admin') && (
            <button
              onClick={onOpenUploadModal}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold flex items-center gap-2 shadow transition cursor-pointer"
            >
              <Upload className="w-4 h-4" />
              <span>Upload Evidence & Enter URL</span>
            </button>
          )}
        </div>
      </div>

      {/* Inline Create Category Bar (Requirement 4) */}
      {isCreatingCategory && (
        <form
          onSubmit={handleCreateCategorySubmit}
          className="bg-blue-50/70 border border-blue-200 rounded-xl p-4 flex flex-wrap items-center gap-3 animate-in fade-in duration-150"
        >
          <div className="flex items-center gap-2">
            <Tag className="w-4 h-4 text-blue-600" />
            <span className="text-xs font-bold text-blue-900">
              Create New Category:
            </span>
          </div>
          <input
            type="text"
            required
            placeholder="e.g. Community Outreach, Student Hackathon Mentoring, Consultancy"
            value={newCategoryName}
            onChange={(e) => setNewCategoryName(e.target.value)}
            className="px-3 py-1.5 text-xs bg-white border border-blue-300 rounded-lg w-72 focus:outline-none focus:ring-2 focus:ring-blue-600/20 font-medium"
            autoFocus
          />
          <button
            type="submit"
            className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-bold shadow-xs cursor-pointer"
          >
            Add Category
          </button>
          <button
            type="button"
            onClick={() => {
              setIsCreatingCategory(false);
              setNewCategoryName('');
            }}
            className="px-3 py-1.5 border border-slate-300 bg-white hover:bg-slate-50 text-slate-600 rounded-lg text-xs font-medium cursor-pointer"
          >
            Cancel
          </button>
          <span className="text-[11px] text-blue-700 italic">
            This category will immediately become available in the dropdown and upload modal.
          </span>
        </form>
      )}

      {/* Evidence Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-600 uppercase text-[11px] font-bold">
                <th className="py-3 px-4 w-12 text-center">#</th>
                <th className="py-3 px-4 min-w-[260px]">Document & Description</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4">Reference No.</th>
                <th className="py-3 px-4 min-w-[200px]">Evidence URL</th>
                <th className="py-3 px-4 text-right w-44">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {filteredDocs.length === 0 ? (
                <tr>
                  <td
                    colSpan={6}
                    className="py-10 text-center text-slate-400 text-xs"
                  >
                    No evidence documents uploaded yet in this category for{' '}
                    {currentFaculty.name}.
                  </td>
                </tr>
              ) : (
                filteredDocs.map((doc, idx) => (
                  <tr
                    key={doc.id}
                    className="hover:bg-slate-50/70 transition-colors align-top"
                  >
                    <td className="py-3 px-4 text-center font-medium text-slate-500">
                      {idx + 1}
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2 font-semibold text-slate-900">
                        <FileText className="w-4 h-4 text-blue-600 shrink-0" />
                        <span>{doc.name}</span>
                      </div>

                      {/* Optional Description Section (Requirement 3) */}
                      {editingDescId === doc.id ? (
                        <div className="mt-2 space-y-1.5">
                          <textarea
                            rows={2}
                            value={inputDesc}
                            onChange={(e) => setInputDesc(e.target.value)}
                            placeholder="Add brief description, context, or details..."
                            className="w-full p-2 text-xs border border-blue-400 rounded-lg bg-blue-50/20 focus:outline-none"
                          />
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => handleSaveDesc(doc.id)}
                              className="px-2.5 py-1 bg-blue-600 text-white rounded text-[11px] font-bold cursor-pointer"
                            >
                              Save Description
                            </button>
                            <button
                              onClick={() => setEditingDescId(null)}
                              className="px-2 py-1 border border-slate-300 text-slate-600 rounded text-[11px] cursor-pointer"
                            >
                              Cancel
                            </button>
                          </div>
                        </div>
                      ) : doc.description ? (
                        <div className="mt-1.5 group/desc flex items-start gap-1">
                          <p className="text-[11px] text-slate-600 bg-slate-50 border border-slate-200/80 rounded px-2.5 py-1 leading-relaxed">
                            {doc.description}
                          </p>
                          {(isFaculty || currentUserRole === 'Admin') && (
                            <button
                              onClick={() => handleStartEditDesc(doc)}
                              className="opacity-0 group-hover/desc:opacity-100 p-1 text-slate-400 hover:text-blue-600 transition"
                              title="Edit description"
                            >
                              <Edit2 className="w-3 h-3" />
                            </button>
                          )}
                        </div>
                      ) : (
                        (isFaculty || currentUserRole === 'Admin') && (
                          <button
                            onClick={() => handleStartEditDesc(doc)}
                            className="mt-1 text-[10px] text-slate-400 hover:text-blue-600 flex items-center gap-1 cursor-pointer"
                          >
                            <Plus className="w-2.5 h-2.5" />
                            <span>Add Description</span>
                          </button>
                        )
                      )}

                      <span className="text-[11px] text-slate-400 block mt-1">
                        {doc.size} • Uploaded {doc.date}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-blue-50 text-blue-800 border border-blue-200 font-semibold text-[11px]">
                        <Tag className="w-3 h-3 text-blue-500" />
                        <span>{doc.type}</span>
                      </span>
                    </td>
                    <td className="py-3 px-4 font-mono text-slate-600 font-medium">
                      {doc.refNo}
                    </td>

                    {/* URL Link */}
                    <td className="py-3 px-4">
                      {editingUrlId === doc.id ? (
                        <div className="flex items-center gap-1.5">
                          <input
                            type="url"
                            value={inputUrl}
                            onChange={(e) => setInputUrl(e.target.value)}
                            placeholder="https://..."
                            className="px-2 py-1 text-xs border border-blue-400 rounded w-full font-mono"
                          />
                          <button
                            onClick={() => handleSaveUrl(doc.id)}
                            className="px-2 py-1 bg-blue-600 text-white rounded text-[11px] font-bold cursor-pointer"
                          >
                            Save
                          </button>
                          <button
                            onClick={() => setEditingUrlId(null)}
                            className="px-2 py-1 border border-slate-300 text-slate-600 rounded text-[11px] cursor-pointer"
                          >
                            ✕
                          </button>
                        </div>
                      ) : doc.url ? (
                        <div className="space-y-1">
                          <a
                            href={doc.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-blue-600 hover:text-blue-800 font-semibold underline text-xs max-w-[220px] truncate"
                            title={doc.url}
                          >
                            <Globe className="w-3.5 h-3.5 shrink-0 text-blue-500" />
                            <span className="truncate">{doc.url}</span>
                            <ExternalLink className="w-3 h-3 shrink-0" />
                          </a>
                          <div>
                            <button
                              onClick={() => handleStartEditUrl(doc)}
                              className="text-[10px] text-slate-400 hover:text-slate-600 underline cursor-pointer"
                            >
                              Edit URL
                            </button>
                          </div>
                        </div>
                      ) : (
                        <button
                          onClick={() => handleStartEditUrl(doc)}
                          className="inline-flex items-center gap-1 text-[11px] text-blue-600 hover:text-blue-800 font-medium cursor-pointer"
                        >
                          <Link className="w-3 h-3" />
                          <span>+ Add Link / URL</span>
                        </button>
                      )}
                    </td>

                    <td className="py-3 px-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() =>
                            onShowToast(
                              `Previewing document: ${doc.name} (${doc.refNo})`
                            )
                          }
                          className="p-1.5 text-slate-600 hover:text-blue-600 hover:bg-blue-50 rounded transition cursor-pointer"
                          title="View"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() =>
                            onShowToast(`Downloading file: ${doc.name}`)
                          }
                          className="p-1.5 text-slate-600 hover:text-emerald-600 hover:bg-emerald-50 rounded transition cursor-pointer"
                          title="Download"
                        >
                          <Download className="w-3.5 h-3.5" />
                        </button>

                        {/* Reviewer / Admin Verification Buttons */}
                        {isReviewerOrAdmin && onUpdateEvidenceStatus && (
                          <>
                            <button
                              onClick={() => {
                                onUpdateEvidenceStatus(doc.id, 'Verified');
                                onShowToast(
                                  `Document ${doc.refNo} marked as Verified! Dashboard KPI updated.`
                                );
                              }}
                              className="p-1.5 text-slate-600 hover:text-emerald-700 hover:bg-emerald-50 rounded transition cursor-pointer"
                              title="Verify Proof"
                            >
                              <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
                            </button>
                            <button
                              onClick={() => {
                                onUpdateEvidenceStatus(doc.id, 'Rejected');
                                onShowToast(
                                  `Document ${doc.refNo} marked as Rejected.`
                                );
                              }}
                              className="p-1.5 text-slate-600 hover:text-rose-700 hover:bg-rose-50 rounded transition cursor-pointer"
                              title="Reject Proof"
                            >
                              <XCircle className="w-3.5 h-3.5 text-rose-600" />
                            </button>
                          </>
                        )}

                        {/* Faculty / Admin Delete Button */}
                        {(isFaculty || currentUserRole === 'Admin') && (
                          <button
                            onClick={() => onDeleteEvidence(doc.id)}
                            className="p-1.5 text-slate-600 hover:text-rose-600 hover:bg-rose-50 rounded transition cursor-pointer"
                            title="Delete"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
