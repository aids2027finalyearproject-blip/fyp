import React, { useState } from 'react';
import { Plus, Trash2, Save, ChevronLeft, ChevronRight } from 'lucide-react';
import { SectionHeader } from './SectionHeader';
import { FacultyCadre } from './SectionIIView';
import { UserProfile } from '../../../types';

interface SectionIVDViewProps {
  tableId: string;
  cadre: FacultyCadre;
  currentFaculty?: UserProfile;
  onPrevious: () => void;
  onSave: () => void;
  onNext: () => void;
}

export const SectionIVDView: React.FC<SectionIVDViewProps> = ({
  tableId,
  cadre,
  currentFaculty,
  onPrevious,
  onSave,
  onNext,
}) => {
  const maxD1 = { P: 40, AssoP: 60, 'Sr Lec': 60, AP: 80, Lec: 80 }[cadre] ?? 60;
  const maxD2 = { P: 10, AssoP: 15, 'Sr Lec': 15, AP: 20, Lec: 20 }[cadre] ?? 15;

  // Table D1 Rows - clean initial state
  const [tableD1, setTableD1] = useState([
    { id: '1', period: '', details: '', claimed: 0, ro: 0, rev: 0 },
  ]);

  const totalD1 = Math.min(maxD1, tableD1.reduce((s, r) => s + (Number(r.claimed) || 0), 0));
  const totalD1_ro = Math.min(maxD1, tableD1.reduce((s, r) => s + (Number(r.ro) || 0), 0));
  const totalD1_rev = Math.min(maxD1, tableD1.reduce((s, r) => s + (Number(r.rev) || 0), 0));

  // Table D2 Rows - clean 0 marks
  const [tableD2, setTableD2] = useState([
    { id: '1', param: 'Communication to Parents', claimed: 0, ro: 0, rev: 0 },
    { id: '2', param: 'Professional & Career Guidance Meetings', claimed: 0, ro: 0, rev: 0 },
    { id: '3', param: 'All round Development of Students', claimed: 0, ro: 0, rev: 0 },
    { id: '4', param: 'Pending Fee Dues from Students', claimed: 0, ro: 0, rev: 0 },
  ]);

  const totalD2 = Math.min(maxD2, tableD2.reduce((s, r) => s + (Number(r.claimed) || 0), 0));
  const totalD2_ro = Math.min(maxD2, tableD2.reduce((s, r) => s + (Number(r.ro) || 0), 0));
  const totalD2_rev = Math.min(maxD2, tableD2.reduce((s, r) => s + (Number(r.rev) || 0), 0));

  const [certD1, setCertD1] = useState({
    facultyName: currentFaculty?.name || '',
    institute: '',
    duties: '',
    orderDate: '',
    hodName: '',
  });

  return (
    <div className="space-y-6 text-slate-800">
      <SectionHeader title="Section IV – Evaluation Matrix" />

      {/* Title */}
      <div className="bg-white border border-blue-200 rounded-xl p-4 shadow-xs">
        <h3 className="text-sm sm:text-base font-bold text-blue-950">
          D. Domain Specific Activities (Max marks for P: 50, AssoP: 75, AP: 100)
        </h3>
      </div>

      {/* ---------------------------------------------------- */}
      {/* TABLE D1 */}
      {/* ---------------------------------------------------- */}
      {tableId === 'sec-4-d1' && (
        <div className="space-y-4">
          <div className="bg-white border border-blue-200 rounded-xl p-4 shadow-xs">
            <h4 className="text-xs sm:text-sm font-bold text-blue-900">
              D1. Department/ Programme Specific Activities (P: 40, AssoP/Sr Lec: 60, AP/ Lec: 80)
            </h4>
          </div>

          <div className="bg-white border border-blue-200 rounded-xl overflow-x-auto shadow-xs">
            <div className="text-center font-bold text-blue-900 text-xs py-2 bg-blue-50/30 border-b border-blue-200">
              TABLE D1
            </div>
            <table className="w-full text-xs text-left border-collapse min-w-[750px]">
              <thead>
                <tr className="border-b border-blue-200 bg-blue-50/50 text-blue-900 font-bold text-center">
                  <th className="p-2.5 border-r border-blue-200 w-16">Sr. No.</th>
                  <th className="p-2.5 border-r border-blue-200 w-52">Period of handling responsibility/activity</th>
                  <th className="p-2.5 border-r border-blue-200">Details of responsibility/activity handled</th>
                  <th className="p-2.5 border-r border-blue-200 w-32">Marks claimed by Faculty</th>
                  <th colSpan={2} className="p-1 border-b border-blue-200">Marks assessed by</th>
                  <th className="p-2.5 w-10"></th>
                </tr>
                <tr className="border-b border-blue-200 bg-blue-50/40 text-blue-900 font-bold text-center text-[11px]">
                  <th className="p-1 border-r border-blue-200">A</th>
                  <th className="p-1 border-r border-blue-200">B</th>
                  <th className="p-1 border-r border-blue-200">C</th>
                  <th className="p-1 border-r border-blue-200">D</th>
                  <th className="p-1 border-r border-blue-200 w-32">Reporting Officer (E)</th>
                  <th className="p-1 border-r border-blue-200 w-32">Reviewing Officer (F)</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {tableD1.map((r, idx) => (
                  <tr key={r.id} className="border-b border-blue-100 hover:bg-blue-50/20">
                    <td className="p-2.5 text-center border-r border-blue-200 font-bold text-blue-900">{idx + 1}</td>
                    <td className="p-1.5 border-r border-blue-200">
                      <input
                        type="text"
                        value={r.period}
                        onChange={(e) => setTableD1((prev) => prev.map((item) => (item.id === r.id ? { ...item, period: e.target.value } : item)))}
                        className="w-full px-2 py-1 bg-white border border-blue-200 rounded text-xs"
                      />
                    </td>
                    <td className="p-1.5 border-r border-blue-200">
                      <input
                        type="text"
                        value={r.details}
                        onChange={(e) => setTableD1((prev) => prev.map((item) => (item.id === r.id ? { ...item, details: e.target.value } : item)))}
                        className="w-full px-2 py-1 bg-white border border-blue-200 rounded text-xs"
                      />
                    </td>
                    <td className="p-1.5 border-r border-blue-200 text-center">
                      <input
                        type="number"
                        value={r.claimed}
                        onChange={(e) => setTableD1((prev) => prev.map((item) => (item.id === r.id ? { ...item, claimed: Number(e.target.value) } : item)))}
                        className="w-16 px-2 py-1 bg-white border border-blue-200 rounded text-center text-xs font-bold text-blue-900"
                      />
                    </td>
                    <td className="p-1.5 border-r border-blue-200 text-center">
                      <input
                        type="number"
                        value={r.ro}
                        onChange={(e) => setTableD1((prev) => prev.map((item) => (item.id === r.id ? { ...item, ro: Number(e.target.value) } : item)))}
                        className="w-16 px-2 py-1 bg-white border border-blue-200 rounded text-center text-xs"
                      />
                    </td>
                    <td className="p-1.5 border-r border-blue-200 text-center">
                      <input
                        type="number"
                        value={r.rev}
                        onChange={(e) => setTableD1((prev) => prev.map((item) => (item.id === r.id ? { ...item, rev: Number(e.target.value) } : item)))}
                        className="w-16 px-2 py-1 bg-white border border-blue-200 rounded text-center text-xs"
                      />
                    </td>
                    <td className="p-2 text-center">
                      <button
                        type="button"
                        onClick={() => setTableD1((prev) => prev.filter((item) => item.id !== r.id))}
                        className="text-rose-500 hover:text-rose-700 cursor-pointer p-1"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
                <tr className="bg-blue-50/40 font-bold text-blue-900">
                  <td colSpan={3} className="p-3 border-r border-blue-200 text-xs font-bold">
                    Grand Total of all the Activities undertaken not to exceed Max Marks given for Table D1
                  </td>
                  <td className="p-3 text-center border-r border-blue-200 font-black text-xs text-blue-900">{totalD1}</td>
                  <td className="p-3 text-center border-r border-blue-200 font-black text-xs text-blue-900">{totalD1_ro}</td>
                  <td className="p-3 text-center font-black text-xs text-blue-900">{totalD1_rev}</td>
                </tr>
              </tbody>
            </table>
          </div>

          <button
            type="button"
            onClick={() => {
              setTableD1((prev) => [
                ...prev,
                { id: Date.now().toString(), period: 'Academic Term', details: '', claimed: 10, ro: 10, rev: 10 },
              ]);
            }}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 shadow-sm transition cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add Row</span>
          </button>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            <div className="bg-white border border-blue-200 rounded-xl p-3.5 space-y-2">
              <label className="block text-xs font-bold text-blue-900">Remarks of Reporting Officer (if any):</label>
              <textarea rows={3} defaultValue="Dedicated execution of NBA portfolio and active accreditation contributions." className="w-full p-2.5 bg-white border border-blue-200 rounded-lg text-xs" />
              <div className="flex items-center gap-2 pt-1"><span className="text-xs font-semibold text-slate-600">Name</span><input type="text" defaultValue="Prof. V. K. Sharma" className="flex-1 px-3 py-1 bg-white border border-blue-200 rounded text-xs" /></div>
            </div>
            <div className="bg-white border border-blue-200 rounded-xl p-3.5 space-y-2">
              <label className="block text-xs font-bold text-blue-900">Remarks of Reviewing Officer (if any):</label>
              <textarea rows={3} defaultValue="Departmental leadership acknowledged." className="w-full p-2.5 bg-white border border-blue-200 rounded-lg text-xs" />
              <div className="flex items-center gap-2 pt-1"><span className="text-xs font-semibold text-slate-600">Name</span><input type="text" defaultValue="Dr. P. Deshmukh" className="flex-1 px-3 py-1 bg-white border border-blue-200 rounded text-xs" /></div>
            </div>
          </div>

          <div className="text-[11px] text-slate-500 italic">
            <strong>Note:</strong> Add rows in the Table D1 to add more activities undertaken. Attach Completion Certificate of the activity as per format under and to be ensured by the HoD/ HoI.
          </div>

          {/* Certificate Box */}
          <div className="bg-white border-2 border-dashed border-blue-300 rounded-xl p-5 space-y-3">
            <h5 className="font-bold text-blue-900 text-center uppercase text-xs tracking-wider">
              CERTIFICATE – DEPARTMENT LEVEL ACTIVITY
            </h5>
            <div className="text-xs text-slate-700 leading-loose flex flex-wrap items-center gap-2">
              <span>This is to certify that Dr/Mr/Ms</span>
              <input
                type="text"
                value={certD1.facultyName}
                onChange={(e) => setCertD1((prev) => ({ ...prev, facultyName: e.target.value }))}
                className="px-2.5 py-1 border border-blue-200 rounded font-semibold text-blue-900 bg-blue-50/30"
              />
              <span>from Institute</span>
              <input
                type="text"
                value={certD1.institute}
                onChange={(e) => setCertD1((prev) => ({ ...prev, institute: e.target.value }))}
                className="px-2.5 py-1 border border-blue-200 rounded font-semibold text-blue-900 bg-blue-50/30 flex-1 min-w-[200px]"
              />
              <span>have undertaken the duties of</span>
              <input
                type="text"
                value={certD1.duties}
                onChange={(e) => setCertD1((prev) => ({ ...prev, duties: e.target.value }))}
                className="px-2.5 py-1 border border-blue-200 rounded font-semibold text-blue-900 bg-blue-50/30 flex-1 min-w-[250px]"
              />
              <span>in accordance with the HoD/ HoI Order / Circular dated</span>
              <input
                type="date"
                value={certD1.orderDate}
                onChange={(e) => setCertD1((prev) => ({ ...prev, orderDate: e.target.value }))}
                className="px-2.5 py-1 border border-blue-200 rounded font-semibold text-blue-900 bg-blue-50/30"
              />
              <span>and performed to the satisfaction.</span>
            </div>
            <div className="flex justify-end pt-3 text-xs">
              <div className="flex items-center gap-2">
                <span className="font-bold text-blue-900">Name of HoD/ HoI</span>
                <input
                  type="text"
                  value={certD1.hodName}
                  onChange={(e) => setCertD1((prev) => ({ ...prev, hodName: e.target.value }))}
                  className="px-3 py-1 border border-blue-200 rounded font-bold text-blue-950 bg-white"
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ---------------------------------------------------- */}
      {/* TABLE D2 */}
      {/* ---------------------------------------------------- */}
      {tableId === 'sec-4-d2' && (
        <div className="space-y-4">
          <div className="bg-white border border-blue-200 rounded-xl p-4 shadow-xs">
            <h4 className="text-xs sm:text-sm font-bold text-blue-900">
              Table D2-Faculty Guardian Scheme Evaluation (Max Marks for P: 10, AssoP/Sr Lec:15, AP/ Lec: 20)
            </h4>
          </div>

          <div className="bg-white border border-blue-200 rounded-xl overflow-x-auto shadow-xs">
            <div className="text-center font-bold text-blue-900 text-xs py-2 bg-blue-50/30 border-b border-blue-200">
              TABLE D2
            </div>
            <table className="w-full text-xs text-left border-collapse min-w-[700px]">
              <thead>
                <tr className="border-b border-blue-200 bg-blue-50/50 text-blue-900 font-bold text-center">
                  <th className="p-2.5 border-r border-blue-200 w-16">Sr No</th>
                  <th className="p-2.5 border-r border-blue-200">Evaluation Parameters</th>
                  <th className="p-2.5 border-r border-blue-200 w-36">Score Claimed by Faculty</th>
                  <th className="p-2.5 border-r border-blue-200 w-36">Evaluation by Reporting Officer</th>
                  <th className="p-2.5 border-r border-blue-200 w-36">Evaluation by Reviewing Officer</th>
                </tr>
              </thead>
              <tbody>
                {tableD2.map((r, idx) => (
                  <tr key={r.id} className="border-b border-blue-100 hover:bg-blue-50/20">
                    <td className="p-2.5 text-center border-r border-blue-200 font-bold text-blue-900">{idx + 1}.</td>
                    <td className="p-2.5 border-r border-blue-200 font-medium text-slate-800">{r.param}</td>
                    <td className="p-1.5 border-r border-blue-200 text-center">
                      <input
                        type="number"
                        value={r.claimed}
                        onChange={(e) => setTableD2((prev) => prev.map((item) => (item.id === r.id ? { ...item, claimed: Number(e.target.value) } : item)))}
                        className="w-16 px-2 py-1 bg-white border border-blue-200 rounded text-center text-xs font-bold text-blue-900"
                      />
                    </td>
                    <td className="p-1.5 border-r border-blue-200 text-center">
                      <input
                        type="number"
                        value={r.ro}
                        onChange={(e) => setTableD2((prev) => prev.map((item) => (item.id === r.id ? { ...item, ro: Number(e.target.value) } : item)))}
                        className="w-16 px-2 py-1 bg-white border border-blue-200 rounded text-center text-xs"
                      />
                    </td>
                    <td className="p-1.5 border-r border-blue-200 text-center">
                      <input
                        type="number"
                        value={r.rev}
                        onChange={(e) => setTableD2((prev) => prev.map((item) => (item.id === r.id ? { ...item, rev: Number(e.target.value) } : item)))}
                        className="w-16 px-2 py-1 bg-white border border-blue-200 rounded text-center text-xs"
                      />
                    </td>
                  </tr>
                ))}
                <tr className="bg-blue-50/40 font-bold text-blue-900">
                  <td colSpan={2} className="p-3 border-r border-blue-200 text-xs font-bold">
                    Grand total of Activities 1 to 4(Not to exceed the Max Marks for Table D2)
                  </td>
                  <td className="p-3 text-center border-r border-blue-200 font-black text-xs text-blue-900">{totalD2}</td>
                  <td className="p-3 text-center border-r border-blue-200 font-black text-xs text-blue-900">{totalD2_ro}</td>
                  <td className="p-3 text-center font-black text-xs text-blue-900">{totalD2_rev}</td>
                </tr>
              </tbody>
            </table>
          </div>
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
