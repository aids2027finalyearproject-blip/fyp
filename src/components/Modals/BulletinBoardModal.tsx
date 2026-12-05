import React, { useState } from 'react';
import {
  X,
  Megaphone,
  Pin,
  Plus,
  Trash2,
  Filter,
  Send,
  ExternalLink,
  Bell,
  CheckCircle2,
} from 'lucide-react';
import { BulletinAnnouncement, UserRole, UserProfile } from '../../types';

interface BulletinBoardModalProps {
  isOpen: boolean;
  onClose: () => void;
  announcements: BulletinAnnouncement[];
  currentUser: UserProfile;
  currentUserRole: UserRole;
  onAddAnnouncement: (
    announcement: Omit<BulletinAnnouncement, 'id' | 'date'>
  ) => void;
  onDeleteAnnouncement: (id: string) => void;
  onTogglePinAnnouncement: (id: string) => void;
  onShowToast: (msg: string) => void;
}

export const BulletinBoardModal: React.FC<BulletinBoardModalProps> = ({
  isOpen,
  onClose,
  announcements,
  currentUser,
  currentUserRole,
  onAddAnnouncement,
  onDeleteAnnouncement,
  onTogglePinAnnouncement,
  onShowToast,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [isPosting, setIsPosting] = useState<boolean>(false);
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');
  const [newCategory, setNewCategory] =
    useState<BulletinAnnouncement['category']>('Urgent');
  const [newPriority, setNewPriority] =
    useState<BulletinAnnouncement['priority']>('Urgent');
  const [newAudience, setNewAudience] =
    useState<BulletinAnnouncement['targetAudience']>('All Faculty');
  const [newIsPinned, setNewIsPinned] = useState(true);
  const [newAttachment, setNewAttachment] = useState('');

  if (!isOpen) return null;

  const canPost =
    currentUserRole === 'Reporting Officer' || currentUserRole === 'Admin';

  const filteredAnnouncements = announcements
    .filter(
      (a) => selectedCategory === 'All' || a.category === selectedCategory
    )
    .sort((a, b) => (b.isPinned ? 1 : 0) - (a.isPinned ? 1 : 0));

  const handleCreateAnnouncement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newContent.trim()) {
      onShowToast('Please provide both a title and content for the announcement.');
      return;
    }

    onAddAnnouncement({
      title: newTitle,
      content: newContent,
      category: newCategory,
      priority: newPriority,
      targetAudience: newAudience,
      postedBy: currentUser.name,
      authorRole: `${currentUser.title} (${currentUserRole})`,
      isPinned: newIsPinned,
      attachmentName: newAttachment.trim() ? newAttachment : undefined,
    });

    onShowToast(`Announcement "${newTitle.slice(0, 30)}..." published!`);
    setIsPosting(false);
    setNewTitle('');
    setNewContent('');
    setNewAttachment('');
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-3xl max-h-[90vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="p-4 sm:p-5 bg-gradient-to-r from-slate-900 via-[#0F2744] to-blue-950 text-white flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-600 rounded-xl text-white shadow-sm">
              <Bell className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-sm sm:text-base text-white">
                  Institutional Bulletin Board & Circulars
                </h3>
                <span className="text-[10px] px-2 py-0.5 rounded bg-blue-500/30 text-blue-200 border border-blue-400/20 font-bold">
                  {announcements.length} Active Circulars
                </span>
              </div>
              <p className="text-[11px] text-slate-300">
                Official notices from Head of Department and Directorate • Academic Year 2026 - 2027
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {canPost && !isPosting && (
              <button
                type="button"
                onClick={() => setIsPosting(true)}
                className="px-3 py-1.5 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-xs font-bold flex items-center gap-1 shadow transition cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Post Circular</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="text-slate-400 hover:text-white p-1.5 rounded-lg hover:bg-white/10 transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Filter Bar (Only if not in posting mode) */}
        {!isPosting && (
          <div className="px-4 py-2 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs shrink-0">
            <div className="flex items-center gap-1.5 overflow-x-auto py-0.5">
              <span className="text-slate-500 font-medium text-[11px] flex items-center gap-1">
                <Filter className="w-3.5 h-3.5" />
                <span>Category:</span>
              </span>
              {[
                'All',
                'Urgent',
                'Research & Grants',
                'Appraisal Guidelines',
                'Meeting',
              ].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-blue-600 text-white shadow-xs'
                      : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <span className="text-[11px] text-slate-400">
              Department: <strong>CE & AI/DS</strong>
            </span>
          </div>
        )}

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5">
          {/* Post New Announcement Form */}
          {isPosting ? (
            <form onSubmit={handleCreateAnnouncement} className="space-y-4 text-xs">
              <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                  <Megaphone className="w-4 h-4 text-blue-600" />
                  <span>Draft & Publish New Department Announcement</span>
                </h4>
                <button
                  type="button"
                  onClick={() => setIsPosting(false)}
                  className="text-slate-500 hover:text-slate-700 text-xs font-semibold cursor-pointer"
                >
                  Cancel
                </button>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Circular Title *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Mandatory Research Evidence Verification Deadline"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs font-medium focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Category *
                  </label>
                  <select
                    value={newCategory}
                    onChange={(e) =>
                      setNewCategory(
                        e.target.value as BulletinAnnouncement['category']
                      )
                    }
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs font-medium bg-slate-50 focus:ring-2 focus:ring-blue-500 cursor-pointer"
                  >
                    <option value="Urgent">Urgent</option>
                    <option value="Academic">Academic</option>
                    <option value="Appraisal Guidelines">Appraisal Guidelines</option>
                    <option value="Research & Grants">Research & Grants</option>
                    <option value="Meeting">Meeting</option>
                    <option value="General">General</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Priority Level *
                  </label>
                  <select
                    value={newPriority}
                    onChange={(e) =>
                      setNewPriority(
                        e.target.value as BulletinAnnouncement['priority']
                      )
                    }
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs font-medium bg-slate-50 focus:ring-2 focus:ring-blue-500 cursor-pointer"
                  >
                    <option value="Urgent">Urgent</option>
                    <option value="High">High</option>
                    <option value="Normal">Normal</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Target Audience *
                  </label>
                  <select
                    value={newAudience}
                    onChange={(e) =>
                      setNewAudience(
                        e.target.value as BulletinAnnouncement['targetAudience']
                      )
                    }
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs font-medium bg-slate-50 focus:ring-2 focus:ring-blue-500 cursor-pointer"
                  >
                    <option value="All Faculty">All Faculty</option>
                    <option value="Assistant Professors">Assistant Professors</option>
                    <option value="Associate & Professors">Associate & Professors</option>
                    <option value="HoDs & Officers">HoDs & Officers</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Attachment / Circular Reference
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. CAS_Enclosure_II_Guidelines.pdf"
                    value={newAttachment}
                    onChange={(e) => setNewAttachment(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs font-medium focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Circular Content & Directives *
                </label>
                <textarea
                  rows={4}
                  required
                  placeholder="Enter detailed notice, instructions, requirements, or meeting venue..."
                  value={newContent}
                  onChange={(e) => setNewContent(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs font-medium focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <div className="flex items-center gap-2 pt-1">
                <input
                  type="checkbox"
                  id="pinNotice"
                  checked={newIsPinned}
                  onChange={(e) => setNewIsPinned(e.target.checked)}
                  className="w-4 h-4 text-blue-600 rounded border-slate-300 focus:ring-blue-500 cursor-pointer"
                />
                <label htmlFor="pinNotice" className="font-semibold text-slate-700 cursor-pointer">
                  Pin this circular to top of bulletin board
                </label>
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setIsPosting(false)}
                  className="px-4 py-2 border border-slate-300 text-slate-600 hover:bg-slate-100 rounded-lg font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-bold shadow flex items-center gap-1.5 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Publish Notice</span>
                </button>
              </div>
            </form>
          ) : (
            /* Announcements List */
            <div className="space-y-3">
              {filteredAnnouncements.length === 0 ? (
                <div className="p-8 text-center text-slate-400 text-xs">
                  No announcements found for this category.
                </div>
              ) : (
                filteredAnnouncements.map((ann) => (
                  <div
                    key={ann.id}
                    className={`p-4 rounded-xl border transition ${
                      ann.isPinned
                        ? 'bg-amber-50/40 border-amber-200 shadow-xs'
                        : 'bg-white border-slate-200 hover:border-blue-200'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2.5">
                      <div className="flex items-start gap-3">
                        <div
                          className={`p-2 rounded-lg shrink-0 mt-0.5 ${
                            ann.priority === 'Urgent'
                              ? 'bg-rose-100 text-rose-700'
                              : ann.priority === 'High'
                              ? 'bg-amber-100 text-amber-700'
                              : 'bg-blue-100 text-blue-700'
                          }`}
                        >
                          {ann.isPinned ? (
                            <Pin className="w-4 h-4 fill-current rotate-45" />
                          ) : (
                            <Megaphone className="w-4 h-4" />
                          )}
                        </div>

                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            {ann.isPinned && (
                              <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-amber-100 text-amber-800 border border-amber-200">
                                Pinned
                              </span>
                            )}
                            <span
                              className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
                                ann.priority === 'Urgent'
                                  ? 'bg-rose-100 text-rose-800 border border-rose-200'
                                  : ann.priority === 'High'
                                  ? 'bg-amber-100 text-amber-800 border border-amber-200'
                                  : 'bg-blue-100 text-blue-800 border border-blue-200'
                              }`}
                            >
                              {ann.priority} Priority
                            </span>
                            <span className="text-[10px] px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-medium">
                              {ann.category}
                            </span>
                            <span className="text-[11px] text-slate-400">
                              Audience: <strong className="text-slate-600">{ann.targetAudience}</strong>
                            </span>
                          </div>

                          <h4 className="font-bold text-slate-900 text-xs sm:text-sm">
                            {ann.title}
                          </h4>

                          <p className="text-xs text-slate-600 leading-relaxed pt-0.5">
                            {ann.content}
                          </p>

                          {ann.attachmentName && (
                            <div className="pt-1.5">
                              <button
                                type="button"
                                onClick={() =>
                                  onShowToast(`Downloading enclosure circular: ${ann.attachmentName}`)
                                }
                                className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 rounded text-[11px] font-semibold transition cursor-pointer"
                              >
                                <ExternalLink className="w-3.5 h-3.5" />
                                <span>Attachment: {ann.attachmentName}</span>
                              </button>
                            </div>
                          )}

                          <div className="flex items-center gap-3 pt-2 text-[11px] text-slate-400">
                            <span>
                              Posted by <strong className="text-slate-700">{ann.postedBy}</strong> ({ann.authorRole})
                            </span>
                            <span>•</span>
                            <span>{ann.date}</span>
                          </div>
                        </div>
                      </div>

                      {canPost && (
                        <div className="flex items-center gap-1 shrink-0 self-end sm:self-start">
                          <button
                            type="button"
                            onClick={() => onTogglePinAnnouncement(ann.id)}
                            className={`p-1.5 rounded hover:bg-slate-200 transition cursor-pointer ${
                              ann.isPinned ? 'text-amber-600' : 'text-slate-400'
                            }`}
                            title={ann.isPinned ? 'Unpin' : 'Pin to Top'}
                          >
                            <Pin className="w-4 h-4 fill-current" />
                          </button>
                          <button
                            type="button"
                            onClick={() => onDeleteAnnouncement(ann.id)}
                            className="p-1.5 rounded hover:bg-rose-100 text-slate-400 hover:text-rose-600 transition cursor-pointer"
                            title="Delete Announcement"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-3 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500 shrink-0">
          <span>Dr. D. Y. Patil COE Academic Council Notifications</span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 bg-slate-200 hover:bg-slate-300 text-slate-800 rounded-lg font-semibold transition cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
