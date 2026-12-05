import React, { useState, useEffect } from 'react';
import { X, Target } from 'lucide-react';
import { KpiItem, KpiStatus } from '../../types';

interface KpiModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (kpi: Partial<KpiItem>) => void;
  initialData?: KpiItem | null;
}

export const KpiModal: React.FC<KpiModalProps> = ({
  isOpen,
  onClose,
  onSave,
  initialData,
}) => {
  const [kra, setKra] = useState('Research & Innovation');
  const [indicator, setIndicator] = useState('');
  const [target, setTarget] = useState<number | string>(1);
  const [achieved, setAchieved] = useState<number | string>(0);
  const [remarks, setRemarks] = useState('');

  useEffect(() => {
    if (initialData) {
      setKra(initialData.kra);
      setIndicator(initialData.indicator);
      setTarget(initialData.target);
      setAchieved(initialData.achieved);
      setRemarks(initialData.remarks || '');
    } else {
      setKra('Research & Innovation');
      setIndicator('');
      setTarget(1);
      setAchieved(0);
      setRemarks('');
    }
  }, [initialData, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!indicator.trim()) return;

    const numTarget = Number(target) || 0;
    const numAchieved = Number(achieved) || 0;

    let computedStatus: KpiStatus = 'Not Started';
    if (numAchieved >= numTarget && numTarget > 0) computedStatus = 'Completed';
    else if (numAchieved > 0 && numAchieved < numTarget)
      computedStatus = 'In Progress';
    else if (numAchieved === 0 && numTarget > 0) computedStatus = 'Not Started';

    onSave({
      kra,
      indicator: indicator.trim(),
      target: numTarget,
      achieved: numAchieved,
      status: computedStatus,
      remarks: remarks.trim(),
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs no-print">
      <div className="bg-white rounded-xl shadow-2xl border border-slate-200 w-full max-w-lg overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-1.5 bg-blue-100 text-blue-700 rounded-lg">
              <Target className="w-4 h-4" />
            </div>
            <h3 className="font-bold text-slate-900 text-sm">
              {initialData ? 'Edit KPI Indicator' : 'Add KPI'}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 p-1 rounded-md transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4 text-xs">
          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Key Result Area (KRA)
            </label>
            <select
              value={kra}
              onChange={(e) => setKra(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 text-xs font-medium"
            >
              <option>Research & Innovation</option>
              <option>Professional Development</option>
              <option>Academic Delivery</option>
              <option>Student Welfare</option>
              <option>Institutional Research</option>
              <option>Industry Connect</option>
            </select>
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              KPI / Indicator Description
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Research Publications (Scopus/SCI indexed)"
              value={indicator}
              onChange={(e) => setIndicator(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 text-xs"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Target (for the period)
              </label>
              <input
                type="number"
                min="1"
                required
                value={target}
                onChange={(e) => setTarget(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 text-xs"
              />
            </div>
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Achievement (actual)
              </label>
              <input
                type="number"
                min="0"
                required
                value={achieved}
                onChange={(e) => setAchieved(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 text-xs"
              />
            </div>
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              Remarks (optional)
            </label>
            <textarea
              rows={3}
              placeholder="Add verification notes, paper links or details..."
              value={remarks}
              onChange={(e) => setRemarks(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 text-xs"
            />
          </div>

          <div className="pt-3 flex items-center justify-end gap-2 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border border-slate-300 rounded-lg font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold shadow transition-colors cursor-pointer"
            >
              Save Indicator
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
