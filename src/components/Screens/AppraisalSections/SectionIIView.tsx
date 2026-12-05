import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { SectionHeader } from './SectionHeader';

import { FacultyCadre } from '../../../types';
export type { FacultyCadre };

interface SectionIIViewProps {
  cadre: FacultyCadre;
  onSetCadre: (cadre: FacultyCadre) => void;
  onPrevious: () => void;
  onSave: () => void;
  onNext: () => void;
}

export const SectionIIView: React.FC<SectionIIViewProps> = ({
  cadre,
  onSetCadre,
  onPrevious,
  onSave,
  onNext,
}) => {
  const isP = cadre === 'P';
  const isAssoTier = cadre === 'AssoP' || cadre === 'Sr Lec';
  const isApTier = cadre === 'AP' || cadre === 'Lec';

  const criteriaRows = [
    {
      code: 'A',
      title: 'Teaching, Learning, Feedback, Evaluation & Assessment',
      p: 100,
      asso: 150,
      ap: 200,
    },
    {
      code: 'B',
      title: 'Research, Innovation, Collaboration and Industry Connect',
      p: 200,
      asso: 150,
      ap: 100,
    },
    {
      code: 'C',
      title: 'Career Professional Development',
      p: 20,
      asso: 30,
      ap: 40,
    },
    {
      code: 'D',
      title: 'Domain Specific Activities',
      p: 50,
      asso: 75,
      ap: 100,
    },
    {
      code: 'E',
      title: 'Administrative /Executive responsibilities/ Institutional Commitments',
      p: 75,
      asso: 50,
      ap: 30,
    },
    {
      code: 'F',
      title: 'Extension and Outreach Activities',
      p: 45,
      asso: 35,
      ap: 20,
    },
    {
      code: 'G',
      title: 'Personal Attributes',
      p: 10,
      asso: 10,
      ap: 10,
    },
  ];

  return (
    <div className="space-y-6 text-slate-800">
      {/* Banner */}
      <SectionHeader title="Section II – Evaluation Criteria and Marks" />

      {/* Cadre Selection Pill */}
      <div className="bg-white border border-blue-200 rounded-xl p-3 flex flex-wrap items-center justify-between gap-3 text-xs shadow-xs">
        <span className="font-bold text-blue-900">
          Faculty Cadre Matrix (Highlights Applicable Column for Candidate):
        </span>
        <div className="inline-flex flex-wrap rounded-lg border border-blue-200 p-0.5 bg-blue-50/50 gap-0.5">
          <button
            type="button"
            onClick={() => onSetCadre('P')}
            className={`px-3 py-1.5 rounded-md font-bold transition cursor-pointer ${
              cadre === 'P'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-blue-900 hover:text-blue-700'
            }`}
          >
            Professor (P)
          </button>
          <button
            type="button"
            onClick={() => onSetCadre('AssoP')}
            className={`px-3 py-1.5 rounded-md font-bold transition cursor-pointer ${
              cadre === 'AssoP'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-blue-900 hover:text-blue-700'
            }`}
          >
            Associate Professor (AssoP)
          </button>
          <button
            type="button"
            onClick={() => onSetCadre('Sr Lec')}
            className={`px-3 py-1.5 rounded-md font-bold transition cursor-pointer ${
              cadre === 'Sr Lec'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-blue-900 hover:text-blue-700'
            }`}
          >
            Senior Lecturer (Sr Lec)
          </button>
          <button
            type="button"
            onClick={() => onSetCadre('AP')}
            className={`px-3 py-1.5 rounded-md font-bold transition cursor-pointer ${
              cadre === 'AP'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-blue-900 hover:text-blue-700'
            }`}
          >
            Assistant Professor (AP)
          </button>
          <button
            type="button"
            onClick={() => onSetCadre('Lec')}
            className={`px-3 py-1.5 rounded-md font-bold transition cursor-pointer ${
              cadre === 'Lec'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'text-blue-900 hover:text-blue-700'
            }`}
          >
            Lecturer (Lec)
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white border border-blue-200 rounded-xl overflow-hidden shadow-xs">
        <table className="w-full text-xs text-left border-collapse">
          <thead>
            <tr className="border-b border-blue-200 bg-blue-50/40 text-blue-900">
              <th
                rowSpan={2}
                className="w-16 p-3 font-bold text-center border-r border-blue-200"
              >
                Sr No
              </th>
              <th
                rowSpan={2}
                className="p-3 font-bold text-center border-r border-blue-200"
              >
                Criteria
              </th>
              <th colSpan={3} className="p-2 font-bold text-center border-b border-blue-200">
                Max Marks
              </th>
            </tr>
            <tr className="border-b border-blue-200 bg-blue-50/60 text-blue-900 font-bold text-center">
              <th
                className={`w-32 p-2.5 border-r border-blue-200 ${
                  isP ? 'bg-blue-100/90 text-blue-950 font-black ring-2 ring-blue-500/30' : ''
                }`}
              >
                Professor<br />(P)
              </th>
              <th
                className={`w-44 p-2.5 border-r border-blue-200 ${
                  isAssoTier ? 'bg-blue-100/90 text-blue-950 font-black ring-2 ring-blue-500/30' : ''
                }`}
              >
                Associate Professor/<br />Senior Lecturer (AssocP/ Sr Lec)
              </th>
              <th
                className={`w-44 p-2.5 ${
                  isApTier ? 'bg-blue-100/90 text-blue-950 font-black ring-2 ring-blue-500/30' : ''
                }`}
              >
                Assistant Professor/<br />Lecturer (AP/ Lec)
              </th>
            </tr>
          </thead>
          <tbody>
            {criteriaRows.map((r) => (
              <tr key={r.code} className="border-b border-blue-100 hover:bg-blue-50/20">
                <td className="p-3 font-bold text-blue-900 text-center border-r border-blue-200 bg-blue-50/10">
                  {r.code}
                </td>
                <td className="p-3 text-blue-950 font-medium border-r border-blue-200">
                  {r.title}
                </td>
                <td
                  className={`p-3 text-center font-bold border-r border-blue-200 ${
                    isP ? 'bg-blue-50/90 text-blue-900 font-extrabold' : 'text-slate-700'
                  }`}
                >
                  {r.p}
                </td>
                <td
                  className={`p-3 text-center font-bold border-r border-blue-200 ${
                    isAssoTier ? 'bg-blue-50/90 text-blue-900 font-extrabold' : 'text-slate-700'
                  }`}
                >
                  {r.asso}
                </td>
                <td
                  className={`p-3 text-center font-bold ${
                    isApTier ? 'bg-blue-50/90 text-blue-900 font-extrabold' : 'text-slate-700'
                  }`}
                >
                  {r.ap}
                </td>
              </tr>
            ))}
            <tr className="bg-blue-50/40 font-black text-blue-900">
              <td colSpan={2} className="p-3 text-right pr-6 border-r border-blue-200 font-extrabold text-xs uppercase tracking-wider">
                Grand Total
              </td>
              <td className="p-3 text-center border-r border-blue-200 font-black">500</td>
              <td className="p-3 text-center border-r border-blue-200 font-black">500</td>
              <td className="p-3 text-center font-black">500</td>
            </tr>
          </tbody>
        </table>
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
