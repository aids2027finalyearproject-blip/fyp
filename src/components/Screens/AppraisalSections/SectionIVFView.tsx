import React, { useState } from 'react';
import { Plus, Trash2, Save, ChevronLeft, ChevronRight } from 'lucide-react';
import { SectionHeader } from './SectionHeader';
import { FacultyCadre } from './SectionIIView';

interface SectionIVFViewProps {
  tableId: string;
  cadre: FacultyCadre;
  onPrevious: () => void;
  onSave: () => void;
  onNext: () => void;
}

export const SectionIVFView: React.FC<SectionIVFViewProps> = ({
  tableId,
  cadre,
  onPrevious,
  onSave,
  onNext,
}) => {
  const maxF = { P: 45, AssoP: 35, 'Sr Lec': 35, AP: 20, Lec: 20 }[cadre] ?? 35;

  // Table F rows - clean initial state
  const [tableF, setTableF] = useState([
    {
      id: '1',
      period: '',
      details: '',
      claimed: 0,
      ro: 0,
      rev: 0,
    },
  ]);

  const totalClaimed = Math.min(maxF, tableF.reduce((s, r) => s + (Number(r.claimed) || 0), 0));
  const totalRo = Math.min(maxF, tableF.reduce((s, r) => s + (Number(r.ro) || 0), 0));
  const totalRev = Math.min(maxF, tableF.reduce((s, r) => s + (Number(r.rev) || 0), 0));

  const [roRemarks, setRoRemarks] = useState('');
  const [roName, setRoName] = useState('');
  const [revRemarks, setRevRemarks] = useState('');
  const [revName, setRevName] = useState('');

  // Table F1: Expert Sessions Delivered - clean initial array
  const [tableF1, setTableF1] = useState<Array<{
    id: string;
    title: string;
    topic: string;
    deliveredAt: string;
    duration: string;
    participants: string;
  }>>([]);

  // Table F2: Other Major Role(s) - clean initial array
  const [tableF2, setTableF2] = useState<Array<{
    id: string;
    orgName: string;
    role: string;
  }>>([]);

  // Table F3: Other Activities - clean initial array
  const [tableF3, setTableF3] = useState<Array<{
    id: string;
    activity: string;
    period: string;
    role: string;
  }>>([]);

  const isF1ToF3View = tableId === 'sec-4-f1' || tableId === 'sec-4-f2' || tableId === 'sec-4-f3';

  return (
    <div className="space-y-6 text-slate-800">
      <SectionHeader title="Section IV – Evaluation Matrix" />

      {/* Main Table F View */}
      {!isF1ToF3View && (
        <>
          {/* Header Banner */}
          <div className="bg-white border border-blue-200 rounded-xl p-4 shadow-xs space-y-1">
            <div className="flex items-center gap-3">
              <span className="w-7 h-7 rounded-md bg-blue-50 text-blue-900 font-black text-sm flex items-center justify-center border border-blue-200">
                F
              </span>
              <h3 className="text-sm sm:text-base font-bold text-blue-900">
                Extension & Outreach Activities (Max marks for P: 45, AssoP/Sr Lec: 35, AP/ Lec: 20)
              </h3>
            </div>
            <p className="text-xs text-blue-700 italic pt-1">
              Furnish information of Extension and Outreach activities and attach proof.
            </p>
          </div>

          {/* TABLE F */}
          <div className="bg-white border border-blue-200 rounded-xl overflow-x-auto shadow-xs">
            <div className="text-center font-bold text-blue-900 text-xs py-2 bg-blue-50/30 border-b border-blue-200 uppercase tracking-wide">
              Table F
            </div>
            <table className="w-full text-xs text-left border-collapse min-w-[750px]">
              <thead>
                <tr className="border-b border-blue-200 bg-blue-50/50 text-blue-900 font-bold text-center">
                  <th className="p-2.5 border-r border-blue-200 w-16">Sr No</th>
                  <th className="p-2.5 border-r border-blue-200 w-52">
                    Period of handling the responsibility/activity
                  </th>
                  <th className="p-2.5 border-r border-blue-200">
                    Details of responsibility/activity handled
                  </th>
                  <th className="p-2.5 border-r border-blue-200 w-32">
                    Marks claimed by Faculty
                  </th>
                  <th className="p-2.5 border-r border-blue-200 w-36">
                    Marks assessed by Reporting Officer
                  </th>
                  <th className="p-2.5 border-r border-blue-200 w-36">
                    Marks assessed by Reviewing Officer
                  </th>
                  <th className="p-2.5 w-10"></th>
                </tr>
              </thead>
              <tbody>
                {tableF.map((r, idx) => (
                  <tr key={r.id} className="border-b border-blue-100 hover:bg-blue-50/20">
                    <td className="p-2.5 text-center border-r border-blue-200 font-bold text-blue-900">
                      {idx + 1}.
                    </td>
                    <td className="p-1.5 border-r border-blue-200">
                      <input
                        type="text"
                        value={r.period}
                        onChange={(e) =>
                          setTableF((prev) =>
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
                          setTableF((prev) =>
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
                          setTableF((prev) =>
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
                          setTableF((prev) =>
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
                          setTableF((prev) =>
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
                        onClick={() => setTableF((prev) => prev.filter((item) => item.id !== r.id))}
                        className="text-rose-500 hover:text-rose-700 cursor-pointer p-1"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
                <tr className="bg-blue-50/40 font-bold text-blue-900">
                  <td colSpan={3} className="p-3 border-r border-blue-200 text-xs font-bold">
                    Grand Total of all the serials in the Table subject to Max Marks for Table F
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
              setTableF((prev) => [
                ...prev,
                {
                  id: Date.now().toString(),
                  period: 'Academic Session',
                  details: '',
                  claimed: 12,
                  ro: 12,
                  rev: 12,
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
                Remarks of Reporting Officer:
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
                Remarks of Reviewing Officer:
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

          {/* Notes to Claim Marks */}
          <div className="bg-white border border-blue-200 rounded-xl p-4 space-y-2 shadow-xs">
            <h5 className="font-bold text-blue-900 text-xs">
              Notes to Claim Marks in Table F
            </h5>
            <ol className="list-decimal list-inside text-xs text-slate-700 space-y-1">
              <li>Every activity and role mentioned in this Table F will have 12 marks subject to max marks for cadre.</li>
              <li>Appreciation/ Recognition Letter to be attached.</li>
              <li>Please furnish the details to support data and marks at Table F1 to F3.</li>
            </ol>
          </div>
        </>
      )}

      {/* Tables F1, F2, F3 View (matching f1-f2-f3_4b3a8366.png) */}
      {isF1ToF3View && (
        <div className="space-y-6">
          {/* Table F1 */}
          <div className="space-y-3">
            <div className="bg-white border border-blue-200 rounded-xl p-3 shadow-xs">
              <h4 className="text-xs sm:text-sm font-bold text-blue-900">
                Table F1- List of Expert Technical Sessions Delivered
              </h4>
            </div>

            <div className="bg-white border border-blue-200 rounded-xl overflow-x-auto shadow-xs">
              <table className="w-full text-xs text-left border-collapse min-w-[700px]">
                <thead>
                  <tr className="border-b border-blue-200 bg-blue-50/50 text-blue-900 font-bold text-center">
                    <th className="p-2.5 border-r border-blue-200 w-16">Sr No</th>
                    <th className="p-2.5 border-r border-blue-200">Title of Programme</th>
                    <th className="p-2.5 border-r border-blue-200">Topic</th>
                    <th className="p-2.5 border-r border-blue-200">Orgn. where Delivered</th>
                    <th className="p-2.5 border-r border-blue-200 w-32">Duration</th>
                    <th className="p-2.5 border-r border-blue-200 w-32">No of Participants</th>
                    <th className="p-2.5 w-10"></th>
                  </tr>
                </thead>
                <tbody>
                  {tableF1.map((r, idx) => (
                    <tr key={r.id} className="border-b border-blue-100 hover:bg-blue-50/20">
                      <td className="p-2.5 text-center border-r border-blue-200 font-bold text-blue-900">
                        {idx + 1}.
                      </td>
                      <td className="p-1.5 border-r border-blue-200">
                        <input
                          type="text"
                          value={r.title}
                          onChange={(e) =>
                            setTableF1((prev) =>
                              prev.map((item) =>
                                item.id === r.id ? { ...item, title: e.target.value } : item
                              )
                            )
                          }
                          className="w-full px-2 py-1 bg-white border border-blue-200 rounded text-xs"
                        />
                      </td>
                      <td className="p-1.5 border-r border-blue-200">
                        <input
                          type="text"
                          value={r.topic}
                          onChange={(e) =>
                            setTableF1((prev) =>
                              prev.map((item) =>
                                item.id === r.id ? { ...item, topic: e.target.value } : item
                              )
                            )
                          }
                          className="w-full px-2 py-1 bg-white border border-blue-200 rounded text-xs"
                        />
                      </td>
                      <td className="p-1.5 border-r border-blue-200">
                        <input
                          type="text"
                          value={r.deliveredAt}
                          onChange={(e) =>
                            setTableF1((prev) =>
                              prev.map((item) =>
                                item.id === r.id ? { ...item, deliveredAt: e.target.value } : item
                              )
                            )
                          }
                          className="w-full px-2 py-1 bg-white border border-blue-200 rounded text-xs"
                        />
                      </td>
                      <td className="p-1.5 border-r border-blue-200">
                        <input
                          type="text"
                          value={r.duration}
                          onChange={(e) =>
                            setTableF1((prev) =>
                              prev.map((item) =>
                                item.id === r.id ? { ...item, duration: e.target.value } : item
                              )
                            )
                          }
                          className="w-full px-2 py-1 bg-white border border-blue-200 rounded text-xs text-center"
                        />
                      </td>
                      <td className="p-1.5 border-r border-blue-200">
                        <input
                          type="text"
                          value={r.participants}
                          onChange={(e) =>
                            setTableF1((prev) =>
                              prev.map((item) =>
                                item.id === r.id ? { ...item, participants: e.target.value } : item
                              )
                            )
                          }
                          className="w-full px-2 py-1 bg-white border border-blue-200 rounded text-xs text-center font-bold text-blue-900"
                        />
                      </td>
                      <td className="p-2 text-center">
                        <button
                          type="button"
                          onClick={() => setTableF1((prev) => prev.filter((item) => item.id !== r.id))}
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
                setTableF1((prev) => [
                  ...prev,
                  {
                    id: Date.now().toString(),
                    title: '',
                    topic: '',
                    deliveredAt: '',
                    duration: '',
                    participants: '',
                  },
                ]);
              }}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 shadow-sm transition cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add Row</span>
            </button>
          </div>

          {/* Table F2 */}
          <div className="space-y-3 pt-2">
            <div className="bg-white border border-blue-200 rounded-xl p-3 shadow-xs">
              <h4 className="text-xs sm:text-sm font-bold text-blue-900">
                Table F2 – Other Major Role(s)
              </h4>
            </div>

            <div className="bg-white border border-blue-200 rounded-xl overflow-x-auto shadow-xs">
              <table className="w-full text-xs text-left border-collapse min-w-[650px]">
                <thead>
                  <tr className="border-b border-blue-200 bg-blue-50/50 text-blue-900 font-bold text-center">
                    <th className="p-2.5 border-r border-blue-200 w-16">Sr No</th>
                    <th className="p-2.5 border-r border-blue-200">Name of the organization</th>
                    <th className="p-2.5 border-r border-blue-200">Role as</th>
                    <th className="p-2.5 w-10"></th>
                  </tr>
                </thead>
                <tbody>
                  {tableF2.map((r, idx) => (
                    <tr key={r.id} className="border-b border-blue-100 hover:bg-blue-50/20">
                      <td className="p-2.5 text-center border-r border-blue-200 font-bold text-blue-900">
                        {idx + 1}.
                      </td>
                      <td className="p-1.5 border-r border-blue-200">
                        <input
                          type="text"
                          value={r.orgName}
                          onChange={(e) =>
                            setTableF2((prev) =>
                              prev.map((item) =>
                                item.id === r.id ? { ...item, orgName: e.target.value } : item
                              )
                            )
                          }
                          className="w-full px-2 py-1 bg-white border border-blue-200 rounded text-xs"
                        />
                      </td>
                      <td className="p-1.5 border-r border-blue-200">
                        <input
                          type="text"
                          value={r.role}
                          onChange={(e) =>
                            setTableF2((prev) =>
                              prev.map((item) =>
                                item.id === r.id ? { ...item, role: e.target.value } : item
                              )
                            )
                          }
                          className="w-full px-2 py-1 bg-white border border-blue-200 rounded text-xs"
                        />
                      </td>
                      <td className="p-2 text-center">
                        <button
                          type="button"
                          onClick={() => setTableF2((prev) => prev.filter((item) => item.id !== r.id))}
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
                setTableF2((prev) => [
                  ...prev,
                  {
                    id: Date.now().toString(),
                    orgName: '',
                    role: '',
                  },
                ]);
              }}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 shadow-sm transition cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add Row</span>
            </button>
          </div>

          {/* Table F3 */}
          <div className="space-y-3 pt-2">
            <div className="bg-white border border-blue-200 rounded-xl p-3 shadow-xs">
              <h4 className="text-xs sm:text-sm font-bold text-blue-900">
                Table F3- List of any Other Activities as Mentioned in the Opening Para of F Section
              </h4>
            </div>

            <div className="bg-white border border-blue-200 rounded-xl overflow-x-auto shadow-xs">
              <table className="w-full text-xs text-left border-collapse min-w-[650px]">
                <thead>
                  <tr className="border-b border-blue-200 bg-blue-50/50 text-blue-900 font-bold text-center">
                    <th className="p-2.5 border-r border-blue-200 w-16">Sr No.</th>
                    <th className="p-2.5 border-r border-blue-200">Name of the activity</th>
                    <th className="p-2.5 border-r border-blue-200 w-44">Period/Date</th>
                    <th className="p-2.5 border-r border-blue-200">Role</th>
                    <th className="p-2.5 w-10"></th>
                  </tr>
                </thead>
                <tbody>
                  {tableF3.map((r, idx) => (
                    <tr key={r.id} className="border-b border-blue-100 hover:bg-blue-50/20">
                      <td className="p-2.5 text-center border-r border-blue-200 font-bold text-blue-900">
                        {idx + 1}.
                      </td>
                      <td className="p-1.5 border-r border-blue-200">
                        <input
                          type="text"
                          value={r.activity}
                          onChange={(e) =>
                            setTableF3((prev) =>
                              prev.map((item) =>
                                item.id === r.id ? { ...item, activity: e.target.value } : item
                              )
                            )
                          }
                          className="w-full px-2 py-1 bg-white border border-blue-200 rounded text-xs"
                        />
                      </td>
                      <td className="p-1.5 border-r border-blue-200">
                        <input
                          type="text"
                          value={r.period}
                          onChange={(e) =>
                            setTableF3((prev) =>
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
                          value={r.role}
                          onChange={(e) =>
                            setTableF3((prev) =>
                              prev.map((item) =>
                                item.id === r.id ? { ...item, role: e.target.value } : item
                              )
                            )
                          }
                          className="w-full px-2 py-1 bg-white border border-blue-200 rounded text-xs"
                        />
                      </td>
                      <td className="p-2 text-center">
                        <button
                          type="button"
                          onClick={() => setTableF3((prev) => prev.filter((item) => item.id !== r.id))}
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
                setTableF3((prev) => [
                  ...prev,
                  {
                    id: Date.now().toString(),
                    activity: '',
                    period: '',
                    role: '',
                  },
                ]);
              }}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 shadow-sm transition cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add Row</span>
            </button>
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
