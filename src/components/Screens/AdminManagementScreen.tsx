import React, { useState } from 'react';
import {
  ShieldCheck,
  Calendar,
  Settings,
  Users,
  Award,
  Plus,
  Save,
  CheckCircle,
} from 'lucide-react';
import { SYSTEM_USERS } from '../../data/initialData';
import { UserRole } from '../../types';

interface AdminManagementScreenProps {
  onShowToast: (msg: string) => void;
}

export const AdminManagementScreen: React.FC<AdminManagementScreenProps> = ({
  onShowToast,
}) => {
  const [cycleName, setCycleName] = useState('Academic Year 2025 - 2026');
  const [submissionDeadline, setSubmissionDeadline] = useState('2025-12-15');
  const [hodDeadline, setHodDeadline] = useState('2025-12-30');
  const [deanDeadline, setDeanDeadline] = useState('2026-01-15');
  const [passingPercentage, setPassingPercentage] = useState('75');

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    onShowToast('Institutional CAS policy parameters saved successfully!');
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2">
            <div className="p-1.5 bg-rose-100 text-rose-700 rounded-lg">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <h2 className="text-lg font-bold text-slate-900">
              Institutional Admin & Governance Center
            </h2>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Configure appraisal cycles, review deadlines, role authorizations, and CAS promotion benchmarks
          </p>
        </div>

        <span className="px-3 py-1 bg-rose-50 text-rose-700 border border-rose-200 rounded-full text-xs font-bold">
          Super Admin Mode
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Cycle settings */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
          <h3 className="font-bold text-slate-900 text-sm mb-4 pb-2 border-b border-slate-100 flex items-center gap-2">
            <Calendar className="w-4 h-4 text-blue-600" />
            <span>Annual Cycle & Timeline Configuration</span>
          </h3>

          <form onSubmit={handleSaveSettings} className="space-y-4 text-xs">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Active Cycle Name
              </label>
              <input
                type="text"
                value={cycleName}
                onChange={(e) => setCycleName(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Faculty Submission Cutoff
                </label>
                <input
                  type="date"
                  value={submissionDeadline}
                  onChange={(e) => setSubmissionDeadline(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  HoD Verification Cutoff
                </label>
                <input
                  type="date"
                  value={hodDeadline}
                  onChange={(e) => setHodDeadline(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Dean / Final Approval Cutoff
                </label>
                <input
                  type="date"
                  value={deanDeadline}
                  onChange={(e) => setDeanDeadline(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-2">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  CAS Grade A Minimum Score (%)
                </label>
                <input
                  type="number"
                  value={passingPercentage}
                  onChange={(e) => setPassingPercentage(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Evidence Retention Period
                </label>
                <select className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-xs">
                  <option>7 Years (NAAC / NBA Mandate)</option>
                  <option>5 Years</option>
                  <option>Permanent Archive</option>
                </select>
              </div>
            </div>

            <div className="pt-3 flex justify-end">
              <button
                type="submit"
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold flex items-center gap-1.5 shadow transition cursor-pointer"
              >
                <Save className="w-3.5 h-3.5" />
                <span>Save Governance Parameters</span>
              </button>
            </div>
          </form>
        </div>

        {/* User Roles & Permissions Summary */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
          <h3 className="font-bold text-slate-900 text-sm mb-4 pb-2 border-b border-slate-100 flex items-center gap-2">
            <Users className="w-4 h-4 text-blue-600" />
            <span>Role Authorizations</span>
          </h3>

          <div className="space-y-3">
            {SYSTEM_USERS.map((usr) => (
              <div
                key={usr.id}
                className="p-3 bg-slate-50 rounded-lg border border-slate-200 flex items-center justify-between text-xs"
              >
                <div>
                  <div className="font-bold text-slate-900">{usr.name}</div>
                  <div className="text-[11px] text-slate-500">
                    {usr.department} • {usr.title}
                  </div>
                </div>
                <span
                  className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                    usr.role === 'Admin'
                      ? 'bg-rose-100 text-rose-800'
                      : usr.role === 'Reporting Officer'
                      ? 'bg-amber-100 text-amber-800'
                      : usr.role === 'Reviewing Officer'
                      ? 'bg-indigo-100 text-indigo-800'
                      : 'bg-blue-100 text-blue-800'
                  }`}
                >
                  {usr.role === 'Reporting Officer' ? 'HoD' : usr.role}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 text-center">
            <button
              onClick={() => onShowToast('Role assignment invitation sent')}
              className="w-full py-2 border border-slate-300 hover:bg-slate-50 rounded-lg text-xs font-semibold text-slate-700 transition"
            >
              + Provision New Faculty / Reviewer
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
