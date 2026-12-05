import React from 'react';
import { AlertTriangle, Save, ArrowRight, X } from 'lucide-react';

interface UnsavedAlertModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentSectionTitle: string;
  targetSectionTitle?: string;
  onSaveAndProceed: () => void;
  onProceedWithoutSaving: () => void;
}

export const UnsavedAlertModal: React.FC<UnsavedAlertModalProps> = ({
  isOpen,
  onClose,
  currentSectionTitle,
  targetSectionTitle,
  onSaveAndProceed,
  onProceedWithoutSaving,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs no-print animate-in fade-in duration-150">
      <div className="bg-white rounded-2xl shadow-2xl border border-amber-200 w-full max-w-lg overflow-hidden animate-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="px-6 py-4 bg-amber-50/80 border-b border-amber-200 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center shrink-0 ring-4 ring-amber-50">
              <AlertTriangle className="w-5 h-5 text-amber-600" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-sm">
                Unsaved Changes Alert
              </h3>
              <p className="text-[11px] text-amber-800 font-medium">
                Data will be lost if not saved before moving
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 p-1.5 rounded-lg hover:bg-slate-100 transition cursor-pointer"
            title="Stay on current section"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-4 text-xs text-slate-700">
          <div className="p-3.5 bg-amber-50/50 rounded-xl border border-amber-200/70 text-amber-900 space-y-1">
            <p className="font-bold">
              Warning: Changes in &ldquo;{currentSectionTitle}&rdquo; are not saved yet!
            </p>
            <p className="text-amber-800 leading-relaxed text-[11px]">
              If you move to {targetSectionTitle ? `"${targetSectionTitle}"` : 'the next section'} without saving, your newly entered KPI targets or text will not be saved as a draft.
            </p>
          </div>

          <p className="text-slate-600">
            Would you like to save this section as a draft now before proceeding, or continue without saving?
          </p>
        </div>

        {/* Actions */}
        <div className="px-6 py-3.5 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-2 text-xs">
          <button
            type="button"
            onClick={onClose}
            className="px-3.5 py-2 bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 rounded-lg font-bold transition cursor-pointer"
          >
            Stay on Section
          </button>

          <button
            type="button"
            onClick={onProceedWithoutSaving}
            className="px-3.5 py-2 bg-slate-200 hover:bg-rose-100 text-slate-700 hover:text-rose-800 rounded-lg font-bold transition cursor-pointer"
          >
            Proceed Without Saving
          </button>

          <button
            type="button"
            onClick={onSaveAndProceed}
            className="px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white rounded-lg font-bold flex items-center justify-center gap-1.5 shadow-xs transition cursor-pointer ring-2 ring-emerald-400/30"
          >
            <Save className="w-3.5 h-3.5" />
            <span>Save Draft & Move</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
