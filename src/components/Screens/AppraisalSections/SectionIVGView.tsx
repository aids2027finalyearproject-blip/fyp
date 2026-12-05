import React, { useState } from 'react';
import { Save, ChevronLeft, ChevronRight } from 'lucide-react';
import { SectionHeader } from './SectionHeader';
import { FacultyCadre } from './SectionIIView';

interface SectionIVGViewProps {
  cadre: FacultyCadre;
  onPrevious: () => void;
  onSave: () => void;
  onNext: () => void;
}

export const SectionIVGView: React.FC<SectionIVGViewProps> = ({
  cadre,
  onPrevious,
  onSave,
  onNext,
}) => {
  const [tableG, setTableG] = useState([
    { id: '1', attribute: 'Attitude to work', score: 0 },
    { id: '2', attribute: 'Sense of responsibility', score: 0 },
    { id: '3', attribute: 'Overall bearing and personality', score: 0 },
    { id: '4', attribute: 'Emotional Stability', score: 0 },
    { id: '5', attribute: 'Communication Skills', score: 0 },
    { id: '6', attribute: 'Professional and Administrative Skills', score: 0 },
    { id: '7', attribute: 'Moral courage and willingness to take professional stand', score: 0 },
    { id: '8', attribute: 'Leadership qualities', score: 0 },
    { id: '9', attribute: 'Capacity to work in time limit', score: 0 },
    { id: '10', attribute: 'Decision making Ability', score: 0 },
  ]);

  const totalScore40 = tableG.reduce((acc, r) => acc + (Number(r.score) || 0), 0);
  const weightage10 = Number(((totalScore40 / 40) * 10).toFixed(1));

  // Count marks in each column
  const count04 = tableG.filter((r) => r.score === 4).length * 4;
  const count03 = tableG.filter((r) => r.score === 3).length * 3;
  const count02 = tableG.filter((r) => r.score === 2).length * 2;
  const count01 = tableG.filter((r) => r.score === 1).length * 1;
  const count00 = 0;

  return (
    <div className="space-y-6 text-slate-800">
      <SectionHeader title="Section IV – Evaluation Matrix" />

      {/* Header Banner */}
      <div className="bg-white border border-blue-200 rounded-xl p-4 shadow-xs space-y-1">
        <h3 className="text-sm sm:text-base font-bold text-blue-900">
          G. Personal Attributes (Max marks for P: 10, AssoP/Sr Lec: 10, AP/Lec: 10)
        </h3>
        <p className="text-xs text-blue-700 italic">
          These Marks are to be awarded by the Reporting Officer and/or vetted by the Head of the Institute (HoI).
        </p>
      </div>

      {/* TABLE G */}
      <div className="bg-white border border-blue-200 rounded-xl overflow-x-auto shadow-xs">
        <div className="text-center font-bold text-blue-900 text-xs py-2 bg-blue-50/30 border-b border-blue-200 uppercase tracking-wide">
          TABLE G
        </div>
        <table className="w-full text-xs text-left border-collapse min-w-[700px]">
          <thead>
            <tr className="border-b border-blue-200 bg-blue-50/50 text-blue-900 font-bold text-center">
              <th className="p-2.5 border-r border-blue-200 w-16">Sr No</th>
              <th className="p-2.5 border-r border-blue-200">Personal Attributes</th>
              <th className="p-2.5 border-r border-blue-200 w-24">Marks 04</th>
              <th className="p-2.5 border-r border-blue-200 w-24">Marks 03</th>
              <th className="p-2.5 border-r border-blue-200 w-24">Marks 02</th>
              <th className="p-2.5 border-r border-blue-200 w-24">Marks 01</th>
              <th className="p-2.5 border-r border-blue-200 w-24">Marks 0</th>
            </tr>
          </thead>
          <tbody>
            {tableG.map((r, idx) => (
              <tr key={r.id} className="border-b border-blue-100 hover:bg-blue-50/20">
                <td className="p-2.5 text-center border-r border-blue-200 font-bold text-blue-900">
                  {idx + 1}
                </td>
                <td className="p-2.5 border-r border-blue-200 font-medium text-slate-800">
                  <input
                    type="text"
                    value={r.attribute}
                    onChange={(e) =>
                      setTableG((prev) =>
                        prev.map((item) =>
                          item.id === r.id ? { ...item, attribute: e.target.value } : item
                        )
                      )
                    }
                    className="w-full px-2 py-0.5 bg-transparent border-none rounded text-xs font-medium focus:ring-1 focus:ring-blue-400"
                  />
                </td>
                {[4, 3, 2, 1, 0].map((mark) => (
                  <td key={mark} className="p-1.5 border-r border-blue-200 text-center">
                    <select
                      value={r.score === mark ? '1' : ''}
                      onChange={(e) => {
                        if (e.target.value === '1') {
                          setTableG((prev) =>
                            prev.map((item) =>
                              item.id === r.id ? { ...item, score: mark } : item
                            )
                          );
                        }
                      }}
                      className="w-full px-1 py-1 bg-white border border-blue-200 rounded text-center text-xs font-semibold"
                    >
                      <option value="">-</option>
                      <option value="1">✔ ({mark})</option>
                    </select>
                  </td>
                ))}
              </tr>
            ))}
            {/* Total Marks Out of 40 */}
            <tr className="bg-blue-50/40 font-bold text-blue-900 border-t border-blue-200">
              <td colSpan={2} className="p-3 border-r border-blue-200 text-xs font-bold">
                Total Marks (Out of 40)
              </td>
              <td className="p-2 text-center border-r border-blue-200 font-bold text-xs">
                <input
                  type="text"
                  readOnly
                  value={count04}
                  className="w-full text-center bg-transparent font-bold text-blue-900 text-xs"
                />
              </td>
              <td className="p-2 text-center border-r border-blue-200 font-bold text-xs">
                <input
                  type="text"
                  readOnly
                  value={count03}
                  className="w-full text-center bg-transparent font-bold text-blue-900 text-xs"
                />
              </td>
              <td className="p-2 text-center border-r border-blue-200 font-bold text-xs">
                <input
                  type="text"
                  readOnly
                  value={count02}
                  className="w-full text-center bg-transparent font-bold text-blue-900 text-xs"
                />
              </td>
              <td className="p-2 text-center border-r border-blue-200 font-bold text-xs">
                <input
                  type="text"
                  readOnly
                  value={count01}
                  className="w-full text-center bg-transparent font-bold text-blue-900 text-xs"
                />
              </td>
              <td className="p-2 text-center border-r border-blue-200 font-bold text-xs">
                <input
                  type="text"
                  readOnly
                  value={count00}
                  className="w-full text-center bg-transparent font-bold text-blue-900 text-xs"
                />
              </td>
            </tr>
            {/* Weightage Out of Max Marks(10) for G */}
            <tr className="bg-blue-100/50 font-bold text-blue-950">
              <td colSpan={2} className="p-3 border-r border-blue-200 text-xs font-black">
                Weightage Out of the Max Marks(10) for G: <span className="text-blue-700 ml-2 font-black">{totalScore40} / 40</span>
              </td>
              <td colSpan={5} className="p-3 text-center font-black text-sm text-blue-900">
                {weightage10} / 10
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Bottom Actions Bar (Matching KRA/KPI Form UI) */}
      <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onSave}
          className="px-3.5 py-1.5 bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 rounded-lg text-xs font-bold transition flex items-center gap-1.5 cursor-pointer shadow-2xs"
        >
          <Save className="w-3.5 h-3.5 text-blue-700" />
          <span>Save Draft</span>
        </button>
        <div className="flex items-center gap-2">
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
    </div>
  );
};
