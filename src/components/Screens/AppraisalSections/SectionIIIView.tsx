import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { SectionHeader } from './SectionHeader';

interface SectionIIIViewProps {
  onPrevious: () => void;
  onSave: () => void;
  onNext: () => void;
}

export const SectionIIIView: React.FC<SectionIIIViewProps> = ({
  onPrevious,
  onSave,
  onNext,
}) => {
  const gradingRows = [
    { pct: 'Above >=90%', points: '>=9.0', grade: 'A+', name: 'Excellent' },
    { pct: '>=80 to <90%', points: '>=8.0 to <9.0', grade: 'A', name: 'Very Good' },
    { pct: '>=70 to <80%', points: '>=7.0 to <8.0', grade: 'B+', name: 'Good' },
    { pct: '>=60 to <70%', points: '>=6.0 to <7.0', grade: 'B', name: 'Fair' },
    { pct: '>=50 to <60%', points: '>=5.0 to <6.0', grade: 'C', name: 'Satisfactory' },
    { pct: '>=45 to <50%', points: '>=4.5 to <5.0', grade: 'D', name: 'Satisfactory with warning' },
    { pct: '< 45%', points: '<4.5', grade: 'E', name: 'Not acceptable' },
  ];

  return (
    <div className="space-y-6 text-slate-800">
      {/* Banner */}
      <SectionHeader title="Section III – Grading Scheme" />

      {/* Table */}
      <div className="bg-white border border-blue-200 rounded-xl overflow-hidden shadow-xs">
        <table className="w-full text-xs text-center border-collapse">
          <thead>
            <tr className="border-b border-blue-200 bg-blue-50/50 text-blue-900 font-bold">
              <th className="p-3 border-r border-blue-200 w-1/4">% Marks</th>
              <th className="p-3 border-r border-blue-200 w-1/4">Grade Marks</th>
              <th className="p-3 border-r border-blue-200 w-1/4">Grade</th>
              <th className="p-3 w-1/4">Grade Nomenclature</th>
            </tr>
          </thead>
          <tbody>
            {gradingRows.map((r, i) => (
              <tr key={i} className="border-b border-blue-100 hover:bg-blue-50/20">
                <td className="p-3 font-semibold text-blue-900 border-r border-blue-200">
                  {r.pct}
                </td>
                <td className="p-3 font-semibold text-blue-800 border-r border-blue-200">
                  {r.points}
                </td>
                <td className="p-3 font-bold text-blue-950 border-r border-blue-200 text-sm">
                  {r.grade}
                </td>
                <td className="p-3 font-medium text-slate-700">
                  {r.name}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Official Footnote Card */}
      <div className="bg-[#EBF3FC] border border-blue-200/90 rounded-xl p-4 text-xs">
        <p className="text-blue-900 font-semibold italic">
          <strong className="underline not-italic font-bold">Note:</strong> Faculty should furnish details in the form for the appraisal period. Attach proofs duly signed by the relevant authorities as specified in various tables.
        </p>
      </div>

      {/* Bottom Actions Bar (Matching KRA/KPI Form UI) */}
      <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-end gap-2">
        <button
          type="button"
          onClick={onPrevious}
          className="px-3.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-bold transition flex items-center gap-1 cursor-pointer"
        >
          <ChevronLeft className="w-3.5 h-3.5" />
          <span>Previous</span>
        </button>
        <button
          type="button"
          onClick={onNext}
          className="px-4 py-1.5 bg-blue-700 hover:bg-blue-800 text-white rounded-lg text-xs font-bold transition flex items-center gap-1 cursor-pointer shadow-xs"
        >
          <span>Next</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
