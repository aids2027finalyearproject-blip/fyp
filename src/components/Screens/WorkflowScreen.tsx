import React, { useState } from 'react';
import {
  Check,
  Clock,
  CircleAlert,
  Send,
  ShieldCheck,
  FileCheck,
  ChevronRight,
  UserCheck,
} from 'lucide-react';
import { WorkflowStage, UserRole } from '../../types';
import { StatusBadge } from '../Common/StatusBadge';

interface WorkflowScreenProps {
  stages: WorkflowStage[];
  currentFacultyName: string;
  currentUserRole: UserRole;
  onOpenRemarksModal: () => void;
  onAdvanceStage: (step: number) => void;
  onShowToast: (msg: string) => void;
}

export const WorkflowScreen: React.FC<WorkflowScreenProps> = ({
  stages,
  currentFacultyName,
  currentUserRole,
  onOpenRemarksModal,
  onAdvanceStage,
  onShowToast,
}) => {
  const [selectedStep, setSelectedStep] = useState<number | null>(null);

  const canUserActionStage = (stage: WorkflowStage) => {
    if (stage.status === 'Completed') return false;
    if (currentUserRole === 'Admin') return true;
    if (currentUserRole === 'Reporting Officer') {
      return stage.step === 2;
    }
    if (currentUserRole === 'Reviewing Officer') {
      return stage.step === 4;
    }
    if (currentUserRole === 'Faculty') {
      return stage.step === 1;
    }
    return false;
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-100 gap-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="p-1.5 bg-blue-100 text-blue-700 rounded-lg">
                <ShieldCheck className="w-4 h-4" />
              </span>
              <h2 className="text-lg font-bold text-slate-900">
                Appraisal Workflow & Multi-Tier Verification
              </h2>
            </div>
            <p className="text-xs text-slate-500 mt-1">
              Active appraisal dossier of:{' '}
              <strong className="text-slate-800">{currentFacultyName}</strong>
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onOpenRemarksModal}
              className="px-3.5 py-1.5 border border-slate-300 hover:bg-slate-50 text-slate-700 rounded-lg text-xs font-semibold transition cursor-pointer"
            >
              View Remarks History
            </button>
          </div>
        </div>

        {/* Role Access Indicator Banner */}
        <div className="mt-4 p-3 rounded-lg bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2">
            <UserCheck className="w-4 h-4 text-blue-600" />
            <span className="text-slate-600">
              Current Session Authority:{' '}
              <strong className="text-blue-900">{currentUserRole}</strong>
            </span>
          </div>
          <span className="text-[11px] text-slate-500">
            {currentUserRole === 'Faculty'
              ? 'Read-only progress monitoring. Self-submission locked.'
              : currentUserRole === 'Reporting Officer'
              ? 'Authorized to endorse Stage 2 (Reporting Officer & HoD Review).'
              : currentUserRole === 'Reviewing Officer'
              ? 'Authorized to endorse Stage 4 (Reviewing Officer Assessment).'
              : 'Full administrative authority: can endorse or advance all stages.'}
          </span>
        </div>

        {/* Timeline */}
        <div className="py-6 max-w-2xl mx-auto space-y-6">
          {stages.map((item, idx) => {
            const canAction = canUserActionStage(item);
            return (
              <div key={item.step} className="flex items-start gap-4 relative">
                {idx < stages.length - 1 && (
                  <div
                    className={`absolute left-4 top-8 -bottom-6 w-0.5 transition-colors ${
                      item.status === 'Completed'
                        ? 'bg-emerald-400'
                        : 'bg-slate-200'
                    }`}
                  />
                )}
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs z-10 text-white shrink-0 transition-all ${
                    item.status === 'Completed'
                      ? 'bg-emerald-600 shadow-md ring-4 ring-emerald-100'
                      : item.status === 'In Progress'
                      ? 'bg-amber-500 shadow-md ring-4 ring-amber-100'
                      : 'bg-slate-300 text-slate-700'
                  }`}
                >
                  {item.status === 'Completed' ? (
                    <Check className="w-4 h-4" />
                  ) : (
                    item.step
                  )}
                </div>

                <div
                  className={`flex-1 p-4 rounded-xl border transition-all ${
                    item.status === 'Completed'
                      ? 'bg-emerald-50/30 border-emerald-200'
                      : item.status === 'In Progress'
                      ? 'bg-amber-50/30 border-amber-300 ring-1 ring-amber-200'
                      : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="font-bold text-slate-900 text-xs sm:text-sm">
                      {item.title}
                    </h4>
                    <StatusBadge status={item.status} />
                  </div>
                  <p className="text-xs text-slate-500 mt-1">{item.sub}</p>

                  {item.officer && (
                    <div className="mt-2 text-[11px] text-slate-600 flex items-center gap-1.5 font-medium">
                      <span className="text-slate-400">Officer:</span>
                      <span>{item.officer}</span>
                    </div>
                  )}

                  {/* Reviewer / Admin Action Button */}
                  {canAction && (
                    <div className="mt-3 pt-3 border-t border-slate-200 flex items-center justify-between">
                      <span className="text-[11px] text-amber-700 font-semibold">
                        Action Required from {currentUserRole}
                      </span>
                      <button
                        onClick={() => {
                          onAdvanceStage(item.step);
                          onShowToast(
                            `Stage ${item.step} (${item.title}) endorsed successfully!`
                          );
                        }}
                        className="px-3 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded text-xs font-bold shadow flex items-center gap-1 cursor-pointer transition"
                      >
                        <FileCheck className="w-3.5 h-3.5" />
                        <span>Endorse & Approve Stage</span>
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer Actions */}
        <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs text-slate-400">
            Current Stage:{' '}
            <strong className="text-slate-700">
              {stages.find((s) => s.status === 'In Progress')?.title ||
                'All Stages Endorsed'}
            </strong>
          </span>
          {currentUserRole === 'Faculty' ? (
            <button
              onClick={() =>
                onShowToast(
                  'Automated notification reminder dispatched to pending Reviewing Officer.'
                )
              }
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold shadow flex items-center gap-1.5 cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Send Status Reminder</span>
            </button>
          ) : (
            <button
              onClick={onOpenRemarksModal}
              className="px-4 py-2 bg-slate-800 hover:bg-slate-900 text-white rounded-lg text-xs font-semibold shadow cursor-pointer"
            >
              Add Official Assessment Remarks
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
