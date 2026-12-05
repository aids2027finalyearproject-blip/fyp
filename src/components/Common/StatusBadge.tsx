import React from 'react';
import { CircleCheck, Clock, CircleAlert, X } from 'lucide-react';
import { KpiStatus, EvidenceStatus } from '../../types';

interface StatusBadgeProps {
  status: KpiStatus | EvidenceStatus | 'Completed' | 'Pending';
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  switch (status) {
    case 'Completed':
    case 'Verified':
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 border border-emerald-200">
          <CircleCheck className="w-3 h-3 text-emerald-600" />
          <span>{status}</span>
        </span>
      );
    case 'On Track':
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-100 text-blue-800 border border-blue-200">
          <Clock className="w-3 h-3 text-blue-600" />
          <span>{status}</span>
        </span>
      );
    case 'In Progress':
    case 'Pending':
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-100 text-amber-800 border border-amber-200">
          <Clock className="w-3 h-3 text-amber-600" />
          <span>{status}</span>
        </span>
      );
    case 'Incomplete':
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-rose-100 text-rose-800 border border-rose-200">
          <CircleAlert className="w-3 h-3 text-rose-600" />
          <span>{status}</span>
        </span>
      );
    case 'Rejected':
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-red-100 text-red-800 border border-red-200">
          <X className="w-3 h-3 text-red-600" />
          <span>{status}</span>
        </span>
      );
    case 'Not Started':
    default:
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-slate-100 text-slate-700 border border-slate-300">
          <span>Not Started</span>
        </span>
      );
  }
};
