import React, { useState } from 'react';
import {
  Inbox,
  CheckCircle2,
  Clock,
  Eye,
  FileSpreadsheet,
  ArrowRight,
  Filter,
  User,
} from 'lucide-react';
import { FacultyAppraisalSummary, UserRole } from '../../types';

interface ReviewerQueueScreenProps {
  appraisals: FacultyAppraisalSummary[];
  selectedFacultyId: string;
  onSelectFaculty: (facultyId: string) => void;
  currentUserRole: UserRole;
  onNavigate: (screenId: string) => void;
  onShowToast: (msg: string) => void;
}

export const ReviewerQueueScreen: React.FC<ReviewerQueueScreenProps> = ({
  appraisals,
  selectedFacultyId,
  onSelectFaculty,
  currentUserRole,
  onNavigate,
  onShowToast,
}) => {
  const [filterDepartment, setFilterDepartment] = useState('All');
  const [filterStage, setFilterStage] = useState('All');

  const filtered = appraisals.filter((item) => {
    const matchesDept =
      filterDepartment === 'All' || item.department === filterDepartment;
    const matchesStage =
      filterStage === 'All' || item.currentStage.toString() === filterStage;
    return matchesDept && matchesStage;
  });

  return (
    <div className="space-y-6">
      <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <div className="p-1.5 bg-blue-100 text-blue-700 rounded-lg">
              <Inbox className="w-4 h-4" />
            </div>
            <h2 className="text-lg font-bold text-slate-900">
              Faculty Appraisals Evaluation Queue
            </h2>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            {currentUserRole === 'Admin'
              ? 'Administrator oversight: all submitted appraisal forms across all cadres and departments'
              : 'Appraisal submissions assigned to your evaluation and verification stage'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 text-xs">
            <span className="text-slate-500 font-medium">Department:</span>
            <select
              value={filterDepartment}
              onChange={(e) => setFilterDepartment(e.target.value)}
              className="border border-slate-300 rounded-lg px-2.5 py-1.5 bg-slate-50 font-medium text-xs focus:outline-none"
            >
              <option>All</option>
              <option>Artificial Intelligence and Data Science</option>
              <option>Computer Engineering</option>
            </select>
          </div>

          <div className="flex items-center gap-2 text-xs">
            <span className="text-slate-500 font-medium">Stage:</span>
            <select
              value={filterStage}
              onChange={(e) => setFilterStage(e.target.value)}
              className="border border-slate-300 rounded-lg px-2.5 py-1.5 bg-slate-50 font-medium text-xs focus:outline-none"
            >
              <option>All</option>
              <option value="2">Stage 2 (HoD Review)</option>
              <option value="3">Stage 3 (HoI Endorsement)</option>
              <option value="4">Stage 4 (Reviewing Officer)</option>
            </select>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-600 uppercase text-[11px] font-bold">
                <th className="py-3 px-4">Faculty Member</th>
                <th className="py-3 px-4">Department & Cadre</th>
                <th className="py-3 px-4 text-center">Current Stage</th>
                <th className="py-3 px-4 text-center">Claimed / Max</th>
                <th className="py-3 px-4 text-center">Assessed Score</th>
                <th className="py-3 px-4 text-center">Grade</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {filtered.map((item) => {
                const isSelected = item.facultyId === selectedFacultyId;
                return (
                  <tr
                    key={item.facultyId}
                    className={`transition-colors ${
                      isSelected
                        ? 'bg-blue-50/70 border-l-4 border-l-blue-600'
                        : 'hover:bg-slate-50/80'
                    }`}
                  >
                    <td className="py-3.5 px-4 font-bold text-slate-900">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-full bg-slate-800 text-white flex items-center justify-center font-bold text-[10px]">
                          {item.facultyName
                            .split(' ')
                            .map((n) => n[0])
                            .slice(0, 2)
                            .join('')}
                        </div>
                        <div>
                          <div>{item.facultyName}</div>
                          <div className="text-[10px] text-slate-400 font-normal">
                            Updated {item.lastUpdated}
                          </div>
                        </div>
                      </div>
                    </td>

                    <td className="py-3.5 px-4 text-slate-700">
                      <div>{item.department}</div>
                      <div className="text-[11px] text-slate-500">
                        {item.designation}
                      </div>
                    </td>

                    <td className="py-3.5 px-4 text-center">
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-100 text-amber-800 border border-amber-200">
                        <Clock className="w-3 h-3 text-amber-600" />
                        <span>Stage {item.currentStage}</span>
                      </span>
                    </td>

                    <td className="py-3.5 px-4 text-center font-bold text-blue-700">
                      {item.totalClaimed} / {item.maxPossible}
                    </td>

                    <td className="py-3.5 px-4 text-center font-bold text-emerald-700">
                      {item.totalRoAssessed}
                    </td>

                    <td className="py-3.5 px-4 text-center">
                      <span className="font-extrabold px-2 py-0.5 rounded text-xs bg-emerald-100 text-emerald-800">
                        {item.grade}
                      </span>
                    </td>

                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => {
                            onSelectFaculty(item.facultyId);
                            onNavigate('5');
                            onShowToast(
                              `Viewing appraisal form for ${item.facultyName}`
                            );
                          }}
                          className="px-2.5 py-1 bg-white hover:bg-slate-50 border border-slate-300 rounded text-xs font-semibold text-slate-700 transition flex items-center gap-1 cursor-pointer"
                        >
                          <FileSpreadsheet className="w-3.5 h-3.5 text-blue-600" />
                          <span>Form</span>
                        </button>

                        <button
                          onClick={() => {
                            onSelectFaculty(item.facultyId);
                            onNavigate('7');
                            onShowToast(
                              `Loaded scoring summary for ${item.facultyName}`
                            );
                          }}
                          className="px-2.5 py-1 bg-blue-600 hover:bg-blue-700 text-white rounded text-xs font-semibold shadow transition flex items-center gap-1 cursor-pointer"
                        >
                          <span>Review</span>
                          <ArrowRight className="w-3 h-3" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
          <span>Showing {filtered.length} faculty appraisal records in active review</span>
          <span className="text-slate-700 font-medium">
            Active Reviewing Faculty:{' '}
            <strong className="text-blue-700">
              {appraisals.find((a) => a.facultyId === selectedFacultyId)
                ?.facultyName || 'None selected'}
            </strong>
          </span>
        </div>
      </div>
    </div>
  );
};
