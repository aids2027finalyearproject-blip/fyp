import React, { useState } from 'react';
import { Plus, Pen, Trash2 } from 'lucide-react';
import { KpiItem, UserProfile, UserRole } from '../../types';
import { StatusBadge } from '../Common/StatusBadge';

interface KpiTrackingScreenProps {
  kpis: KpiItem[];
  onOpenAddModal: () => void;
  onOpenEditModal: (kpi: KpiItem) => void;
  onDeleteKpi: (id: number) => void;
  currentUserRole: UserRole;
  currentFaculty: UserProfile;
  searchTerm?: string;
}

export const KpiTrackingScreen: React.FC<KpiTrackingScreenProps> = ({
  kpis,
  onOpenAddModal,
  onOpenEditModal,
  onDeleteKpi,
  currentUserRole,
  currentFaculty,
  searchTerm = '',
}) => {
  const [academicYear, setAcademicYear] = useState('2025 - 2026');
  const [semester, setSemester] = useState('Semester II');
  const [selectedKraFilter, setSelectedKraFilter] = useState('All');

  const isReviewerOrAdmin =
    currentUserRole === 'Reporting Officer' ||
    currentUserRole === 'Reviewing Officer' ||
    currentUserRole === 'Admin';
  const isFaculty = currentUserRole === 'Faculty';

  const filteredKpis = kpis.filter((item) => {
    const matchesSearch =
      searchTerm === '' ||
      item.indicator.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.kra.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (item.remarks &&
        item.remarks.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesKra =
      selectedKraFilter === 'All' || item.kra === selectedKraFilter;

    return matchesSearch && matchesKra;
  });

  return (
    <div className="space-y-6">
      {/* Header controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
        <div>
          <h2 className="text-lg font-bold text-slate-900">
            Personal KRA/KPI Tracking
          </h2>
          <p className="text-xs text-slate-500">
            Track and assess your individual target.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-slate-500">AY:</span>
            <select
              value={academicYear}
              onChange={(e) => setAcademicYear(e.target.value)}
              className="text-xs border border-slate-300 rounded-lg px-2.5 py-1.5 bg-slate-50 font-medium focus:outline-none focus:ring-1 focus:ring-blue-600"
            >
              <option>2025 - 2026</option>
              <option>2024 - 2025</option>
            </select>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-slate-500">Semester:</span>
            <select
              value={semester}
              onChange={(e) => setSemester(e.target.value)}
              className="text-xs border border-slate-300 rounded-lg px-2.5 py-1.5 bg-slate-50 font-medium focus:outline-none focus:ring-1 focus:ring-blue-600"
            >
              <option>Semester II</option>
              <option>Semester I</option>
            </select>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-slate-500">KRA:</span>
            <select
              value={selectedKraFilter}
              onChange={(e) => setSelectedKraFilter(e.target.value)}
              className="text-xs border border-slate-300 rounded-lg px-2.5 py-1.5 bg-slate-50 font-medium focus:outline-none focus:ring-1 focus:ring-blue-600"
            >
              <option>All</option>
              <option>Research & Innovation</option>
              <option>Professional Development</option>
              <option>Academic Delivery</option>
              <option>Student Welfare</option>
              <option>Institutional Research</option>
              <option>Industry Connect</option>
            </select>
          </div>

          {(isFaculty || currentUserRole === 'Admin') && (
            <button
              onClick={onOpenAddModal}
              className="px-3.5 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 shadow transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add KPI</span>
            </button>
          )}
        </div>
      </div>

      {/* KPI Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-600 uppercase text-[11px] font-bold tracking-wider">
                <th className="py-3.5 px-4 w-12 text-center">#</th>
                <th className="py-3.5 px-4">KRA / KPI Indicator</th>
                <th className="py-3.5 px-4 text-center w-24">Target</th>
                <th className="py-3.5 px-4 text-center w-28">Achievement</th>
                <th className="py-3.5 px-4 text-center w-32">Status</th>
                {(isFaculty || currentUserRole === 'Admin') && (
                  <th className="py-3.5 px-4 text-right w-28">Actions</th>
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {filteredKpis.length === 0 ? (
                <tr>
                  <td
                    colSpan={6}
                    className="py-8 text-center text-slate-400 text-xs"
                  >
                    No KPI records found for {currentFaculty.name}.
                  </td>
                </tr>
              ) : (
                filteredKpis.map((item, idx) => (
                  <tr
                    key={item.id}
                    className="hover:bg-slate-50/80 transition-colors"
                  >
                    <td className="py-3.5 px-4 text-center font-medium text-slate-500">
                      {idx + 1}
                    </td>
                    <td className="py-3.5 px-4">
                      <h4 className="font-bold text-slate-900 text-xs">
                        {item.indicator}
                      </h4>
                      <p className="text-xs text-slate-500 mt-0.5 leading-normal">
                        {item.remarks ? (
                          <>
                            <span>{item.remarks}</span>
                            <span className="text-slate-400 text-[11px] ml-1.5">
                              • {item.kra}
                            </span>
                          </>
                        ) : (
                          <span>{item.kra}</span>
                        )}
                      </p>
                    </td>
                    <td className="py-3.5 px-4 text-center font-bold text-slate-700">
                      {item.target}
                    </td>
                    <td className="py-3.5 px-4 text-center font-bold text-blue-700">
                      {item.achieved}
                    </td>
                    <td className="py-3.5 px-4 text-center">
                      <StatusBadge status={item.status} />
                    </td>
                    {(isFaculty || currentUserRole === 'Admin') && (
                      <td className="py-3.5 px-4 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => onOpenEditModal(item)}
                            className="p-1.5 text-slate-600 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors cursor-pointer"
                            title="Edit KPI"
                          >
                            <Pen className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => onDeleteKpi(item.id)}
                            className="p-1.5 text-slate-600 hover:text-rose-600 hover:bg-rose-50 rounded transition-colors cursor-pointer"
                            title="Delete KPI"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    )}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="p-4 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between text-xs text-slate-500 gap-2">
          <span>
            Showing {filteredKpis.length} defined institutional KPIs for{' '}
            {currentFaculty.name}
          </span>
          <span className="font-medium text-slate-700">
            Annual Evaluation Weightage: 100%
          </span>
        </div>
      </div>
    </div>
  );
};
