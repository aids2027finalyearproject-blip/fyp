import React, { useState } from 'react';
import { Plus, Trash2, Save, ChevronLeft, ChevronRight } from 'lucide-react';
import { SectionHeader } from './SectionHeader';
import { FacultyCadre } from './SectionIIView';
import { UserProfile } from '../../../types';

interface SectionIVEViewProps {
  cadre: FacultyCadre;
  currentFaculty?: UserProfile;
  onPrevious: () => void;
  onSave: () => void;
  onNext: () => void;
}

export const SectionIVEView: React.FC<SectionIVEViewProps> = ({
  cadre,
  currentFaculty,
  onPrevious,
  onSave,
  onNext,
}) => {
  const maxE = { P: 75, AssoP: 50, 'Sr Lec': 50, AP: 30, Lec: 30 }[cadre] ?? 50;

  const [tableE, setTableE] = useState([
    {
      id: '1',
      period: '',
      details: '',
      claimed: 0,
      ro: 0,
      rev: 0,
    },
  ]);

  const totalClaimed = Math.min(maxE, tableE.reduce((s, r) => s + (Number(r.claimed) || 0), 0));
  const totalRo = Math.min(maxE, tableE.reduce((s, r) => s + (Number(r.ro) || 0), 0));
  const totalRev = Math.min(maxE, tableE.reduce((s, r) => s + (Number(r.rev) || 0), 0));

  const [roRemarks, setRoRemarks] = useState('');
  const [roName, setRoName] = useState('');
  const [revRemarks, setRevRemarks] = useState('');
  const [revName, setRevName] = useState('');

  // Certificate forms state
  const [certInst, setCertInst] = useState({
    facultyName: currentFaculty?.name || '',
    institute: '',
    duties: '',
    orderNo: '',
    date: '',
    hoiName: '',
  });

  const [certCampus, setCertCampus] = useState({
    facultyName: currentFaculty?.name || '',
    institute: '',
    duties: '',
    orderNo: '',
    date: '',
    coordName: '',
  });

  return (
    <div className="space-y-6 text-slate-800">
      <SectionHeader title="Section IV – Evaluation Matrix" />

      {/* Title Banner */}
      <div className="bg-white border border-blue-200 rounded-xl p-4 shadow-xs space-y-1">
        <h3 className="text-sm sm:text-base font-bold text-blue-900">
          E. Administrative / Executive Responsibilities at Campus/ Institute Level (Max marks for P: 75, AssoP/Sr Lec: 50, AP/ Lec :30)
        </h3>
        <p className="text-xs text-blue-700 italic">
          Faculty to furnish information of Campus / Institute level responsibilities and attach proof.
        </p>
      </div>

      {/* TABLE E */}
      <div className="bg-white border border-blue-200 rounded-xl overflow-x-auto shadow-xs">
        <div className="text-center font-bold text-blue-900 text-xs py-2 bg-blue-50/30 border-b border-blue-200 uppercase tracking-wide">
          TABLE E
        </div>
        <table className="w-full text-xs text-left border-collapse min-w-[750px]">
          <thead>
            <tr className="border-b border-blue-200 bg-blue-50/50 text-blue-900 font-bold text-center">
              <th className="p-2.5 border-r border-blue-200 w-16">Sr No</th>
              <th className="p-2.5 border-r border-blue-200 w-52">
                Period of handling the responsibility/activity
              </th>
              <th className="p-2.5 border-r border-blue-200">
                Details of Responsibility/ Activity Handled
              </th>
              <th className="p-2.5 border-r border-blue-200 w-32">
                Marks claimed by faculty
              </th>
              <th colSpan={2} className="p-1 border-b border-blue-200">
                Marks assessed by
              </th>
              <th className="p-2.5 w-10"></th>
            </tr>
            <tr className="border-b border-blue-200 bg-blue-50/30 text-blue-900 font-bold text-center text-[11px]">
              <th className="p-1 border-r border-blue-200"></th>
              <th className="p-1 border-r border-blue-200"></th>
              <th className="p-1 border-r border-blue-200"></th>
              <th className="p-1 border-r border-blue-200"></th>
              <th className="p-1 border-r border-blue-200 w-32">Reporting Officer</th>
              <th className="p-1 border-r border-blue-200 w-32">Reviewing Officer</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {tableE.map((r, idx) => (
              <tr key={r.id} className="border-b border-blue-100 hover:bg-blue-50/20">
                <td className="p-2.5 text-center border-r border-blue-200 font-bold text-blue-900">
                  {idx + 1}.
                </td>
                <td className="p-1.5 border-r border-blue-200">
                  <input
                    type="text"
                    value={r.period}
                    onChange={(e) =>
                      setTableE((prev) =>
                        prev.map((item) =>
                          item.id === r.id ? { ...item, period: e.target.value } : item
                        )
                      )
                    }
                    className="w-full px-2 py-1 bg-white border border-blue-200 rounded text-xs"
                  />
                </td>
                <td className="p-1.5 border-r border-blue-200">
                  <input
                    type="text"
                    value={r.details}
                    onChange={(e) =>
                      setTableE((prev) =>
                        prev.map((item) =>
                          item.id === r.id ? { ...item, details: e.target.value } : item
                        )
                      )
                    }
                    className="w-full px-2 py-1 bg-white border border-blue-200 rounded text-xs"
                  />
                </td>
                <td className="p-1.5 border-r border-blue-200 text-center">
                  <input
                    type="number"
                    value={r.claimed}
                    onChange={(e) =>
                      setTableE((prev) =>
                        prev.map((item) =>
                          item.id === r.id ? { ...item, claimed: Number(e.target.value) } : item
                        )
                      )
                    }
                    className="w-16 px-2 py-1 bg-white border border-blue-200 rounded text-center text-xs font-bold text-blue-900"
                  />
                </td>
                <td className="p-1.5 border-r border-blue-200 text-center">
                  <input
                    type="number"
                    value={r.ro}
                    onChange={(e) =>
                      setTableE((prev) =>
                        prev.map((item) =>
                          item.id === r.id ? { ...item, ro: Number(e.target.value) } : item
                        )
                      )
                    }
                    className="w-16 px-2 py-1 bg-white border border-blue-200 rounded text-center text-xs"
                  />
                </td>
                <td className="p-1.5 border-r border-blue-200 text-center">
                  <input
                    type="number"
                    value={r.rev}
                    onChange={(e) =>
                      setTableE((prev) =>
                        prev.map((item) =>
                          item.id === r.id ? { ...item, rev: Number(e.target.value) } : item
                        )
                      )
                    }
                    className="w-16 px-2 py-1 bg-white border border-blue-200 rounded text-center text-xs"
                  />
                </td>
                <td className="p-2 text-center">
                  <button
                    type="button"
                    onClick={() => setTableE((prev) => prev.filter((item) => item.id !== r.id))}
                    className="text-rose-500 hover:text-rose-700 cursor-pointer p-1"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
            <tr className="bg-blue-50/40 font-bold text-blue-900">
              <td colSpan={3} className="p-3 border-r border-blue-200 text-xs font-bold">
                Grand Total of all the serials in the table (Not to exceed the Max Marks for Cadre)
              </td>
              <td className="p-3 text-center border-r border-blue-200 font-black text-xs text-blue-900">
                {totalClaimed}
              </td>
              <td className="p-3 text-center border-r border-blue-200 font-black text-xs text-blue-900">
                {totalRo}
              </td>
              <td className="p-3 text-center font-black text-xs text-blue-900">
                {totalRev}
              </td>
              <td></td>
            </tr>
          </tbody>
        </table>
      </div>

      <button
        type="button"
        onClick={() => {
          setTableE((prev) => [
            ...prev,
            {
              id: Date.now().toString(),
              period: 'Academic Session',
              details: '',
              claimed: 5,
              ro: 5,
              rev: 5,
            },
          ]);
        }}
        className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 shadow-sm transition cursor-pointer"
      >
        <Plus className="w-4 h-4" />
        <span>Add Row</span>
      </button>

      {/* Remarks Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white border border-blue-200 rounded-xl p-3.5 space-y-2 shadow-xs">
          <label className="block text-xs font-bold text-blue-900">
            Remarks of Reporting Officer (if any):
          </label>
          <textarea
            rows={3}
            value={roRemarks}
            onChange={(e) => setRoRemarks(e.target.value)}
            className="w-full p-2.5 bg-white border border-blue-200 rounded-lg text-xs"
          />
          <div className="flex items-center gap-2 pt-1">
            <span className="text-xs font-semibold text-slate-600">Name</span>
            <input
              type="text"
              value={roName}
              onChange={(e) => setRoName(e.target.value)}
              className="flex-1 px-3 py-1 bg-white border border-blue-200 rounded text-xs"
            />
          </div>
        </div>

        <div className="bg-white border border-blue-200 rounded-xl p-3.5 space-y-2 shadow-xs">
          <label className="block text-xs font-bold text-blue-900">
            Remarks of Reviewing Officer (if any):
          </label>
          <textarea
            rows={3}
            value={revRemarks}
            onChange={(e) => setRevRemarks(e.target.value)}
            className="w-full p-2.5 bg-white border border-blue-200 rounded-lg text-xs"
          />
          <div className="flex items-center gap-2 pt-1">
            <span className="text-xs font-semibold text-slate-600">Name</span>
            <input
              type="text"
              value={revName}
              onChange={(e) => setRevName(e.target.value)}
              className="flex-1 px-3 py-1 bg-white border border-blue-200 rounded text-xs"
            />
          </div>
        </div>
      </div>

      <div className="bg-blue-50/50 border border-blue-200 rounded-lg p-2.5 text-[11px] text-blue-900">
        <strong>Note:</strong> Add rows in the E table to add more activities undertaken. Attach Completion Certificate as per template below.
      </div>

      {/* CERTIFICATE 1: INSTITUTE LEVEL ACTIVITY */}
      <div className="bg-white border border-blue-200 rounded-xl p-5 space-y-3 shadow-xs">
        <h5 className="font-bold text-blue-900 text-center uppercase text-xs tracking-wider border-b border-blue-100 pb-2">
          CERTIFICATE – INSTITUTE LEVEL ACTIVITY
        </h5>
        <div className="text-xs text-slate-700 leading-loose flex flex-wrap items-center gap-2">
          <span>This is to certify that Dr/Mr/Ms</span>
          <input
            type="text"
            value={certInst.facultyName}
            onChange={(e) => setCertInst({ ...certInst, facultyName: e.target.value })}
            className="px-2.5 py-1 border border-blue-200 rounded font-semibold text-blue-900 bg-white"
          />
          <span>from Institute</span>
          <input
            type="text"
            value={certInst.institute}
            onChange={(e) => setCertInst({ ...certInst, institute: e.target.value })}
            className="px-2.5 py-1 border border-blue-200 rounded font-semibold text-blue-900 bg-white flex-1 min-w-[220px]"
          />
          <span>have undertaken the duties of</span>
          <input
            type="text"
            value={certInst.duties}
            onChange={(e) => setCertInst({ ...certInst, duties: e.target.value })}
            className="px-2.5 py-1 border border-blue-200 rounded font-semibold text-blue-900 bg-white flex-1 min-w-[260px]"
          />
          <span>in accordance with the HoI Order / Circular</span>
          <input
            type="text"
            value={certInst.orderNo}
            onChange={(e) => setCertInst({ ...certInst, orderNo: e.target.value })}
            className="px-2.5 py-1 border border-blue-200 rounded font-semibold text-blue-900 bg-white min-w-[180px]"
          />
          <span>dated</span>
          <input
            type="date"
            value={certInst.date}
            onChange={(e) => setCertInst({ ...certInst, date: e.target.value })}
            className="px-2.5 py-1 border border-blue-200 rounded font-semibold text-blue-900 bg-white"
          />
          <span>and performed to the satisfaction.</span>
        </div>
        <div className="flex justify-end pt-3 text-xs">
          <div className="flex items-center gap-2">
            <span className="font-bold text-blue-900">Name of HoI</span>
            <input
              type="text"
              value={certInst.hoiName}
              onChange={(e) => setCertInst({ ...certInst, hoiName: e.target.value })}
              className="px-3 py-1 border border-blue-200 rounded font-bold text-blue-950 bg-white min-w-[180px]"
            />
          </div>
        </div>
      </div>

      {/* CERTIFICATE 2: CAMPUS LEVEL ACTIVITY */}
      <div className="bg-white border border-blue-200 rounded-xl p-5 space-y-3 shadow-xs">
        <h5 className="font-bold text-blue-900 text-center uppercase text-xs tracking-wider border-b border-blue-100 pb-2">
          CERTIFICATE – CAMPUS LEVEL ACTIVITY
        </h5>
        <div className="text-xs text-slate-700 leading-loose flex flex-wrap items-center gap-2">
          <span>This is to certify that the staff Dr/Mr/Ms</span>
          <input
            type="text"
            value={certCampus.facultyName}
            onChange={(e) => setCertCampus({ ...certCampus, facultyName: e.target.value })}
            className="px-2.5 py-1 border border-blue-200 rounded font-semibold text-blue-900 bg-white"
          />
          <span>from Institute</span>
          <input
            type="text"
            value={certCampus.institute}
            onChange={(e) => setCertCampus({ ...certCampus, institute: e.target.value })}
            className="px-2.5 py-1 border border-blue-200 rounded font-semibold text-blue-900 bg-white flex-1 min-w-[220px]"
          />
          <span>have undertaken the duties of</span>
          <input
            type="text"
            value={certCampus.duties}
            onChange={(e) => setCertCampus({ ...certCampus, duties: e.target.value })}
            className="px-2.5 py-1 border border-blue-200 rounded font-semibold text-blue-900 bg-white flex-1 min-w-[260px]"
          />
          <span>in accordance with the Campus Director Office Order / Circular</span>
          <input
            type="text"
            value={certCampus.orderNo}
            onChange={(e) => setCertCampus({ ...certCampus, orderNo: e.target.value })}
            className="px-2.5 py-1 border border-blue-200 rounded font-semibold text-blue-900 bg-white min-w-[180px]"
          />
          <span>dated</span>
          <input
            type="date"
            value={certCampus.date}
            onChange={(e) => setCertCampus({ ...certCampus, date: e.target.value })}
            className="px-2.5 py-1 border border-blue-200 rounded font-semibold text-blue-900 bg-white"
          />
          <span>and performed to the satisfaction.</span>
        </div>
        <div className="flex justify-end pt-3 text-xs">
          <div className="flex items-center gap-2">
            <span className="font-bold text-blue-900">Name of Overall Coordinator</span>
            <input
              type="text"
              value={certCampus.coordName}
              onChange={(e) => setCertCampus({ ...certCampus, coordName: e.target.value })}
              className="px-3 py-1 border border-blue-200 rounded font-bold text-blue-950 bg-white min-w-[180px]"
            />
          </div>
        </div>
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
