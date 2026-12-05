import React, { useState } from 'react';
import { Funnel, Download, RefreshCw } from 'lucide-react';
import { FacultyComparisonItem, UserRole } from '../../types';
import { StatusBadge } from '../Common/StatusBadge';

interface ComparisonScreenProps {
  data: FacultyComparisonItem[];
  currentUserRole: UserRole;
  currentFacultyName: string;
  onShowToast: (msg: string) => void;
}

export const ComparisonScreen: React.FC<ComparisonScreenProps> = ({
  data,
  currentUserRole,
  currentFacultyName,
  onShowToast,
}) => {
  const [academicYear, setAcademicYear] = useState('2026 - 2027');
  const [department, setDepartment] = useState('Artificial Intelligence and Data Science');

  if (currentUserRole === 'Faculty') {
    return (
      <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center max-w-xl mx-auto space-y-4 shadow-sm my-12">
        <div className="w-14 h-14 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center mx-auto">
          <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m0 0v2m0-2h2m-2 0H10m4-8H10a2 2 0 00-2 2v8a2 2 0 002 2h4a2 2 0 002-2V9a2 2 0 00-2-2z" />
          </svg>
        </div>
        <h3 className="text-lg font-bold text-slate-900">Access Restricted</h3>
        <p className="text-xs text-slate-600 leading-relaxed">
          Faculty members can only view their own personal performance and appraisal metrics. Comparative peer analytics and department benchmarks are restricted to Reviewing Officers and Institutional Administrators.
        </p>
      </div>
    );
  }

  const filteredData = data.filter((item) => {
    if (department === 'All Departments' || department === 'Artificial Intelligence and Data Science') return true;
    return item.department === department;
  });

  return (
    <div className="space-y-6">
      <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              KPI vs Achievement Comparison Report
            </h2>
            <p className="text-xs text-slate-500">
              Cross-faculty target versus actual delivery benchmark matrix
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <select
              value={academicYear}
              onChange={(e) => setAcademicYear(e.target.value)}
              className="text-xs border border-slate-300 rounded-lg px-3 py-1.5 bg-slate-50 font-medium focus:outline-none"
            >
              <option>2026 - 2027</option>
            </select>

            <select
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              className="text-xs border border-slate-300 rounded-lg px-3 py-1.5 bg-slate-50 font-medium focus:outline-none"
            >
              <option value="Artificial Intelligence and Data Science">
                Artificial Intelligence and Data Science
              </option>
            </select>

            <button
              onClick={() =>
                onShowToast(
                  `Generated fresh KPI comparison report for ${department} (${academicYear})`
                )
              }
              className="px-4 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold shadow transition cursor-pointer flex items-center gap-1.5"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Generate</span>
            </button>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-600 uppercase text-[11px] font-bold">
                <th className="py-3 px-4">Faculty Name</th>
                <th className="py-3 px-4">Department</th>
                <th className="py-3 px-4">KRA / KPI</th>
                <th className="py-3 px-4 text-center">Target</th>
                <th className="py-3 px-4 text-center">Achievement</th>
                <th className="py-3 px-4 text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {filteredData.map((row, i) => {
                const isCurrentFaculty = row.name === currentFacultyName;
                return (
                  <tr
                    key={i}
                    className={`transition-colors ${
                      isCurrentFaculty
                        ? 'bg-blue-50/80 font-bold border-l-4 border-l-blue-600'
                        : 'hover:bg-slate-50/70'
                    }`}
                  >
                    <td className="py-3.5 px-4 font-bold text-slate-900 flex items-center gap-2">
                      <span>{row.name}</span>
                      {isCurrentFaculty && (
                        <span className="text-[10px] px-1.5 py-0.5 rounded bg-blue-200 text-blue-800 font-bold">
                          You
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 px-4 text-slate-600">
                      {row.department}
                    </td>
                    <td className="py-3.5 px-4 text-slate-700 font-medium">
                      {row.kra}
                    </td>
                    <td className="py-3.5 px-4 text-center font-bold text-slate-700">
                      {row.target}
                    </td>
                    <td className="py-3.5 px-4 text-center font-bold text-blue-700">
                      {row.actual}
                    </td>
                    <td className="py-3.5 px-4 text-center">
                      <StatusBadge status={row.status} />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
