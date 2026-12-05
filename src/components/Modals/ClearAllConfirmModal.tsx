import React from 'react';
import { Trash2, AlertOctagon, X } from 'lucide-react';

interface ClearAllConfirmModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirmClear: () => void;
  title?: string;
  description?: string;
  bulletPoints?: string[];
}

export const ClearAllConfirmModal: React.FC<ClearAllConfirmModalProps> = ({
  isOpen,
  onClose,
  onConfirmClear,
  title = 'Clear All Sections?',
  description = 'Are you sure you want to clear all sections across the form?',
  bulletPoints,
}) => {
  if (!isOpen) return null;

  const defaultBulletPoints = [
    'All entered KPI Semester 1 targets across all 39 KRAs will be cleared.',
    'All supervisor review comments for Sem 1 & Sem 2 will be reset.',
    'Section B (Roles & Responsibilities) and Section C (Additional Goals) text will be cleared.',
    'Saved drafts in browser storage will be reset to clear state.',
  ];

  const pointsToRender = bulletPoints || defaultBulletPoints;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs no-print animate-in fade-in duration-150">
      <div className="bg-white rounded-2xl shadow-2xl border border-rose-200 w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="px-6 py-4 bg-rose-50 border-b border-rose-200 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-rose-100 text-rose-800 flex items-center justify-center shrink-0 ring-4 ring-rose-50">
              <AlertOctagon className="w-5 h-5 text-rose-600" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-sm">
                {title}
              </h3>
              <p className="text-[11px] text-rose-700 font-medium">
                Irreversible Action
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 p-1.5 rounded-lg hover:bg-slate-100 transition cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-3 text-xs text-slate-700">
          <p className="font-bold text-slate-900">
            {description}
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-slate-600 text-[11px]">
            {pointsToRender.map((pt, i) => (
              <li key={i}>{pt}</li>
            ))}
          </ul>
        </div>

        {/* Actions */}
        <div className="px-6 py-3.5 bg-slate-50 border-t border-slate-200 flex items-center justify-end gap-2 text-xs">
          <button
            type="button"
            onClick={onClose}
            className="px-3.5 py-2 bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 rounded-lg font-bold transition cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirmClear}
            className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white rounded-lg font-bold flex items-center gap-1.5 shadow-xs transition cursor-pointer ring-2 ring-rose-300/30"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Yes, Clear All Sections</span>
          </button>
        </div>
      </div>
    </div>
  );
};
