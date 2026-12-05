import React, { useState } from 'react';
import {
  MessageSquareQuote,
  UserCheck,
  ShieldCheck,
  Calendar,
  CheckCircle2,
  FileSpreadsheet,
  Printer,
  Filter,
  Search,
  Award,
} from 'lucide-react';
import { UserProfile, AuditRemark, UserRole } from '../../types';
import { AUDIT_REMARKS } from '../../data/initialData';

interface RemarksSummaryScreenProps {
  currentFaculty: UserProfile;
  currentUserRole: UserRole;
  remarksList?: AuditRemark[];
  onNavigate: (screenId: string) => void;
  onShowToast: (msg: string) => void;
}

export const RemarksSummaryScreen: React.FC<RemarksSummaryScreenProps> = ({
  currentFaculty,
  currentUserRole,
  remarksList,
  onNavigate,
  onShowToast,
}) => {
  const [filterOfficer, setFilterOfficer] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const remarks = (remarksList || AUDIT_REMARKS).filter(
    (r) => r.facultyId === currentFaculty.id
  );

  const filteredRemarks = remarks.filter((r) => {
    const matchesOfficer =
      filterOfficer === 'All' ||
      (filterOfficer === 'Reporting' &&
        (r.author.includes('Sharma') || r.role.includes('Reporting') || r.role.includes('HoD'))) ||
      (filterOfficer === 'Reviewing' &&
        (r.author.includes('Deshmukh') || r.role.includes('Reviewing') || r.role.includes('Dean')));

    const matchesSearch =
      searchQuery === '' ||
      r.comment.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (r.sectionOrTable &&
        r.sectionOrTable.toLowerCase().includes(searchQuery.toLowerCase())) ||
      r.author.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesOfficer && matchesSearch;
  });

  return (
    <div className="space-y-6 text-slate-800">
      {/* Top Banner */}
      <div className="bg-[#0F2744] text-white p-6 rounded-2xl shadow-md flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-blue-500/30 text-blue-200 border border-blue-400/30 flex items-center gap-1">
              <MessageSquareQuote className="w-3.5 h-3.5" /> Performance & Qualitative Observations
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight">
            Officer Remarks & Evaluation Summary
          </h1>
          <p className="text-xs sm:text-sm text-blue-200 mt-1">
            Consolidated supervisory observations for <strong className="text-white">{currentFaculty.name}</strong> ({currentFaculty.title}) by Reporting Officer (HoD) and Reviewing Officer (Dean).
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto no-print">
          <button
            onClick={() => window.print()}
            className="px-3.5 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>Print Remarks Dossier</span>
          </button>
          <button
            onClick={() => onNavigate('5')}
            className="px-3.5 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-xs font-bold flex items-center gap-1.5 shadow transition cursor-pointer"
          >
            <FileSpreadsheet className="w-4 h-4" />
            <span>View Appraisal Form</span>
          </button>
        </div>
      </div>

      {/* Officer Summary Highlight Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Reporting Officer Card */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-3 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-2 h-full bg-blue-600" />
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-800 font-bold flex items-center justify-center text-sm shadow-xs">
                VS
              </div>
              <div>
                <h3 className="font-bold text-sm text-slate-900">
                  Prof. V. K. Sharma
                </h3>
                <p className="text-xs text-blue-700 font-medium">
                  Head of Department & Reporting Officer (Stage 2)
                </p>
              </div>
            </div>
            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
              Verified & Recommended
            </span>
          </div>

          <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 text-xs text-slate-700 space-y-1">
            <div className="font-bold text-slate-900 flex items-center gap-1">
              <Award className="w-3.5 h-3.5 text-blue-600" />
              <span>Section V Overall Assessment:</span>
            </div>
            <p className="italic text-slate-600 leading-relaxed">
              "Faculty demonstrates profound classroom delivery, top-tier research in Deep Learning, and energetic guidance for students. Punctual, proactive, and compliant with all CAS criteria."
            </p>
          </div>

          <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1">
            <span>Overall Recommendation: <strong>Grade A+ (Merit)</strong></span>
            <span>Date of Sign-off: <strong>10 Nov 2025</strong></span>
          </div>
        </div>

        {/* Reviewing Officer Card */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-3 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-2 h-full bg-indigo-600" />
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-indigo-100 text-indigo-800 font-bold flex items-center justify-center text-sm shadow-xs">
                PD
              </div>
              <div>
                <h3 className="font-bold text-sm text-slate-900">
                  Dr. P. Deshmukh
                </h3>
                <p className="text-xs text-indigo-700 font-medium">
                  Dean Academics & Reviewing Officer (Stage 4)
                </p>
              </div>
            </div>
            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-200">
              CAS Endorsed
            </span>
          </div>

          <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 text-xs text-slate-700 space-y-1">
            <div className="font-bold text-slate-900 flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-indigo-600" />
              <span>Section VI Final Reviewing Verdict:</span>
            </div>
            <p className="italic text-slate-600 leading-relaxed">
              "Concur with the Reporting Officer. The candidate fulfills all qualifying API/CAS thresholds. Officially endorsed for higher AGP placement."
            </p>
          </div>

          <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1">
            <span>CAS Stage: <strong>Eligible for Promotion</strong></span>
            <span>Date of Sign-off: <strong>12 Nov 2025</strong></span>
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs flex flex-wrap items-center justify-between gap-3 text-xs no-print">
        <div className="flex items-center gap-3 flex-1 min-w-[240px]">
          <div className="relative flex-1 max-w-sm">
            <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-slate-400" />
            <input
              type="text"
              placeholder="Search remarks, tables, criteria..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-8 pr-3 py-1.5 text-xs rounded-lg border border-slate-300 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
            />
          </div>

          <div className="flex items-center gap-2">
            <Filter className="w-3.5 h-3.5 text-slate-500" />
            <select
              value={filterOfficer}
              onChange={(e) => setFilterOfficer(e.target.value)}
              className="px-2.5 py-1.5 rounded-lg border border-slate-300 bg-slate-50 text-xs font-medium focus:outline-none"
            >
              <option value="All">All Officers</option>
              <option value="Reporting">Reporting Officer (HoD - Prof. V. K. Sharma)</option>
              <option value="Reviewing">Reviewing Officer (Dean - Dr. P. Deshmukh)</option>
            </select>
          </div>
        </div>

        <span className="text-xs text-slate-500 font-medium">
          Showing <strong>{filteredRemarks.length}</strong> official remarks
        </span>
      </div>

      {/* Detailed Remarks Feed */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <MessageSquareQuote className="w-4 h-4 text-blue-600" />
            <span>Table-wise & Section-wise Remarks Registry</span>
          </h2>
          <span className="text-xs text-slate-500">
            Audit Trail & Performance Corroboration
          </span>
        </div>

        <div className="divide-y divide-slate-200">
          {filteredRemarks.length > 0 ? (
            filteredRemarks.map((remark) => {
              const isReporting =
                remark.author.includes('Sharma') || remark.role.includes('Reporting');
              return (
                <div key={remark.id} className="p-5 hover:bg-slate-50/70 transition space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs text-white shadow-xs ${
                          isReporting ? 'bg-blue-600' : 'bg-indigo-600'
                        }`}
                      >
                        {isReporting ? 'VS' : 'PD'}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-sm text-slate-900">
                            {remark.author}
                          </span>
                          <span
                            className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                              isReporting
                                ? 'bg-blue-100 text-blue-800'
                                : 'bg-indigo-100 text-indigo-800'
                            }`}
                          >
                            {remark.role}
                          </span>
                        </div>
                        <div className="text-[11px] text-slate-500 flex items-center gap-2 mt-0.5">
                          <Calendar className="w-3 h-3 text-slate-400" />
                          <span>Evaluation Date: {remark.date}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      {remark.sectionOrTable && (
                        <span className="text-[11px] font-bold px-2.5 py-1 rounded bg-slate-100 text-slate-700 border border-slate-200">
                          {remark.sectionOrTable}
                        </span>
                      )}
                      {remark.rating && (
                        <span className="text-[11px] font-bold px-2.5 py-1 rounded bg-emerald-50 text-emerald-800 border border-emerald-200 flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                          {remark.rating}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="p-3.5 bg-slate-50 rounded-lg border border-slate-200 text-xs text-slate-800 leading-relaxed font-normal">
                    {remark.comment}
                  </div>
                </div>
              );
            })
          ) : (
            <div className="p-8 text-center text-slate-400 text-xs">
              No remarks found matching your filter criteria.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
