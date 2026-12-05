import React from 'react';
import { X, MessageSquare, ShieldCheck } from 'lucide-react';
import { AuditRemark } from '../../types';

interface RemarksModalProps {
  isOpen: boolean;
  onClose: () => void;
  remarks: AuditRemark[];
}

export const RemarksModal: React.FC<RemarksModalProps> = ({
  isOpen,
  onClose,
  remarks,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs no-print">
      <div className="bg-white rounded-xl shadow-2xl border border-slate-200 w-full max-w-lg overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-1.5 bg-blue-100 text-blue-700 rounded-lg">
              <MessageSquare className="w-4 h-4" />
            </div>
            <h3 className="font-bold text-slate-900 text-sm">
              Appraisal Remarks & Audit Trail
            </h3>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 p-1 rounded-md transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-3 text-xs max-h-96 overflow-y-auto">
          {remarks.map((item) => (
            <div
              key={item.id}
              className="p-3.5 bg-slate-50 rounded-lg border border-slate-200 space-y-1.5"
            >
              <div className="flex justify-between items-center font-bold text-slate-800">
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
                  <span>{item.author}</span>
                  <span className="text-[10px] text-blue-600 font-semibold bg-blue-50 px-1.5 py-0.5 rounded">
                    {item.role}
                  </span>
                </div>
                <span className="text-[10px] text-slate-400 font-normal">
                  {item.date}
                </span>
              </div>
              <p className="text-slate-600 leading-relaxed italic">
                "{item.comment}"
              </p>
            </div>
          ))}
        </div>

        <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
          <span className="text-[11px] text-slate-500">
            Official immutable CAS appraisal log
          </span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 bg-slate-800 hover:bg-slate-900 text-white rounded-lg text-xs font-semibold transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
