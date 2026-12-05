import React, { useState } from 'react';
import { Plus, Trash2, Save, ChevronLeft, ChevronRight } from 'lucide-react';
import { SectionHeader } from './SectionHeader';
import { FacultyCadre } from './SectionIIView';

interface SectionIVCViewProps {
  tableId: string;
  cadre: FacultyCadre;
  onPrevious: () => void;
  onSave: () => void;
  onNext: () => void;
}

export const SectionIVCView: React.FC<SectionIVCViewProps> = ({
  tableId,
  cadre,
  onPrevious,
  onSave,
  onNext,
}) => {
  const maxC = { P: 20, AssoP: 30, 'Sr Lec': 30, AP: 40, Lec: 40 }[cadre] ?? 30;

  const [tableC, setTableC] = useState([
    { id: '1', subCriteria: 'FDP/STTP/ Workshops/ Faculty Training attended', claimed: 0, ro: 0, rev: 0 },
    { id: '2', subCriteria: 'Conferences attended', claimed: 0, ro: 0, rev: 0 },
    { id: '3', subCriteria: 'Online certification through SWAYAM / NPTEL/ NPTEL+ Courses', claimed: 0, ro: 0, rev: 0 },
    { id: '4', subCriteria: 'Industrial Training', claimed: 0, ro: 0, rev: 0 },
    { id: '5', subCriteria: 'Awards at local, University/State, National and International Level', claimed: 0, ro: 0, rev: 0 },
  ]);

  const totalC = Math.min(maxC, tableC.reduce((s, r) => s + (Number(r.claimed) || 0), 0));
  const totalRo = Math.min(maxC, tableC.reduce((s, r) => s + (Number(r.ro) || 0), 0));
  const totalRev = Math.min(maxC, tableC.reduce((s, r) => s + (Number(r.rev) || 0), 0));

  const [tableC1, setTableC1] = useState<Array<{ id: string; title: string; duration: string; organized: string; type: string }>>([]);

  const [remarks, setRemarks] = useState({
    ro: '',
    roName: '',
    rev: '',
    revName: '',
  });

  return (
    <div className="space-y-6 text-slate-800">
      <SectionHeader title="Section IV – Evaluation Matrix" />

      {/* Title */}
      <div className="bg-white border border-blue-200 rounded-xl p-4 shadow-xs">
        <h3 className="text-sm sm:text-base font-bold text-blue-950">
          C. Career/ Professional Development (Max marks for P: 20, AssoP/ Sr Lec: 30, AP/ Lec: 40)
        </h3>
      </div>

      {tableId === 'sec-4-c' && (
        <div className="space-y-4">
          <div className="bg-white border border-blue-200 rounded-xl overflow-x-auto shadow-xs">
            <div className="text-center font-bold text-blue-900 text-xs py-2 bg-blue-50/30 border-b border-blue-200">
              TABLE C
            </div>
            <table className="w-full text-xs text-left border-collapse min-w-[700px]">
              <thead>
                <tr className="border-b border-blue-200 bg-blue-50/50 text-blue-900 font-bold text-center">
                  <th className="p-2.5 border-r border-blue-200 w-16">Sr No</th>
                  <th className="p-2.5 border-r border-blue-200">Sub-Criteria</th>
                  <th className="p-2.5 border-r border-blue-200 w-36">Marks claimed by Faculty</th>
                  <th colSpan={2} className="p-1 border-b border-blue-200">Marks assessed by</th>
                </tr>
                <tr className="border-b border-blue-200 bg-blue-50/40 text-blue-900 font-bold text-center text-[11px]">
                  <th className="p-1 border-r border-blue-200"></th>
                  <th className="p-1 border-r border-blue-200"></th>
                  <th className="p-1 border-r border-blue-200"></th>
                  <th className="p-1 border-r border-blue-200 w-32">Reporting Officer</th>
                  <th className="p-1 border-r border-blue-200 w-32">Reviewing Officer</th>
                </tr>
              </thead>
              <tbody>
                {tableC.map((r, idx) => (
                  <tr key={r.id} className="border-b border-blue-100 hover:bg-blue-50/20">
                    <td className="p-2.5 text-center border-r border-blue-200 font-bold text-blue-900">{idx + 1}.</td>
                    <td className="p-2.5 border-r border-blue-200 font-medium text-slate-800">{r.subCriteria}</td>
                    <td className="p-1.5 border-r border-blue-200 text-center">
                      <input
                        type="number"
                        value={r.claimed}
                        onChange={(e) => setTableC((prev) => prev.map((item) => (item.id === r.id ? { ...item, claimed: Number(e.target.value) } : item)))}
                        className="w-16 px-2 py-1 bg-white border border-blue-200 rounded text-center text-xs font-bold text-blue-900"
                      />
                    </td>
                    <td className="p-1.5 border-r border-blue-200 text-center">
                      <input
                        type="number"
                        value={r.ro}
                        onChange={(e) => setTableC((prev) => prev.map((item) => (item.id === r.id ? { ...item, ro: Number(e.target.value) } : item)))}
                        className="w-16 px-2 py-1 bg-white border border-blue-200 rounded text-center text-xs"
                      />
                    </td>
                    <td className="p-1.5 border-r border-blue-200 text-center">
                      <input
                        type="number"
                        value={r.rev}
                        onChange={(e) => setTableC((prev) => prev.map((item) => (item.id === r.id ? { ...item, rev: Number(e.target.value) } : item)))}
                        className="w-16 px-2 py-1 bg-white border border-blue-200 rounded text-center text-xs"
                      />
                    </td>
                  </tr>
                ))}
                <tr className="bg-blue-50/40 font-black text-blue-900">
                  <td colSpan={2} className="p-3 text-right pr-6 border-r border-blue-200 text-xs font-bold">
                    Grand Total of Sr No1 to 5
                  </td>
                  <td className="p-3 text-center border-r border-blue-200 font-black text-xs text-blue-900">{totalC}</td>
                  <td className="p-3 text-center border-r border-blue-200 font-black text-xs text-blue-900">{totalRo}</td>
                  <td className="p-3 text-center font-black text-xs text-blue-900">{totalRev}</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            <div className="bg-white border border-blue-200 rounded-xl p-3.5 space-y-2">
              <label className="block text-xs font-bold text-blue-900">Remarks of Reporting Officer (if any):</label>
              <textarea
                rows={3}
                value={remarks.ro}
                onChange={(e) => setRemarks((prev) => ({ ...prev, ro: e.target.value }))}
                className="w-full p-2.5 bg-white border border-blue-200 rounded-lg text-xs focus:ring-1 focus:ring-blue-500 focus:outline-none"
              />
              <div className="flex items-center gap-2 pt-1">
                <span className="text-xs font-semibold text-slate-600">Name and signature</span>
                <input
                  type="text"
                  value={remarks.roName}
                  onChange={(e) => setRemarks((prev) => ({ ...prev, roName: e.target.value }))}
                  className="flex-1 px-3 py-1 bg-white border border-blue-200 rounded text-xs"
                />
              </div>
            </div>

            <div className="bg-white border border-blue-200 rounded-xl p-3.5 space-y-2">
              <label className="block text-xs font-bold text-blue-900">Remarks of Reviewing Officer (if any):</label>
              <textarea
                rows={3}
                value={remarks.rev}
                onChange={(e) => setRemarks((prev) => ({ ...prev, rev: e.target.value }))}
                className="w-full p-2.5 bg-white border border-blue-200 rounded-lg text-xs focus:ring-1 focus:ring-blue-500 focus:outline-none"
              />
              <div className="flex items-center gap-2 pt-1">
                <span className="text-xs font-semibold text-slate-600">Name and signature</span>
                <input
                  type="text"
                  value={remarks.revName}
                  onChange={(e) => setRemarks((prev) => ({ ...prev, revName: e.target.value }))}
                  className="flex-1 px-3 py-1 bg-white border border-blue-200 rounded text-xs"
                />
              </div>
            </div>
          </div>

          <div className="bg-[#EBF3FC] border border-blue-200/90 rounded-xl p-3 text-xs">
            <p className="text-blue-900 font-medium">
              Please furnish the following details to support data and marks calculated in <strong className="font-bold">Table C</strong>.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onSave}
              className="px-5 py-2 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-sm transition cursor-pointer"
            >
              Save
            </button>
          </div>
        </div>
      )}

      {/* ---------------------------------------------------- */}
      {/* TABLE C1 */}
      {/* ---------------------------------------------------- */}
      {tableId === 'sec-4-c1' && (
        <div className="space-y-4">
          <div className="bg-white border border-blue-200 rounded-xl p-4 shadow-xs">
            <h4 className="text-xs sm:text-sm font-bold text-blue-900">
              Table C1-List of FDP/STTP/Workshop/Conference/SWAYAM/NPTEL/NPTEL+ Courses/ Industrial training/Faculty Training Attended
            </h4>
          </div>

          <div className="bg-white border border-blue-200 rounded-xl overflow-x-auto shadow-xs">
            <div className="text-center font-bold text-blue-900 text-xs py-2 bg-blue-50/30 border-b border-blue-200">
              TABLE C1
            </div>
            <table className="w-full text-xs text-left border-collapse min-w-[750px]">
              <thead>
                <tr className="border-b border-blue-200 bg-blue-50/50 text-blue-900 font-bold text-center">
                  <th className="p-2.5 border-r border-blue-200 w-16">Sr No</th>
                  <th className="p-2.5 border-r border-blue-200">Title of the program</th>
                  <th className="p-2.5 border-r border-blue-200 w-48">Duration</th>
                  <th className="p-2.5 border-r border-blue-200 w-52">Organized by</th>
                  <th className="p-2.5 border-r border-blue-200 w-64">
                    Type (FDP / Workshop/ Conference/ SWAYAM/NPTEL/NPTEL+/Industrial training/Faculty Training)
                  </th>
                  <th className="p-2.5 w-10"></th>
                </tr>
              </thead>
              <tbody>
                {tableC1.map((r, idx) => (
                  <tr key={r.id} className="border-b border-blue-100 hover:bg-blue-50/20">
                    <td className="p-2.5 text-center border-r border-blue-200 font-bold text-blue-900">{idx + 1}.</td>
                    <td className="p-1.5 border-r border-blue-200">
                      <input
                        type="text"
                        value={r.title}
                        onChange={(e) => setTableC1((prev) => prev.map((item) => (item.id === r.id ? { ...item, title: e.target.value } : item)))}
                        className="w-full px-2 py-1 bg-white border border-blue-200 rounded text-xs"
                      />
                    </td>
                    <td className="p-1.5 border-r border-blue-200">
                      <input
                        type="text"
                        value={r.duration}
                        onChange={(e) => setTableC1((prev) => prev.map((item) => (item.id === r.id ? { ...item, duration: e.target.value } : item)))}
                        className="w-full px-2 py-1 bg-white border border-blue-200 rounded text-xs"
                      />
                    </td>
                    <td className="p-1.5 border-r border-blue-200">
                      <input
                        type="text"
                        value={r.organized}
                        onChange={(e) => setTableC1((prev) => prev.map((item) => (item.id === r.id ? { ...item, organized: e.target.value } : item)))}
                        className="w-full px-2 py-1 bg-white border border-blue-200 rounded text-xs"
                      />
                    </td>
                    <td className="p-1.5 border-r border-blue-200">
                      <input
                        type="text"
                        value={r.type}
                        onChange={(e) => setTableC1((prev) => prev.map((item) => (item.id === r.id ? { ...item, type: e.target.value } : item)))}
                        className="w-full px-2 py-1 bg-white border border-blue-200 rounded text-xs"
                      />
                    </td>
                    <td className="p-2 text-center">
                      <button
                        type="button"
                        onClick={() => setTableC1((prev) => prev.filter((item) => item.id !== r.id))}
                        className="text-rose-500 hover:text-rose-700 cursor-pointer p-1"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <button
            type="button"
            onClick={() => {
              setTableC1((prev) => [
                ...prev,
                { id: Date.now().toString(), title: '', duration: '', organized: '', type: 'FDP' },
              ]);
            }}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 shadow-sm transition cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add Row</span>
          </button>
        </div>
      )}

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
