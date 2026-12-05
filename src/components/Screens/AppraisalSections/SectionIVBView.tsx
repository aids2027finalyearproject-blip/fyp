import React, { useState } from 'react';
import { Plus, Trash2, Save, ChevronLeft, ChevronRight } from 'lucide-react';
import { SectionHeader } from './SectionHeader';
import { FacultyCadre } from './SectionIIView';
import { UserProfile } from '../../../types';

interface SectionIVBViewProps {
  tableId: string;
  cadre: FacultyCadre;
  currentFaculty?: UserProfile;
  onPrevious: () => void;
  onSave: () => void;
  onNext: () => void;
}

export const SectionIVBView: React.FC<SectionIVBViewProps> = ({
  tableId,
  cadre,
  currentFaculty,
  onPrevious,
  onSave,
  onNext,
}) => {
  // ----------------------------------------------------
  // TABLE B (OVERVIEW SUMMARY) - clean 0 marks with Mandatory flags
  // ----------------------------------------------------
  const [rowsB, setRowsB] = useState([
    { id: '1', tableRef: 'B1', isMandatory: true, subCriteria: 'Publications', weightage: '50/40/30', claimed: 0, ro: 0, rev: 0 },
    { id: '2', tableRef: 'B2', isMandatory: true, subCriteria: 'Indian Patents', weightage: '20/15/10', claimed: 0, ro: 0, rev: 0 },
    { id: '3', tableRef: 'B3', isMandatory: false, subCriteria: 'MOU with Industries/ Institutes/ Orgn/ NGO', weightage: '20/15/10', claimed: 0, ro: 0, rev: 0 },
    { id: '4', tableRef: 'B4', isMandatory: false, subCriteria: 'Facilities created from Research / Industrial Fund/ Institute Funds', weightage: '20/15/10', claimed: 0, ro: 0, rev: 0 },
    { id: '5', tableRef: 'B5', isMandatory: true, subCriteria: 'Consultancy', weightage: '30/20/10', claimed: 0, ro: 0, rev: 0 },
    { id: '6', tableRef: 'B6', isMandatory: true, subCriteria: 'Sponsored Research Project', weightage: '20/15/10', claimed: 0, ro: 0, rev: 0 },
    { id: '7', tableRef: 'B7', isMandatory: false, subCriteria: 'Ph D Guided', weightage: '20/15/10', claimed: 0, ro: 0, rev: 0 },
    { id: '8', tableRef: 'B8', isMandatory: false, subCriteria: 'Journal, Conference Reviewer, Member of Editorial Board', weightage: '20/15/10', claimed: 0, ro: 0, rev: 0 },
    { id: '9', tableRef: 'B9', isMandatory: false, subCriteria: 'Technology Transfer', weightage: '20/15/10', claimed: 0, ro: 0, rev: 0 },
    { id: '10', tableRef: 'B10', isMandatory: false, subCriteria: 'Registered Copyrights', weightage: '20/15/10', claimed: 0, ro: 0, rev: 0 },
  ]);

  const totalD_B = rowsB.reduce((s, r) => s + (Number(r.claimed) || 0), 0);

  // ----------------------------------------------------
  // SUB-TABLES (B1 to B10) - clean empty initial states
  // ----------------------------------------------------
  const [tableB1, setTableB1] = useState<Array<{ id: string; author: string; title: string; journal: string; details: string; indexing: string; impact: string }>>([]);
  const [tableB2, setTableB2] = useState<Array<{ id: string; authors: string; title: string; details: string; status: string }>>([]);
  const [tableB3, setTableB3] = useState<Array<{ id: string; org: string; purpose: string; inhouse: string; role: string }>>([]);
  const [tableB4, setTableB4] = useState<Array<{ id: string; lab: string; agency: string; equipment: string; amount: string; revamp: string }>>([]);
  const [tableB5, setTableB5] = useState<Array<{ id: string; industry: string; type: string; collaborators: string; amount: string }>>([]);
  const [tableB6, setTableB6] = useState<Array<{ id: string; title: string; purpose: string; agency: string; dateSub: string; granted: string; grantRec: string; dateRec: string; coInv: string; utilPct: string }>>([]);
  const [tableB7, setTableB7] = useState<Array<{ id: string; thesis: string; candidate: string; addlSup: string; startDate: string; pubs: string; status: string }>>([]);
  const [tableB8i, setTableB8i] = useState<Array<{ id: string; name: string; publisher: string; details: string; type: string; indexing: string; impact: string; papers: number }>>([]);
  const [tableB8ii, setTableB8ii] = useState<Array<{ id: string; name: string; publisher: string; details: string; type: string; impact: string; role: string }>>([]);
  const [tableB9Text, setTableB9Text] = useState<string>('');
  const [tableB10, setTableB10] = useState<Array<{ id: string; regNo: string; author: string; classWork: string; title: string; regDate: string; remarks: string }>>([]);

  return (
    <div className="space-y-6 text-slate-800">
      <SectionHeader title="Section IV – Evaluation Matrix" />

      {/* Subsection B Title */}
      <div className="bg-white border border-blue-200 rounded-xl p-4 shadow-xs">
        <h3 className="text-sm sm:text-base font-bold text-blue-950">
          B Research, Innovation, Collaborations and Industry Connect (Max Marks for P: 200, Asso P / Sr Lec: 150, AP/ Lec: 100)
        </h3>
        <p className="text-xs text-slate-500 mt-0.5">
          Provide details in the supporting Tables B1-B10 and attach proofs.
        </p>
      </div>

      {/* ---------------------------------------------------- */}
      {/* TABLE B SUMMARY */}
      {/* ---------------------------------------------------- */}
      {tableId === 'sec-4-b' && (
        <div className="space-y-4">
          {/* Mandatory Criteria Banner */}
          <div className="bg-amber-50/90 border border-amber-200 rounded-xl p-3 flex flex-wrap items-center justify-between gap-2 shadow-2xs">
            <div className="flex items-center gap-2 text-xs text-amber-950">
              <span className="px-2 py-0.5 bg-amber-200 text-amber-950 font-black rounded text-[10.5px] uppercase tracking-wider">
                Mandatory Criteria
              </span>
              <span className="font-semibold">
                Table B1 (Publications), Table B2 (Patents), Table B5 (Consultancy), and Table B6 (Sponsored Research Projects) are mandatory for all faculty cadres.
              </span>
            </div>
            <span className="text-[11px] text-amber-800 font-bold bg-amber-100/60 px-2 py-0.5 rounded border border-amber-300">
              Tables B1, B2, B5, B6
            </span>
          </div>

          <div className="bg-white border border-blue-200 rounded-xl overflow-x-auto shadow-xs">
            <div className="text-center font-bold text-blue-900 text-xs py-2 bg-blue-50/30 border-b border-blue-200">
              TABLE B
            </div>
            <table className="w-full text-xs text-left border-collapse min-w-[750px]">
              <thead>
                <tr className="border-b border-blue-200 bg-blue-50/50 text-blue-900 font-bold text-center">
                  <th className="p-2.5 border-r border-blue-200 w-16">Sr No</th>
                  <th className="p-2.5 border-r border-blue-200">Sub-Criteria</th>
                  <th className="p-2.5 border-r border-blue-200 w-44">Weightage (P/AssoP; Ser Lec/ AP; Lec)</th>
                  <th className="p-2.5 border-r border-blue-200 w-32">Marks claimed by Faculty</th>
                  <th colSpan={2} className="p-1 border-b border-blue-200">Marks assessed by</th>
                </tr>
                <tr className="border-b border-blue-200 bg-blue-50/40 text-blue-900 font-bold text-center text-[11px]">
                  <th className="p-1 border-r border-blue-200">A</th>
                  <th className="p-1 border-r border-blue-200">B</th>
                  <th className="p-1 border-r border-blue-200">C</th>
                  <th className="p-1 border-r border-blue-200">D</th>
                  <th className="p-1 border-r border-blue-200 w-28">Reporting Officer (E)</th>
                  <th className="p-1 border-blue-200 w-28">Reviewing Officer (F)</th>
                </tr>
              </thead>
              <tbody>
                {rowsB.map((r, i) => (
                  <tr key={r.id} className="border-b border-blue-100 hover:bg-blue-50/20">
                    <td className="p-2.5 text-center border-r border-blue-200 font-bold text-blue-900">{i + 1}</td>
                    <td className="p-2.5 border-r border-blue-200 font-medium text-slate-800">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5">
                          <span className="font-bold text-blue-900 text-xs">{r.tableRef}.</span>
                          <span>{r.subCriteria}</span>
                        </div>
                        {r.isMandatory && (
                          <span className="px-1.5 py-0.5 text-[10px] font-bold text-amber-900 bg-amber-100 border border-amber-300 rounded shadow-2xs whitespace-nowrap">
                            Mandatory
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="p-2.5 border-r border-blue-200 text-center font-semibold text-slate-600">{r.weightage}</td>
                    <td className="p-1.5 border-r border-blue-200 text-center">
                      <input
                        type="number"
                        value={r.claimed}
                        onChange={(e) => {
                          const val = Number(e.target.value);
                          setRowsB((prev) => prev.map((item) => (item.id === r.id ? { ...item, claimed: val } : item)));
                        }}
                        className="w-16 px-2 py-1 bg-white border border-blue-200 rounded text-center text-xs font-bold text-blue-900"
                      />
                    </td>
                    <td className="p-1.5 border-r border-blue-200 text-center">
                      <input
                        type="number"
                        value={r.ro}
                        onChange={(e) => {
                          const val = Number(e.target.value);
                          setRowsB((prev) => prev.map((item) => (item.id === r.id ? { ...item, ro: val } : item)));
                        }}
                        className="w-16 px-2 py-1 bg-white border border-blue-200 rounded text-center text-xs"
                      />
                    </td>
                    <td className="p-1.5 text-center">
                      <input
                        type="number"
                        value={r.rev}
                        onChange={(e) => {
                          const val = Number(e.target.value);
                          setRowsB((prev) => prev.map((item) => (item.id === r.id ? { ...item, rev: val } : item)));
                        }}
                        className="w-16 px-2 py-1 bg-white border border-blue-200 rounded text-center text-xs"
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
            <div className="flex items-center gap-3 text-xs font-bold text-blue-900">
              <span>Total of Column D for Sr No 1 to 10 (Upto the Max Marks allotted for Table B)</span>
              <div className="px-4 py-1.5 bg-blue-50 border border-blue-200 rounded-lg text-blue-950 font-black">
                {totalD_B}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            <div className="bg-white border border-blue-200 rounded-xl p-3.5 space-y-2">
              <label className="block text-xs font-bold text-blue-900">
                Remarks of Reporting Officer (if any):
              </label>
              <textarea
                rows={3}
                defaultValue="Research indices vetted. Patents published and consultancy receipts validated through finance office."
                className="w-full p-2.5 bg-white border border-blue-200 rounded-lg text-xs focus:ring-1 focus:ring-blue-500 focus:outline-none"
              />
              <div className="flex items-center gap-2 pt-1">
                <span className="text-xs font-semibold text-slate-600">Name</span>
                <input
                  type="text"
                  defaultValue="Prof. V. K. Sharma"
                  className="flex-1 px-3 py-1 bg-white border border-blue-200 rounded text-xs"
                />
              </div>
            </div>

            <div className="bg-white border border-blue-200 rounded-xl p-3.5 space-y-2">
              <label className="block text-xs font-bold text-blue-900">
                Remarks of Reviewing Officer (if any):
              </label>
              <textarea
                rows={3}
                defaultValue="Commendable efforts in securing external sponsored funding and Scopus Q1 publications."
                className="w-full p-2.5 bg-white border border-blue-200 rounded-lg text-xs focus:ring-1 focus:ring-blue-500 focus:outline-none"
              />
              <div className="flex items-center gap-2 pt-1">
                <span className="text-xs font-semibold text-slate-600">Name</span>
                <input
                  type="text"
                  defaultValue="Dr. P. Deshmukh"
                  className="flex-1 px-3 py-1 bg-white border border-blue-200 rounded text-xs"
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ---------------------------------------------------- */}
      {/* TABLE B1: Publications */}
      {/* ---------------------------------------------------- */}
      {tableId === 'sec-4-b1' && (
        <div className="space-y-4">
          <div className="bg-white border border-blue-200 rounded-xl p-4 shadow-xs">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <h4 className="text-xs sm:text-sm font-bold text-blue-900">
                Table B1– Details on Publications (Max marks for P: 50, AssoP/Sr Lec: 40, AP/Lec: 30)
              </h4>
              <span className="px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-900 bg-amber-100 border border-amber-300 rounded-full">
                Mandatory Sub-criteria
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Provide details of publications and attach indexing proof (SCOPUS / WoS / UGC-CARE).
            </p>
          </div>

          {/* Cadre Publication & Authoring Norms Card (Visible below header) */}
          <div className="bg-blue-50/60 border border-blue-200 rounded-xl p-3.5 space-y-2.5 shadow-2xs">
            {/* 3. Professor Requirement */}
            {cadre === 'P' && (
              <div className="bg-white rounded-lg p-3 border border-blue-200 space-y-2">
                <div className="flex items-center justify-between flex-wrap gap-1">
                  <div className="font-bold text-blue-950 text-xs">
                    Professor Norms:
                  </div>
                  <span className="text-[11px] font-extrabold text-blue-900 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                    Total: 50 Marks
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                  <div className="p-2.5 bg-blue-50/50 rounded-lg border border-blue-100 flex items-center justify-between">
                    <span className="font-semibold text-slate-800">2 Paper to be Published in assessment year</span>
                    <span className="font-bold text-blue-900 bg-white px-2 py-0.5 rounded border border-blue-200 text-xs">40 Marks</span>
                  </div>
                  <div className="p-2.5 bg-blue-50/50 rounded-lg border border-blue-100 flex items-center justify-between">
                    <span className="font-semibold text-slate-800">1 Book Authored or 1 Book Chapter</span>
                    <span className="font-bold text-blue-900 bg-white px-2 py-0.5 rounded border border-blue-200 text-xs">5 Marks</span>
                  </div>
                  <div className="p-2.5 bg-blue-50/50 rounded-lg border border-blue-100 flex items-center justify-between">
                    <span className="font-semibold text-slate-800">1 MOOC developed</span>
                    <span className="font-bold text-blue-900 bg-white px-2 py-0.5 rounded border border-blue-200 text-xs">5 Marks</span>
                  </div>
                </div>
              </div>
            )}

            {/* 4. Asso P / Sr Lec Requirement */}
            {(cadre === 'AssoP' || cadre === 'Sr Lec') && (
              <div className="bg-white rounded-lg p-3 border border-blue-200 space-y-2">
                <div className="flex items-center justify-between flex-wrap gap-1">
                  <div className="font-bold text-blue-950 text-xs">
                    Asso P / Sr Lec Norms:
                  </div>
                  <span className="text-[11px] font-extrabold text-blue-900 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                    Total: 40 Marks
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  <div className="p-2.5 bg-blue-50/50 rounded-lg border border-blue-100 flex items-center justify-between">
                    <span className="font-semibold text-slate-800">2 Paper to be Published in assessment year</span>
                    <span className="font-bold text-blue-900 bg-white px-2 py-0.5 rounded border border-blue-200 text-xs">30 Marks</span>
                  </div>
                  <div className="p-2.5 bg-blue-50/50 rounded-lg border border-blue-100 flex items-center justify-between">
                    <span className="font-semibold text-slate-800">1 Book Authored / 1 Book Chapter / 1 MOOC</span>
                    <span className="font-bold text-blue-900 bg-white px-2 py-0.5 rounded border border-blue-200 text-xs">10 Marks</span>
                  </div>
                </div>
              </div>
            )}

            {/* 5. AP / Lec Requirement */}
            {(cadre === 'AP' || cadre === 'Lec') && (
              <div className="bg-white rounded-lg p-3 border border-blue-200 space-y-2">
                <div className="flex items-center justify-between flex-wrap gap-1">
                  <div className="font-bold text-blue-950 text-xs">
                    AP / Lec Norms:
                  </div>
                  <span className="text-[11px] font-extrabold text-blue-900 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                    Total: 30 Marks
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  <div className="p-2.5 bg-blue-50/50 rounded-lg border border-blue-100 flex items-center justify-between">
                    <span className="font-semibold text-slate-800">1 Paper to be Published in assessment year</span>
                    <span className="font-bold text-blue-900 bg-white px-2 py-0.5 rounded border border-blue-200 text-xs">20 Marks</span>
                  </div>
                  <div className="p-2.5 bg-blue-50/50 rounded-lg border border-blue-100 flex items-center justify-between">
                    <span className="font-semibold text-slate-800">1 Book Authored / 1 Book Chapter</span>
                    <span className="font-bold text-blue-900 bg-white px-2 py-0.5 rounded border border-blue-200 text-xs">10 Marks</span>
                  </div>
                </div>
              </div>
            )}

            {/* Notes Section for Table B1 */}
            <div className="mt-2 pt-2 border-t border-blue-200/80 text-xs text-slate-700 space-y-1 bg-white/80 rounded-lg p-2.5 border border-blue-100">
              <span className="font-bold text-blue-950 block text-[11px] uppercase tracking-wide">
                Notes:
              </span>
              <p className="leading-relaxed text-[11px] text-slate-700">
                <strong className="text-blue-900">(a)</strong> The publication of the paper would be considered only when the paper content has the Institute name in the author’s affiliation.
              </p>
              <p className="leading-relaxed text-[11px] text-slate-700">
                <strong className="text-blue-900">(b)</strong> In case of Prof/ Assoc Prof, if the paper is not indexed in the author profile then 5 / 2.5 marks per paper will be deducted for Prof / Asso Prof respectively.
              </p>
            </div>
          </div>

          <div className="bg-white border border-blue-200 rounded-xl overflow-x-auto shadow-xs">
            <div className="text-center font-bold text-blue-900 text-xs py-2 bg-blue-50/30 border-b border-blue-200">
              TABLE B1
            </div>
            <table className="w-full text-xs text-left border-collapse min-w-[850px]">
              <thead>
                <tr className="border-b border-blue-200 bg-blue-50/50 text-blue-900 font-bold text-center">
                  <th className="p-2 border-r border-blue-200 w-16">Sr No</th>
                  <th className="p-2 border-r border-blue-200">Author(s)</th>
                  <th className="p-2 border-r border-blue-200">Title</th>
                  <th className="p-2 border-r border-blue-200">Name of Journal/Conference</th>
                  <th className="p-2 border-r border-blue-200">Details of publications such as volume, pages, DOI</th>
                  <th className="p-2 border-r border-blue-200 w-32">Indexing (SCOPUS/WOS/ UGC CARE)</th>
                  <th className="p-2 border-r border-blue-200 w-24">Impact factor (if any)</th>
                  <th className="p-2 w-10"></th>
                </tr>
              </thead>
              <tbody>
                {tableB1.map((r, idx) => (
                  <tr key={r.id} className="border-b border-blue-100 hover:bg-blue-50/20">
                    <td className="p-2 text-center border-r border-blue-200 font-bold text-blue-900">{idx + 1}</td>
                    <td className="p-1.5 border-r border-blue-200">
                      <input
                        type="text"
                        value={r.author}
                        onChange={(e) => setTableB1((prev) => prev.map((item) => (item.id === r.id ? { ...item, author: e.target.value } : item)))}
                        className="w-full px-2 py-1 bg-white border border-blue-200 rounded text-xs"
                      />
                    </td>
                    <td className="p-1.5 border-r border-blue-200">
                      <input
                        type="text"
                        value={r.title}
                        onChange={(e) => setTableB1((prev) => prev.map((item) => (item.id === r.id ? { ...item, title: e.target.value } : item)))}
                        className="w-full px-2 py-1 bg-white border border-blue-200 rounded text-xs"
                      />
                    </td>
                    <td className="p-1.5 border-r border-blue-200">
                      <input
                        type="text"
                        value={r.journal}
                        onChange={(e) => setTableB1((prev) => prev.map((item) => (item.id === r.id ? { ...item, journal: e.target.value } : item)))}
                        className="w-full px-2 py-1 bg-white border border-blue-200 rounded text-xs"
                      />
                    </td>
                    <td className="p-1.5 border-r border-blue-200">
                      <input
                        type="text"
                        value={r.details}
                        onChange={(e) => setTableB1((prev) => prev.map((item) => (item.id === r.id ? { ...item, details: e.target.value } : item)))}
                        className="w-full px-2 py-1 bg-white border border-blue-200 rounded text-xs"
                      />
                    </td>
                    <td className="p-1.5 border-r border-blue-200 text-center">
                      <input
                        type="text"
                        value={r.indexing}
                        placeholder="e.g. SCOPUS, WoS"
                        onChange={(e) => setTableB1((prev) => prev.map((item) => (item.id === r.id ? { ...item, indexing: e.target.value } : item)))}
                        className="w-full px-2 py-1 bg-white border border-blue-200 rounded text-center text-xs"
                      />
                    </td>
                    <td className="p-1.5 border-r border-blue-200 text-center">
                      <input
                        type="text"
                        value={r.impact}
                        placeholder="0.0"
                        onChange={(e) => setTableB1((prev) => prev.map((item) => (item.id === r.id ? { ...item, impact: e.target.value } : item)))}
                        className="w-full px-2 py-1 bg-white border border-blue-200 rounded text-center text-xs font-semibold text-blue-900"
                      />
                    </td>
                    <td className="p-2 text-center">
                      <button
                        type="button"
                        onClick={() => setTableB1((prev) => prev.filter((item) => item.id !== r.id))}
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
              setTableB1((prev) => [
                ...prev,
                { id: Date.now().toString(), author: '', title: '', journal: '', details: '', indexing: '', impact: '' },
              ]);
            }}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 shadow-sm transition cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add Row</span>
          </button>
        </div>
      )}

      {/* ---------------------------------------------------- */}
      {/* TABLE B2: Patents */}
      {/* ---------------------------------------------------- */}
      {tableId === 'sec-4-b2' && (
        <div className="space-y-4">
          <div className="bg-white border border-blue-200 rounded-xl p-4 shadow-xs">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <h4 className="text-xs sm:text-sm font-bold text-blue-900">
                Table B2 – Patents (Max marks for P: 20, AssoP/Sr Lec: 15, AP/Lec: 10)
              </h4>
              <span className="px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-900 bg-amber-100 border border-amber-300 rounded-full">
                Mandatory Sub-criteria
              </span>
            </div>
          </div>

          {/* Notes Below Header in Table B2 */}
          <div className="bg-blue-50/60 border border-blue-200 rounded-xl p-3.5 space-y-2 text-xs text-slate-700 shadow-2xs">
            <span className="font-bold text-blue-950 block text-[11px] uppercase tracking-wide">
              Notes:
            </span>
            <div className="bg-white rounded-lg p-3 border border-blue-100 space-y-2 text-xs">
              <p className="leading-relaxed text-[11.5px] text-slate-700">
                <strong className="text-blue-900">(a)</strong> Indian Patent would <strong>ONLY</strong> be considered.
              </p>
              <div className="pt-1.5 border-t border-slate-100">
                <p className="leading-relaxed text-[11.5px] text-slate-700 font-semibold mb-1.5">
                  <strong className="text-blue-900">(b)</strong> Indian patent: Marks per patent:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <div className="p-2.5 bg-blue-50/50 rounded-lg border border-blue-100 flex items-center justify-between">
                    <span className="font-medium text-slate-800">Filed:</span>
                    <span className="font-bold text-blue-900 bg-white px-2.5 py-0.5 rounded border border-blue-200 text-xs">5 Marks</span>
                  </div>
                  <div className="p-2.5 bg-blue-50/50 rounded-lg border border-blue-100 flex items-center justify-between">
                    <span className="font-medium text-slate-800">Published:</span>
                    <span className="font-bold text-blue-900 bg-white px-2.5 py-0.5 rounded border border-blue-200 text-xs">10 Marks</span>
                  </div>
                  <div className="p-2.5 bg-blue-50/50 rounded-lg border border-blue-100 flex items-center justify-between">
                    <span className="font-medium text-slate-800">Granted:</span>
                    <span className="font-bold text-blue-900 bg-white px-2.5 py-0.5 rounded border border-blue-200 text-xs">20 Marks</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white border border-blue-200 rounded-xl overflow-x-auto shadow-xs">
            <div className="text-center font-bold text-blue-900 text-xs py-2 bg-blue-50/30 border-b border-blue-200">
              TABLE B2
            </div>
            <table className="w-full text-xs text-left border-collapse min-w-[750px]">
              <thead>
                <tr className="border-b border-blue-200 bg-blue-50/50 text-blue-900 font-bold text-center">
                  <th className="p-2.5 border-r border-blue-200 w-16">Sr No</th>
                  <th className="p-2.5 border-r border-blue-200 w-1/4">Authors</th>
                  <th className="p-2.5 border-r border-blue-200">Title</th>
                  <th className="p-2.5 border-r border-blue-200 w-1/4">Details of Patent</th>
                  <th className="p-2.5 border-r border-blue-200 w-44">Status (Filed/Published/Granted)</th>
                  <th className="p-2.5 w-10"></th>
                </tr>
              </thead>
              <tbody>
                {tableB2.map((r, idx) => (
                  <tr key={r.id} className="border-b border-blue-100 hover:bg-blue-50/20">
                    <td className="p-2 text-center border-r border-blue-200 font-bold text-blue-900">{idx + 1}</td>
                    <td className="p-1.5 border-r border-blue-200">
                      <input
                        type="text"
                        value={r.authors}
                        onChange={(e) => setTableB2((prev) => prev.map((item) => (item.id === r.id ? { ...item, authors: e.target.value } : item)))}
                        className="w-full px-2 py-1 bg-white border border-blue-200 rounded text-xs"
                      />
                    </td>
                    <td className="p-1.5 border-r border-blue-200">
                      <input
                        type="text"
                        value={r.title}
                        onChange={(e) => setTableB2((prev) => prev.map((item) => (item.id === r.id ? { ...item, title: e.target.value } : item)))}
                        className="w-full px-2 py-1 bg-white border border-blue-200 rounded text-xs"
                      />
                    </td>
                    <td className="p-1.5 border-r border-blue-200">
                      <input
                        type="text"
                        value={r.details}
                        onChange={(e) => setTableB2((prev) => prev.map((item) => (item.id === r.id ? { ...item, details: e.target.value } : item)))}
                        className="w-full px-2 py-1 bg-white border border-blue-200 rounded text-xs"
                      />
                    </td>
                    <td className="p-1.5 border-r border-blue-200 text-center">
                      <select
                        value={r.status}
                        onChange={(e) => setTableB2((prev) => prev.map((item) => (item.id === r.id ? { ...item, status: e.target.value } : item)))}
                        className="w-full px-2 py-1 bg-white border border-blue-200 rounded text-xs"
                      >
                        <option value="Filed">Filed</option>
                        <option value="Published">Published</option>
                        <option value="Granted">Granted</option>
                      </select>
                    </td>
                    <td className="p-2 text-center">
                      <button
                        type="button"
                        onClick={() => setTableB2((prev) => prev.filter((item) => item.id !== r.id))}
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
              setTableB2((prev) => [
                ...prev,
                { id: Date.now().toString(), authors: '', title: '', details: '', status: 'Filed' },
              ]);
            }}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 shadow-sm transition cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add Row</span>
          </button>
        </div>
      )}

      {/* ---------------------------------------------------- */}
      {/* TABLE B3: MoUs */}
      {/* ---------------------------------------------------- */}
      {tableId === 'sec-4-b3' && (
        <div className="space-y-4">
          <div className="bg-white border border-blue-200 rounded-xl p-4 shadow-xs">
            <h4 className="text-xs sm:text-sm font-bold text-blue-900">
              Table B3 – MoUs with Industries/ Institutes/Organization/NGOs (Max marks for P: 20, AssoP/ Sr Lec: 15, AP/ Lec: 10)
            </h4>
          </div>

          {/* Notes Below Header in Table B3 */}
          <div className="bg-blue-50/60 border border-blue-200 rounded-xl p-3.5 space-y-2 text-xs text-slate-700 shadow-2xs">
            <span className="font-bold text-blue-950 block text-[11px] uppercase tracking-wide">
              Notes:
            </span>
            <div className="bg-white rounded-lg p-3 border border-blue-100 space-y-2 text-xs">
              <p className="leading-relaxed text-[11.5px] text-slate-700 font-medium">
                Marks per MoU signed are to be calculated as follows: -
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                <div className="p-2.5 bg-blue-50/50 rounded-lg border border-blue-100 flex items-center justify-between">
                  <span className="font-semibold text-slate-800">• Lead Role:</span>
                  <span className="font-bold text-blue-900 bg-white px-2.5 py-0.5 rounded border border-blue-200 text-xs">
                    10 Marks for active MoU period
                  </span>
                </div>
                <div className="p-2.5 bg-blue-50/50 rounded-lg border border-blue-100 flex items-center justify-between">
                  <span className="font-semibold text-slate-800">• Support Role:</span>
                  <span className="font-bold text-blue-900 bg-white px-2.5 py-0.5 rounded border border-blue-200 text-xs">
                    5 Marks for active MoU period
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white border border-blue-200 rounded-xl overflow-x-auto shadow-xs">
            <div className="text-center font-bold text-blue-900 text-xs py-2 bg-blue-50/30 border-b border-blue-200">
              TABLE B3
            </div>
            <table className="w-full text-xs text-left border-collapse min-w-[750px]">
              <thead>
                <tr className="border-b border-blue-200 bg-blue-50/50 text-blue-900 font-bold text-center">
                  <th className="p-2.5 border-r border-blue-200 w-16">Sr No</th>
                  <th className="p-2.5 border-r border-blue-200">Name of the industry/Inst/ Orgn</th>
                  <th className="p-2.5 border-r border-blue-200">Purpose of signing MoU</th>
                  <th className="p-2.5 border-r border-blue-200 w-48">Numbers of in-house</th>
                  <th className="p-2.5 border-r border-blue-200 w-44">Lead / Support Role</th>
                  <th className="p-2.5 w-10"></th>
                </tr>
              </thead>
              <tbody>
                {tableB3.map((r, idx) => (
                  <tr key={r.id} className="border-b border-blue-100 hover:bg-blue-50/20">
                    <td className="p-2 text-center border-r border-blue-200 font-bold text-blue-900">{idx + 1}</td>
                    <td className="p-1.5 border-r border-blue-200">
                      <input
                        type="text"
                        value={r.org}
                        onChange={(e) => setTableB3((prev) => prev.map((item) => (item.id === r.id ? { ...item, org: e.target.value } : item)))}
                        className="w-full px-2 py-1 bg-white border border-blue-200 rounded text-xs"
                      />
                    </td>
                    <td className="p-1.5 border-r border-blue-200">
                      <input
                        type="text"
                        value={r.purpose}
                        onChange={(e) => setTableB3((prev) => prev.map((item) => (item.id === r.id ? { ...item, purpose: e.target.value } : item)))}
                        className="w-full px-2 py-1 bg-white border border-blue-200 rounded text-xs"
                      />
                    </td>
                    <td className="p-1.5 border-r border-blue-200 text-center">
                      <input
                        type="number"
                        min="0"
                        step="1"
                        value={r.inhouse}
                        onChange={(e) => {
                          const val = e.target.value === '' ? '' : Math.max(0, parseInt(e.target.value, 10) || 0).toString();
                          setTableB3((prev) => prev.map((item) => (item.id === r.id ? { ...item, inhouse: val } : item)));
                        }}
                        className="w-full px-2 py-1 bg-white border border-blue-200 rounded text-center text-xs font-semibold text-blue-900"
                      />
                    </td>
                    <td className="p-1.5 border-r border-blue-200">
                      <select
                        value={r.role || 'Lead Role'}
                        onChange={(e) => setTableB3((prev) => prev.map((item) => (item.id === r.id ? { ...item, role: e.target.value } : item)))}
                        className="w-full px-2 py-1 bg-white border border-blue-200 rounded text-xs font-medium text-slate-700"
                      >
                        <option value="Lead Role">Lead Role (10 Marks)</option>
                        <option value="Support Role">Support Role (5 Marks)</option>
                      </select>
                    </td>
                    <td className="p-2 text-center">
                      <button
                        type="button"
                        onClick={() => setTableB3((prev) => prev.filter((item) => item.id !== r.id))}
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
              setTableB3((prev) => [
                ...prev,
                { id: Date.now().toString(), org: '', purpose: '', inhouse: '1', role: 'Lead Role' },
              ]);
            }}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 shadow-sm transition cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add Row</span>
          </button>
        </div>
      )}

      {/* ---------------------------------------------------- */}
      {/* TABLE B4: Facilities Created */}
      {/* ---------------------------------------------------- */}
      {tableId === 'sec-4-b4' && (
        <div className="space-y-4">
          <div className="bg-white border border-blue-200 rounded-xl p-4 shadow-xs">
            <h4 className="text-xs sm:text-sm font-bold text-blue-900">
              Table B4 – Details of Facilities Created from Research Funding / Industrial / Institute Funds (Max marks for P: 20, AssoP/ Sr Lec: 15, AP/ Lec: 10)
            </h4>
          </div>

          {/* Notes Below Header in Table B4 */}
          <div className="bg-blue-50/60 border border-blue-200 rounded-xl p-3.5 space-y-2.5 text-xs text-slate-700 shadow-2xs">
            <span className="font-bold text-blue-950 block text-[11px] uppercase tracking-wide">
              Notes & Guidelines:
            </span>
            <div className="bg-white rounded-lg p-3 border border-blue-100 space-y-2.5 text-xs">
              <p className="leading-relaxed text-[11.5px] text-slate-700 font-medium">
                Please attach proof of laboratory/ infrastructure created/extended through the funds received from external agencies. Marks are to be awarded as follows: -
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 pt-1">
                {/* (a) Research / Industrial Funding */}
                <div className="p-3 bg-blue-50/50 rounded-lg border border-blue-100 space-y-1.5">
                  <span className="font-bold text-blue-950 block text-xs">
                    (a) Research / Industrial Funding:
                  </span>
                  <div className="space-y-1 text-xs">
                    <div className="flex items-center justify-between p-1.5 bg-white rounded border border-blue-100">
                      <span className="font-medium text-slate-700">• Total revamp</span>
                      <span className="font-bold text-blue-900 bg-blue-50 px-2 py-0.5 rounded text-xs">20 Marks</span>
                    </div>
                    <div className="flex items-center justify-between p-1.5 bg-white rounded border border-blue-100">
                      <span className="font-medium text-slate-700">• Major revamp</span>
                      <span className="font-bold text-blue-900 bg-blue-50 px-2 py-0.5 rounded text-xs">10 Marks</span>
                    </div>
                    <div className="flex items-center justify-between p-1.5 bg-white rounded border border-blue-100">
                      <span className="font-medium text-slate-700">• Minor revamp</span>
                      <span className="font-bold text-blue-900 bg-blue-50 px-2 py-0.5 rounded text-xs">5 Marks</span>
                    </div>
                  </div>
                </div>

                {/* (b) Institute Funds */}
                <div className="p-3 bg-blue-50/50 rounded-lg border border-blue-100 flex flex-col justify-between space-y-2">
                  <div>
                    <span className="font-bold text-blue-950 block text-xs">
                      (b) Institute Funds:
                    </span>
                    <p className="text-[11px] text-slate-600 mt-1">
                      Marks are awarded irrespective of the scale of revamp.
                    </p>
                  </div>
                  <div className="flex items-center justify-between p-2 bg-white rounded border border-blue-100 mt-auto">
                    <span className="font-semibold text-slate-800">• Institute Funds (Fixed):</span>
                    <span className="font-bold text-blue-900 bg-blue-50 px-2.5 py-0.5 rounded border border-blue-200 text-xs">5 Marks</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white border border-blue-200 rounded-xl overflow-x-auto shadow-xs">
            <div className="text-center font-bold text-blue-900 text-xs py-2 bg-blue-50/30 border-b border-blue-200">
              TABLE B4
            </div>
            <table className="w-full text-xs text-left border-collapse min-w-[750px]">
              <thead>
                <tr className="border-b border-blue-200 bg-blue-50/50 text-blue-900 font-bold text-center">
                  <th className="p-2.5 border-r border-blue-200 w-16">Sr. No.</th>
                  <th className="p-2.5 border-r border-blue-200">Name of Laboratory</th>
                  <th className="p-2.5 border-r border-blue-200">Funding Agency</th>
                  <th className="p-2.5 border-r border-blue-200">Equipment details</th>
                  <th className="p-2.5 border-r border-blue-200 w-36">Amount of funds Utilized (Rs)</th>
                  <th className="p-2.5 border-r border-blue-200 w-44">Nature of Revamp Total/major/ Minor</th>
                  <th className="p-2.5 w-10"></th>
                </tr>
              </thead>
              <tbody>
                {tableB4.map((r, idx) => (
                  <tr key={r.id} className="border-b border-blue-100 hover:bg-blue-50/20">
                    <td className="p-2 text-center border-r border-blue-200 font-bold text-blue-900">{idx + 1}</td>
                    <td className="p-1.5 border-r border-blue-200">
                      <input
                        type="text"
                        value={r.lab}
                        onChange={(e) => setTableB4((prev) => prev.map((item) => (item.id === r.id ? { ...item, lab: e.target.value } : item)))}
                        className="w-full px-2 py-1 bg-white border border-blue-200 rounded text-xs"
                      />
                    </td>
                    <td className="p-1.5 border-r border-blue-200">
                      <input
                        type="text"
                        value={r.agency}
                        onChange={(e) => setTableB4((prev) => prev.map((item) => (item.id === r.id ? { ...item, agency: e.target.value } : item)))}
                        className="w-full px-2 py-1 bg-white border border-blue-200 rounded text-xs"
                      />
                    </td>
                    <td className="p-1.5 border-r border-blue-200">
                      <input
                        type="text"
                        value={r.equipment}
                        onChange={(e) => setTableB4((prev) => prev.map((item) => (item.id === r.id ? { ...item, equipment: e.target.value } : item)))}
                        className="w-full px-2 py-1 bg-white border border-blue-200 rounded text-xs"
                      />
                    </td>
                    <td className="p-1.5 border-r border-blue-200 text-center">
                      <input
                        type="text"
                        value={r.amount}
                        onChange={(e) => setTableB4((prev) => prev.map((item) => (item.id === r.id ? { ...item, amount: e.target.value } : item)))}
                        className="w-full px-2 py-1 bg-white border border-blue-200 rounded text-center text-xs font-semibold text-blue-900"
                      />
                    </td>
                    <td className="p-1.5 border-r border-blue-200">
                      <select
                        value={r.revamp || 'Minor revamp'}
                        onChange={(e) => setTableB4((prev) => prev.map((item) => (item.id === r.id ? { ...item, revamp: e.target.value } : item)))}
                        className="w-full px-2 py-1 bg-white border border-blue-200 rounded text-xs font-medium text-slate-700"
                      >
                        <option value="Total revamp">Total revamp (20 Marks)</option>
                        <option value="Major revamp">Major revamp (10 Marks)</option>
                        <option value="Minor revamp">Minor revamp (5 Marks)</option>
                        <option value="Institute Funds">Institute Funds (5 Marks)</option>
                      </select>
                    </td>
                    <td className="p-2 text-center">
                      <button
                        type="button"
                        onClick={() => setTableB4((prev) => prev.filter((item) => item.id !== r.id))}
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
              setTableB4((prev) => [
                ...prev,
                { id: Date.now().toString(), lab: '', agency: '', equipment: '', amount: '0', revamp: 'Minor revamp' },
              ]);
            }}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 shadow-sm transition cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add Row</span>
          </button>
        </div>
      )}

      {/* ---------------------------------------------------- */}
      {/* TABLE B5: Consultancy */}
      {/* ---------------------------------------------------- */}
      {tableId === 'sec-4-b5' && (
        <div className="space-y-4">
          <div className="bg-white border border-blue-200 rounded-xl p-4 shadow-xs">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <h4 className="text-xs sm:text-sm font-bold text-blue-900">
                Table B5 – Details of Consultancy (Max marks for P: 30, AssoP/ Sr Lec: 20, AP/ Lec: 10)
              </h4>
              <span className="px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-900 bg-amber-100 border border-amber-300 rounded-full">
                Mandatory Sub-criteria
              </span>
            </div>
            <p className="text-xs text-blue-700 font-semibold mt-0.5">
              As per Campus Office Orders Dr DYPP/ PR/226/24 dated 19 Sep 2024
            </p>
          </div>

          {/* Notes Below Header in Table B5 */}
          <div className="bg-blue-50/60 border border-blue-200 rounded-xl p-3.5 space-y-2 text-xs text-slate-700 shadow-2xs">
            <span className="font-bold text-blue-950 block text-[11px] uppercase tracking-wide">
              Notes:
            </span>
            <div className="bg-white rounded-lg p-3 border border-blue-100 space-y-2 text-xs">
              <p className="leading-relaxed text-[11.5px] text-slate-700 font-medium">
                Marks are to be calculated as follows: -
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1">
                <div className="p-2.5 bg-blue-50/50 rounded-lg border border-blue-100 flex items-center justify-between">
                  <span className="font-semibold text-slate-800">• Above 1.0 Lakh:</span>
                  <span className="font-bold text-blue-900 bg-white px-2.5 py-0.5 rounded border border-blue-200 text-xs">
                    20 marks
                  </span>
                </div>
                <div className="p-2.5 bg-blue-50/50 rounded-lg border border-blue-100 flex items-center justify-between">
                  <span className="font-semibold text-slate-800">• 0.5 to 1.0 lakh:</span>
                  <span className="font-bold text-blue-900 bg-white px-2.5 py-0.5 rounded border border-blue-200 text-xs">
                    15 marks
                  </span>
                </div>
                <div className="p-2.5 bg-blue-50/50 rounded-lg border border-blue-100 flex items-center justify-between">
                  <span className="font-semibold text-slate-800">• Less than 0.5 lakh:</span>
                  <span className="font-bold text-blue-900 bg-white px-2.5 py-0.5 rounded border border-blue-200 text-xs">
                    10 marks
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white border border-blue-200 rounded-xl overflow-x-auto shadow-xs">
            <div className="text-center font-bold text-blue-900 text-xs py-2 bg-blue-50/30 border-b border-blue-200">
              TABLE B5
            </div>
            <table className="w-full text-xs text-left border-collapse min-w-[750px]">
              <thead>
                <tr className="border-b border-blue-200 bg-blue-50/50 text-blue-900 font-bold text-center">
                  <th className="p-2.5 border-r border-blue-200 w-16">Sr. No.</th>
                  <th className="p-2.5 border-r border-blue-200">Name of the Industry</th>
                  <th className="p-2.5 border-r border-blue-200">Type of Consultancy</th>
                  <th className="p-2.5 border-r border-blue-200 w-52">Numbers of Inhouse Collaborator(s)</th>
                  <th className="p-2.5 border-r border-blue-200 w-44">Consultancy amt (Rs in Lakh)</th>
                  <th className="p-2.5 w-10"></th>
                </tr>
              </thead>
              <tbody>
                {tableB5.map((r, idx) => (
                  <tr key={r.id} className="border-b border-blue-100 hover:bg-blue-50/20">
                    <td className="p-2 text-center border-r border-blue-200 font-bold text-blue-900">{idx + 1}</td>
                    <td className="p-1.5 border-r border-blue-200">
                      <input
                        type="text"
                        value={r.industry}
                        onChange={(e) => setTableB5((prev) => prev.map((item) => (item.id === r.id ? { ...item, industry: e.target.value } : item)))}
                        className="w-full px-2 py-1 bg-white border border-blue-200 rounded text-xs"
                      />
                    </td>
                    <td className="p-1.5 border-r border-blue-200">
                      <input
                        type="text"
                        value={r.type}
                        onChange={(e) => setTableB5((prev) => prev.map((item) => (item.id === r.id ? { ...item, type: e.target.value } : item)))}
                        className="w-full px-2 py-1 bg-white border border-blue-200 rounded text-xs"
                      />
                    </td>
                    <td className="p-1.5 border-r border-blue-200 text-center">
                      <input
                        type="number"
                        min="0"
                        step="1"
                        value={r.collaborators}
                        onChange={(e) => {
                          const val = e.target.value === '' ? '' : Math.max(0, parseInt(e.target.value, 10) || 0).toString();
                          setTableB5((prev) => prev.map((item) => (item.id === r.id ? { ...item, collaborators: val } : item)));
                        }}
                        className="w-full px-2 py-1 bg-white border border-blue-200 rounded text-center text-xs font-semibold text-blue-900"
                      />
                    </td>
                    <td className="p-1.5 border-r border-blue-200 text-center">
                      <input
                        type="text"
                        value={r.amount}
                        onChange={(e) => setTableB5((prev) => prev.map((item) => (item.id === r.id ? { ...item, amount: e.target.value } : item)))}
                        className="w-full px-2 py-1 bg-white border border-blue-200 rounded text-center text-xs font-semibold text-blue-900"
                      />
                    </td>
                    <td className="p-2 text-center">
                      <button
                        type="button"
                        onClick={() => setTableB5((prev) => prev.filter((item) => item.id !== r.id))}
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
              setTableB5((prev) => [
                ...prev,
                { id: Date.now().toString(), industry: '', type: '', collaborators: '1', amount: '0.00' },
              ]);
            }}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 shadow-sm transition cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add Row</span>
          </button>
        </div>
      )}

      {/* ---------------------------------------------------- */}
      {/* TABLE B6: Research Projects */}
      {/* ---------------------------------------------------- */}
      {tableId === 'sec-4-b6' && (
        <div className="space-y-4">
          <div className="bg-white border border-blue-200 rounded-xl p-4 shadow-xs">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <h4 className="text-xs sm:text-sm font-bold text-blue-900">
                Table B6 – Details of Research Projects (Max marks for P: 20, AssoP/ Sr Lec: 15, AP/ Lec: 10)
              </h4>
              <span className="px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-900 bg-amber-100 border border-amber-300 rounded-full">
                Mandatory Sub-criteria
              </span>
            </div>
          </div>

          {/* Notes Below Header in Table B6 */}
          <div className="bg-blue-50/60 border border-blue-200 rounded-xl p-3.5 space-y-2 text-xs text-slate-700 shadow-2xs">
            <span className="font-bold text-blue-950 block text-[11px] uppercase tracking-wide">
              Notes:
            </span>
            <div className="bg-white rounded-lg p-3 border border-blue-100 space-y-2.5 text-xs">
              <div className="p-2.5 bg-blue-50/40 rounded-lg border border-blue-100">
                <span className="font-bold text-blue-950 block text-xs mb-1">
                  (a) Eligible Funding Agencies:
                </span>
                <p className="text-[11.5px] text-slate-700 font-medium">
                  Funding Received from External Agencies viz. <strong>DST / UGC / AICTE / TIFR / BARC / SPPU / Industry</strong>
                </p>
              </div>

              <div>
                <span className="font-bold text-blue-950 block text-xs mb-1.5">
                  (b) Marks are to be awarded as follows: -
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <div className="p-2.5 bg-blue-50/50 rounded-lg border border-blue-100 flex items-center justify-between">
                    <span className="font-semibold text-slate-800">• Granted &gt; 1 Lakh:</span>
                    <span className="font-bold text-blue-900 bg-white px-2.5 py-0.5 rounded border border-blue-200 text-xs">
                      20 Mks
                    </span>
                  </div>
                  <div className="p-2.5 bg-blue-50/50 rounded-lg border border-blue-100 flex items-center justify-between">
                    <span className="font-semibold text-slate-800">• 50,000 - 1 Lakh:</span>
                    <span className="font-bold text-blue-900 bg-white px-2.5 py-0.5 rounded border border-blue-200 text-xs">
                      15 Mks
                    </span>
                  </div>
                  <div className="p-2.5 bg-blue-50/50 rounded-lg border border-blue-100 flex items-center justify-between">
                    <span className="font-semibold text-slate-800">• &lt; 50,000:</span>
                    <span className="font-bold text-blue-900 bg-white px-2.5 py-0.5 rounded border border-blue-200 text-xs">
                      10 Mks
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white border border-blue-200 rounded-xl overflow-x-auto shadow-xs">
            <div className="text-center font-bold text-blue-900 text-xs py-2 bg-blue-50/30 border-b border-blue-200">
              TABLE B6
            </div>
            <table className="w-full text-xs text-left border-collapse min-w-[950px]">
              <thead>
                <tr className="border-b border-blue-200 bg-blue-50/50 text-blue-900 font-bold text-center">
                  <th className="p-2 border-r border-blue-200 w-14">Sl No</th>
                  <th className="p-2 border-r border-blue-200">Title of the Project</th>
                  <th className="p-2 border-r border-blue-200">Purpose of utilization of grants</th>
                  <th className="p-2 border-r border-blue-200">Funding Agency</th>
                  <th className="p-2 border-r border-blue-200 w-36">Date of submission</th>
                  <th className="p-2 border-r border-blue-200 w-24">Granted (Yes/No)</th>
                  <th className="p-2 border-r border-blue-200 w-28">Grant Received (in Lakh)</th>
                  <th className="p-2 border-r border-blue-200 w-36">Date of receipt of grant</th>
                  <th className="p-2 border-r border-blue-200 w-28">Numbers of Co-Investigators</th>
                  <th className="p-2 border-r border-blue-200 w-24">Percentage of Utilization of grant</th>
                  <th className="p-2 w-10"></th>
                </tr>
              </thead>
              <tbody>
                {tableB6.map((r, idx) => (
                  <tr key={r.id} className="border-b border-blue-100 hover:bg-blue-50/20">
                    <td className="p-2 text-center border-r border-blue-200 font-bold text-blue-900">{idx + 1}</td>
                    <td className="p-1 border-r border-blue-200"><input type="text" value={r.title} onChange={(e) => setTableB6((prev) => prev.map((item) => (item.id === r.id ? { ...item, title: e.target.value } : item)))} className="w-full px-2 py-1 bg-white border border-blue-200 rounded text-xs" /></td>
                    <td className="p-1 border-r border-blue-200"><input type="text" value={r.purpose} onChange={(e) => setTableB6((prev) => prev.map((item) => (item.id === r.id ? { ...item, purpose: e.target.value } : item)))} className="w-full px-2 py-1 bg-white border border-blue-200 rounded text-xs" /></td>
                    <td className="p-1 border-r border-blue-200"><input type="text" value={r.agency} onChange={(e) => setTableB6((prev) => prev.map((item) => (item.id === r.id ? { ...item, agency: e.target.value } : item)))} className="w-full px-2 py-1 bg-white border border-blue-200 rounded text-xs" /></td>
                    <td className="p-1 border-r border-blue-200 text-center">
                      <input
                        type="date"
                        value={r.dateSub}
                        onChange={(e) => setTableB6((prev) => prev.map((item) => (item.id === r.id ? { ...item, dateSub: e.target.value } : item)))}
                        className="w-full px-1.5 py-1 bg-white border border-blue-200 rounded text-center text-xs font-medium text-slate-700"
                      />
                    </td>
                    <td className="p-1 border-r border-blue-200 text-center"><select value={r.granted} onChange={(e) => setTableB6((prev) => prev.map((item) => (item.id === r.id ? { ...item, granted: e.target.value } : item)))} className="w-full px-1 py-1 bg-white border border-blue-200 rounded text-xs"><option value="Yes">Yes</option><option value="No">No</option></select></td>
                    <td className="p-1 border-r border-blue-200 text-center"><input type="text" value={r.grantRec} onChange={(e) => setTableB6((prev) => prev.map((item) => (item.id === r.id ? { ...item, grantRec: e.target.value } : item)))} className="w-full px-1 py-1 bg-white border border-blue-200 rounded text-center text-xs font-semibold text-blue-900" /></td>
                    <td className="p-1 border-r border-blue-200 text-center">
                      <input
                        type="date"
                        value={r.dateRec}
                        onChange={(e) => setTableB6((prev) => prev.map((item) => (item.id === r.id ? { ...item, dateRec: e.target.value } : item)))}
                        className="w-full px-1.5 py-1 bg-white border border-blue-200 rounded text-center text-xs font-medium text-slate-700"
                      />
                    </td>
                    <td className="p-1 border-r border-blue-200 text-center">
                      <input
                        type="number"
                        min="0"
                        step="1"
                        value={r.coInv}
                        onChange={(e) => {
                          const val = e.target.value === '' ? '' : Math.max(0, parseInt(e.target.value, 10) || 0).toString();
                          setTableB6((prev) => prev.map((item) => (item.id === r.id ? { ...item, coInv: val } : item)));
                        }}
                        className="w-full px-1 py-1 bg-white border border-blue-200 rounded text-center text-xs font-semibold text-blue-900"
                      />
                    </td>
                    <td className="p-1 border-r border-blue-200 text-center"><input type="text" value={r.utilPct} onChange={(e) => setTableB6((prev) => prev.map((item) => (item.id === r.id ? { ...item, utilPct: e.target.value } : item)))} className="w-full px-1 py-1 bg-white border border-blue-200 rounded text-center text-xs" /></td>
                    <td className="p-2 text-center">
                      <button type="button" onClick={() => setTableB6((prev) => prev.filter((item) => item.id !== r.id))} className="text-rose-500 hover:text-rose-700 cursor-pointer p-1"><Trash2 className="w-4 h-4" /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <button
            type="button"
            onClick={() => {
              setTableB6((prev) => [
                ...prev,
                { id: Date.now().toString(), title: '', purpose: '', agency: '', dateSub: '', granted: 'Yes', grantRec: '0.00', dateRec: '', coInv: '1', utilPct: '0%' },
              ]);
            }}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 shadow-sm transition cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add Row</span>
          </button>
        </div>
      )}

      {/* ---------------------------------------------------- */}
      {/* TABLE B7: Ongoing PhD Students */}
      {/* ---------------------------------------------------- */}
      {tableId === 'sec-4-b7' && (
        <div className="space-y-4">
          <div className="bg-white border border-blue-200 rounded-xl p-4 shadow-xs">
            <h4 className="text-xs sm:text-sm font-bold text-blue-900">
              Table B7 – List of Ongoing PhD Students (Max marks for P: 20, AssoP/ Sr Lec: 15, AP/ Lec: 10)
            </h4>
          </div>

          {/* Notes Below Header in Table B7 */}
          <div className="bg-blue-50/60 border border-blue-200 rounded-xl p-3.5 space-y-2 text-xs text-slate-700 shadow-2xs">
            <span className="font-bold text-blue-950 block text-[11px] uppercase tracking-wide">
              Notes:
            </span>
            <div className="bg-white rounded-lg p-3 border border-blue-100 space-y-2 text-xs">
              <p className="leading-relaxed text-[11.5px] text-slate-700 font-medium">
                Marks are to be awarded as follows: -
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1">
                <div className="p-2.5 bg-blue-50/50 rounded-lg border border-blue-100 flex items-center justify-between">
                  <span className="font-semibold text-slate-800">• Awarded in Assessment Yr:</span>
                  <span className="font-bold text-blue-900 bg-white px-2.5 py-0.5 rounded border border-blue-200 text-xs">
                    20 Mks
                  </span>
                </div>
                <div className="p-2.5 bg-blue-50/50 rounded-lg border border-blue-100 flex items-center justify-between">
                  <span className="font-semibold text-slate-800">• Submitted:</span>
                  <span className="font-bold text-blue-900 bg-white px-2.5 py-0.5 rounded border border-blue-200 text-xs">
                    15 Mks
                  </span>
                </div>
                <div className="p-2.5 bg-blue-50/50 rounded-lg border border-blue-100 flex items-center justify-between">
                  <span className="font-semibold text-slate-800">• Ongoing:</span>
                  <span className="font-bold text-blue-900 bg-white px-2.5 py-0.5 rounded border border-blue-200 text-xs">
                    10 Mks
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white border border-blue-200 rounded-xl overflow-x-auto shadow-xs">
            <div className="text-center font-bold text-blue-900 text-xs py-2 bg-blue-50/30 border-b border-blue-200">
              TABLE B7
            </div>
            <table className="w-full text-xs text-left border-collapse min-w-[750px]">
              <thead>
                <tr className="border-b border-blue-200 bg-blue-50/50 text-blue-900 font-bold text-center">
                  <th className="p-2.5 border-r border-blue-200 w-16">Sr No</th>
                  <th className="p-2.5 border-r border-blue-200">Title of the Thesis</th>
                  <th className="p-2.5 border-r border-blue-200">Name of the Candidate</th>
                  <th className="p-2.5 border-r border-blue-200 w-48">Nos. of additional supervisor</th>
                  <th className="p-2.5 border-r border-blue-200 w-36">Starting date</th>
                  <th className="p-2.5 border-r border-blue-200 w-44">No. of publications approved in journals</th>
                  <th className="p-2.5 border-r border-blue-200 w-48">Status (Ongoing / Submitted / Awarded)</th>
                  <th className="p-2.5 w-10"></th>
                </tr>
              </thead>
              <tbody>
                {tableB7.map((r, idx) => (
                  <tr key={r.id} className="border-b border-blue-100 hover:bg-blue-50/20">
                    <td className="p-2 text-center border-r border-blue-200 font-bold text-blue-900">{idx + 1}</td>
                    <td className="p-1.5 border-r border-blue-200"><input type="text" value={r.thesis} onChange={(e) => setTableB7((prev) => prev.map((item) => (item.id === r.id ? { ...item, thesis: e.target.value } : item)))} className="w-full px-2 py-1 bg-white border border-blue-200 rounded text-xs" /></td>
                    <td className="p-1.5 border-r border-blue-200"><input type="text" value={r.candidate} onChange={(e) => setTableB7((prev) => prev.map((item) => (item.id === r.id ? { ...item, candidate: e.target.value } : item)))} className="w-full px-2 py-1 bg-white border border-blue-200 rounded text-xs" /></td>
                    <td className="p-1.5 border-r border-blue-200 text-center">
                      <input
                        type="number"
                        min="0"
                        step="1"
                        value={r.addlSup}
                        onChange={(e) => {
                          const val = e.target.value === '' ? '' : Math.max(0, parseInt(e.target.value, 10) || 0).toString();
                          setTableB7((prev) => prev.map((item) => (item.id === r.id ? { ...item, addlSup: val } : item)));
                        }}
                        className="w-full px-1 py-1 bg-white border border-blue-200 rounded text-center text-xs font-semibold text-blue-900"
                      />
                    </td>
                    <td className="p-1.5 border-r border-blue-200 text-center">
                      <input
                        type="date"
                        value={r.startDate}
                        onChange={(e) => setTableB7((prev) => prev.map((item) => (item.id === r.id ? { ...item, startDate: e.target.value } : item)))}
                        className="w-full px-1.5 py-1 bg-white border border-blue-200 rounded text-center text-xs font-medium text-slate-700"
                      />
                    </td>
                    <td className="p-1.5 border-r border-blue-200 text-center">
                      <input
                        type="number"
                        min="0"
                        step="1"
                        value={r.pubs}
                        onChange={(e) => {
                          const val = e.target.value === '' ? '' : Math.max(0, parseInt(e.target.value, 10) || 0).toString();
                          setTableB7((prev) => prev.map((item) => (item.id === r.id ? { ...item, pubs: val } : item)));
                        }}
                        className="w-full px-1 py-1 bg-white border border-blue-200 rounded text-center text-xs font-semibold text-blue-900"
                      />
                    </td>
                    <td className="p-1.5 border-r border-blue-200 text-center">
                      <select value={r.status} onChange={(e) => setTableB7((prev) => prev.map((item) => (item.id === r.id ? { ...item, status: e.target.value } : item)))} className="w-full px-1 py-1 bg-white border border-blue-200 rounded text-xs font-medium text-slate-700">
                        <option value="Awarded in Assessment Yr">Awarded in Assessment Yr (20 Mks)</option>
                        <option value="Submitted">Submitted (15 Mks)</option>
                        <option value="Ongoing">Ongoing (10 Mks)</option>
                      </select>
                    </td>
                    <td className="p-2 text-center">
                      <button type="button" onClick={() => setTableB7((prev) => prev.filter((item) => item.id !== r.id))} className="text-rose-500 hover:text-rose-700 cursor-pointer p-1"><Trash2 className="w-4 h-4" /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <button
            type="button"
            onClick={() => {
              setTableB7((prev) => [
                ...prev,
                { id: Date.now().toString(), thesis: '', candidate: '', addlSup: '0', startDate: '', pubs: '0', status: 'Ongoing' },
              ]);
            }}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 shadow-sm transition cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add Row</span>
          </button>
        </div>
      )}

      {/* ---------------------------------------------------- */}
      {/* TABLE B8 (i) & (ii) */}
      {/* ---------------------------------------------------- */}
      {(tableId === 'sec-4-b8' || tableId === 'sec-4-b8-1' || tableId === 'sec-4-b8-2') && (
        <div className="space-y-6">
          {/* Generic Note for Table B8 */}
          <div className="bg-blue-50/80 border border-blue-200 rounded-xl p-3.5 text-xs text-blue-950 flex flex-col sm:flex-row sm:items-center gap-2.5 shadow-2xs">
            <span className="font-bold uppercase tracking-wider text-[10px] bg-blue-600 text-white px-2.5 py-0.5 rounded shadow-2xs whitespace-nowrap self-start sm:self-center">
              Generic Note for Table B8
            </span>
            <span className="font-semibold text-[11.5px] text-slate-800">
              The journals publishing papers of international authors would be considered as International Journals.
            </span>
          </div>

          {/* Table B8(i) */}
          <div className="space-y-3">
            <div className="bg-white border border-blue-200 rounded-xl p-4 shadow-xs">
              <h4 className="text-xs sm:text-sm font-bold text-blue-900">
                Table B8 (i) – Details of Journal, Conference Reviewer/Referee/Evaluator (Max marks for P: 20, AssoP/ Sr Lec: 15, AP/ Lec: 10)
              </h4>
            </div>

            {/* Notes Below Header in Table B8(i) */}
            <div className="bg-blue-50/60 border border-blue-200 rounded-xl p-3.5 space-y-2 text-xs text-slate-700 shadow-2xs">
              <span className="font-bold text-blue-950 block text-[11px] uppercase tracking-wide">
                Notes:
              </span>
              <div className="bg-white rounded-lg p-3 border border-blue-100 space-y-2 text-xs">
                <p className="leading-relaxed text-[11.5px] text-slate-700 font-medium">
                  Marks per such assignment are to be calculated as follows: -
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                  <div className="p-2.5 bg-blue-50/50 rounded-lg border border-blue-100 flex items-center justify-between">
                    <span className="font-semibold text-slate-800">• International Journal and Conferences:</span>
                    <span className="font-bold text-blue-900 bg-white px-2.5 py-0.5 rounded border border-blue-200 text-xs">
                      10 Marks
                    </span>
                  </div>
                  <div className="p-2.5 bg-blue-50/50 rounded-lg border border-blue-100 flex items-center justify-between">
                    <span className="font-semibold text-slate-800">• National Journal and Conferences:</span>
                    <span className="font-bold text-blue-900 bg-white px-2.5 py-0.5 rounded border border-blue-200 text-xs">
                      5 Marks
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white border border-blue-200 rounded-xl overflow-x-auto shadow-xs">
              <div className="text-center font-bold text-blue-900 text-xs py-2 bg-blue-50/30 border-b border-blue-200">
                TABLE B8(i)
              </div>
              <table className="w-full text-xs text-left border-collapse min-w-[750px]">
                <thead>
                  <tr className="border-b border-blue-200 bg-blue-50/50 text-blue-900 font-bold text-center">
                    <th className="p-2 border-r border-blue-200 w-16">Sr No</th>
                    <th className="p-2 border-r border-blue-200">Name of Journal/ Conf</th>
                    <th className="p-2 border-r border-blue-200">Publisher</th>
                    <th className="p-2 border-r border-blue-200">Details such as ISSN No</th>
                    <th className="p-2 border-r border-blue-200 w-32">Type (Intl/ National)</th>
                    <th className="p-2 border-r border-blue-200 w-36">Indexing/ SCOPUS/ WOS</th>
                    <th className="p-2 border-r border-blue-200 w-24">Impact Factor</th>
                    <th className="p-2 border-r border-blue-200 w-28">No of Papers Reviewed</th>
                    <th className="p-2 w-10"></th>
                  </tr>
                </thead>
                <tbody>
                  {tableB8i.map((r, idx) => (
                    <tr key={r.id} className="border-b border-blue-100 hover:bg-blue-50/20">
                      <td className="p-2 text-center border-r border-blue-200 font-bold text-blue-900">{idx + 1}</td>
                      <td className="p-1.5 border-r border-blue-200"><input type="text" value={r.name} onChange={(e) => setTableB8i((prev) => prev.map((item) => (item.id === r.id ? { ...item, name: e.target.value } : item)))} className="w-full px-2 py-1 bg-white border border-blue-200 rounded text-xs" /></td>
                      <td className="p-1.5 border-r border-blue-200"><input type="text" value={r.publisher} onChange={(e) => setTableB8i((prev) => prev.map((item) => (item.id === r.id ? { ...item, publisher: e.target.value } : item)))} className="w-full px-2 py-1 bg-white border border-blue-200 rounded text-xs" /></td>
                      <td className="p-1.5 border-r border-blue-200"><input type="text" value={r.details} onChange={(e) => setTableB8i((prev) => prev.map((item) => (item.id === r.id ? { ...item, details: e.target.value } : item)))} className="w-full px-2 py-1 bg-white border border-blue-200 rounded text-xs" /></td>
                      <td className="p-1.5 border-r border-blue-200 text-center"><input type="text" value={r.type} onChange={(e) => setTableB8i((prev) => prev.map((item) => (item.id === r.id ? { ...item, type: e.target.value } : item)))} className="w-full px-1 py-1 bg-white border border-blue-200 rounded text-center text-xs" /></td>
                      <td className="p-1.5 border-r border-blue-200 text-center"><input type="text" value={r.indexing} onChange={(e) => setTableB8i((prev) => prev.map((item) => (item.id === r.id ? { ...item, indexing: e.target.value } : item)))} className="w-full px-1 py-1 bg-white border border-blue-200 rounded text-center text-xs" /></td>
                      <td className="p-1.5 border-r border-blue-200 text-center"><input type="text" value={r.impact} onChange={(e) => setTableB8i((prev) => prev.map((item) => (item.id === r.id ? { ...item, impact: e.target.value } : item)))} className="w-full px-1 py-1 bg-white border border-blue-200 rounded text-center text-xs font-semibold text-blue-900" /></td>
                      <td className="p-1.5 border-r border-blue-200 text-center"><input type="number" value={r.papers} onChange={(e) => setTableB8i((prev) => prev.map((item) => (item.id === r.id ? { ...item, papers: Number(e.target.value) } : item)))} className="w-16 px-1 py-1 bg-white border border-blue-200 rounded text-center text-xs" /></td>
                      <td className="p-2 text-center">
                        <button type="button" onClick={() => setTableB8i((prev) => prev.filter((item) => item.id !== r.id))} className="text-rose-500 hover:text-rose-700 cursor-pointer p-1"><Trash2 className="w-4 h-4" /></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <button
              type="button"
              onClick={() => {
                setTableB8i((prev) => [
                  ...prev,
                  { id: Date.now().toString(), name: '', publisher: '', details: '', type: 'International', indexing: 'SCOPUS', impact: '0', papers: 1 },
                ]);
              }}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 shadow-sm transition cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add Row</span>
            </button>
          </div>

          {/* Table B8(ii) */}
          <div className="space-y-3 pt-4 border-t border-slate-200">
            <div className="bg-white border border-blue-200 rounded-xl p-4 shadow-xs">
              <h4 className="text-xs sm:text-sm font-bold text-blue-900">
                Table B8 (ii) – Details of Member of Editorial Board (Max marks for P: 20, AssoP/ Sr Lec: 15, AP/ Lec: 10)
              </h4>
            </div>

            {/* Notes Below Header in Table B8(ii) */}
            <div className="bg-blue-50/60 border border-blue-200 rounded-xl p-3.5 space-y-2 text-xs text-slate-700 shadow-2xs">
              <span className="font-bold text-blue-950 block text-[11px] uppercase tracking-wide">
                Notes:
              </span>
              <div className="bg-white rounded-lg p-3 border border-blue-100 space-y-2 text-xs">
                <p className="leading-relaxed text-[11.5px] text-slate-700 font-medium">
                  Marks per such assignment are to be calculated as follows: -
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1">
                  <div className="p-2.5 bg-blue-50/50 rounded-lg border border-blue-100 flex items-center justify-between">
                    <span className="font-semibold text-slate-800">• International Journal and Conferences:</span>
                    <span className="font-bold text-blue-900 bg-white px-2.5 py-0.5 rounded border border-blue-200 text-xs">
                      15 marks
                    </span>
                  </div>
                  <div className="p-2.5 bg-blue-50/50 rounded-lg border border-blue-100 flex items-center justify-between">
                    <span className="font-semibold text-slate-800">• National Journal and Conferences:</span>
                    <span className="font-bold text-blue-900 bg-white px-2.5 py-0.5 rounded border border-blue-200 text-xs">
                      10 marks
                    </span>
                  </div>
                  <div className="p-2.5 bg-blue-50/50 rounded-lg border border-blue-100 flex items-center justify-between">
                    <span className="font-semibold text-slate-800">• Books:</span>
                    <span className="font-bold text-blue-900 bg-white px-2.5 py-0.5 rounded border border-blue-200 text-xs">
                      10 marks
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white border border-blue-200 rounded-xl overflow-x-auto shadow-xs">
              <div className="text-center font-bold text-blue-900 text-xs py-2 bg-blue-50/30 border-b border-blue-200">
                TABLE B8(ii)
              </div>
              <table className="w-full text-xs text-left border-collapse min-w-[750px]">
                <thead>
                  <tr className="border-b border-blue-200 bg-blue-50/50 text-blue-900 font-bold text-center">
                    <th className="p-2.5 border-r border-blue-200 w-16">Sr No</th>
                    <th className="p-2.5 border-r border-blue-200">Name of Journal/ Conference/ Book</th>
                    <th className="p-2.5 border-r border-blue-200">Publisher</th>
                    <th className="p-2.5 border-r border-blue-200">Details such as ISSN No</th>
                    <th className="p-2.5 border-r border-blue-200 w-36">Type (Intl/ National)</th>
                    <th className="p-2.5 border-r border-blue-200 w-28">Impact Factor</th>
                    <th className="p-2.5 border-r border-blue-200 w-44">Chief Editor/ Member</th>
                    <th className="p-2.5 w-10"></th>
                  </tr>
                </thead>
                <tbody>
                  {tableB8ii.map((r, idx) => (
                    <tr key={r.id} className="border-b border-blue-100 hover:bg-blue-50/20">
                      <td className="p-2 text-center border-r border-blue-200 font-bold text-blue-900">{idx + 1}</td>
                      <td className="p-1.5 border-r border-blue-200"><input type="text" value={r.name} onChange={(e) => setTableB8ii((prev) => prev.map((item) => (item.id === r.id ? { ...item, name: e.target.value } : item)))} className="w-full px-2 py-1 bg-white border border-blue-200 rounded text-xs" /></td>
                      <td className="p-1.5 border-r border-blue-200"><input type="text" value={r.publisher} onChange={(e) => setTableB8ii((prev) => prev.map((item) => (item.id === r.id ? { ...item, publisher: e.target.value } : item)))} className="w-full px-2 py-1 bg-white border border-blue-200 rounded text-xs" /></td>
                      <td className="p-1.5 border-r border-blue-200"><input type="text" value={r.details} onChange={(e) => setTableB8ii((prev) => prev.map((item) => (item.id === r.id ? { ...item, details: e.target.value } : item)))} className="w-full px-2 py-1 bg-white border border-blue-200 rounded text-xs" /></td>
                      <td className="p-1.5 border-r border-blue-200 text-center"><input type="text" value={r.type} onChange={(e) => setTableB8ii((prev) => prev.map((item) => (item.id === r.id ? { ...item, type: e.target.value } : item)))} className="w-full px-1 py-1 bg-white border border-blue-200 rounded text-center text-xs" /></td>
                      <td className="p-1.5 border-r border-blue-200 text-center"><input type="text" value={r.impact} onChange={(e) => setTableB8ii((prev) => prev.map((item) => (item.id === r.id ? { ...item, impact: e.target.value } : item)))} className="w-full px-1 py-1 bg-white border border-blue-200 rounded text-center text-xs font-semibold text-blue-900" /></td>
                      <td className="p-1.5 border-r border-blue-200"><input type="text" value={r.role} onChange={(e) => setTableB8ii((prev) => prev.map((item) => (item.id === r.id ? { ...item, role: e.target.value } : item)))} className="w-full px-2 py-1 bg-white border border-blue-200 rounded text-xs" /></td>
                      <td className="p-2 text-center">
                        <button type="button" onClick={() => setTableB8ii((prev) => prev.filter((item) => item.id !== r.id))} className="text-rose-500 hover:text-rose-700 cursor-pointer p-1"><Trash2 className="w-4 h-4" /></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <button
              type="button"
              onClick={() => {
                setTableB8ii((prev) => [
                  ...prev,
                  { id: Date.now().toString(), name: '', publisher: '', details: '', type: 'International', impact: '0', role: 'Member' },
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

      {/* ---------------------------------------------------- */}
      {/* TABLE B9: Technology Transfer */}
      {/* ---------------------------------------------------- */}
      {tableId === 'sec-4-b9' && (
        <div className="space-y-4">
          <div className="bg-white border border-blue-200 rounded-xl p-4 shadow-xs">
            <h4 className="text-xs sm:text-sm font-bold text-blue-900">
              Table B9 – Details of Technology Transfer (Max marks for P: 20, AssoP/ Sr Lec: 15, AP/ Lec: 10)
            </h4>
          </div>

          <div className="bg-white border border-blue-200 rounded-xl p-4 shadow-xs space-y-3">
            <div className="text-center font-bold text-blue-900 text-xs py-1">
              TABLE B9
            </div>
            <div className="text-center text-xs text-blue-800 italic font-semibold">
              (Endorse brief write-up in the space below)
            </div>
            <textarea
              rows={8}
              value={tableB9Text}
              onChange={(e) => setTableB9Text(e.target.value)}
              className="w-full p-4 bg-white border border-blue-200 rounded-xl text-xs sm:text-sm leading-relaxed text-slate-800 focus:ring-1 focus:ring-blue-500 focus:outline-none"
            />
            <div className="pt-2">
              <button
                type="button"
                onClick={onSave}
                className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-sm transition cursor-pointer"
              >
                <Save className="w-4 h-4" />
                <span>Save</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ---------------------------------------------------- */}
      {/* TABLE B10: Registered Copyrights */}
      {/* ---------------------------------------------------- */}
      {tableId === 'sec-4-b10' && (
        <div className="space-y-4">
          <div className="bg-white border border-blue-200 rounded-xl p-4 shadow-xs">
            <h4 className="text-xs sm:text-sm font-bold text-blue-900">
              Table B10 – Details of Registered Copyrights (Max marks for P: 20, AssoP/ Sr Lec: 15, AP/ Lec: 10)
            </h4>
          </div>

          <div className="bg-white border border-blue-200 rounded-xl overflow-x-auto shadow-xs">
            <div className="text-center font-bold text-blue-900 text-xs py-2 bg-blue-50/30 border-b border-blue-200">
              TABLE B10
            </div>
            <table className="w-full text-xs text-left border-collapse min-w-[750px]">
              <thead>
                <tr className="border-b border-blue-200 bg-blue-50/50 text-blue-900 font-bold text-center">
                  <th className="p-2.5 border-r border-blue-200 w-16">Sr No</th>
                  <th className="p-2.5 border-r border-blue-200 w-44">Registration No</th>
                  <th className="p-2.5 border-r border-blue-200 w-44">Any Other Author</th>
                  <th className="p-2.5 border-r border-blue-200 w-48">Class of the Work</th>
                  <th className="p-2.5 border-r border-blue-200">Title of the Work</th>
                  <th className="p-2.5 border-r border-blue-200 w-36">Date of Registration</th>
                  <th className="p-2.5 border-r border-blue-200 w-44">Remarks</th>
                  <th className="p-2.5 w-10"></th>
                </tr>
              </thead>
              <tbody>
                {tableB10.map((r, idx) => (
                  <tr key={r.id} className="border-b border-blue-100 hover:bg-blue-50/20">
                    <td className="p-2 text-center border-r border-blue-200 font-bold text-blue-900">{idx + 1}</td>
                    <td className="p-1.5 border-r border-blue-200 font-medium text-blue-900"><input type="text" value={r.regNo} onChange={(e) => setTableB10((prev) => prev.map((item) => (item.id === r.id ? { ...item, regNo: e.target.value } : item)))} className="w-full px-2 py-1 bg-white border border-blue-200 rounded text-xs" /></td>
                    <td className="p-1.5 border-r border-blue-200"><input type="text" value={r.author} onChange={(e) => setTableB10((prev) => prev.map((item) => (item.id === r.id ? { ...item, author: e.target.value } : item)))} className="w-full px-2 py-1 bg-white border border-blue-200 rounded text-xs" /></td>
                    <td className="p-1.5 border-r border-blue-200"><input type="text" value={r.classWork} onChange={(e) => setTableB10((prev) => prev.map((item) => (item.id === r.id ? { ...item, classWork: e.target.value } : item)))} className="w-full px-2 py-1 bg-white border border-blue-200 rounded text-xs" /></td>
                    <td className="p-1.5 border-r border-blue-200"><input type="text" value={r.title} onChange={(e) => setTableB10((prev) => prev.map((item) => (item.id === r.id ? { ...item, title: e.target.value } : item)))} className="w-full px-2 py-1 bg-white border border-blue-200 rounded text-xs" /></td>
                    <td className="p-1.5 border-r border-blue-200 text-center">
                      <input
                        type="date"
                        value={r.regDate}
                        onChange={(e) => setTableB10((prev) => prev.map((item) => (item.id === r.id ? { ...item, regDate: e.target.value } : item)))}
                        className="w-full px-1.5 py-1 bg-white border border-blue-200 rounded text-center text-xs font-medium text-slate-700"
                      />
                    </td>
                    <td className="p-1.5 border-r border-blue-200"><input type="text" value={r.remarks} onChange={(e) => setTableB10((prev) => prev.map((item) => (item.id === r.id ? { ...item, remarks: e.target.value } : item)))} className="w-full px-2 py-1 bg-white border border-blue-200 rounded text-xs" /></td>
                    <td className="p-2 text-center">
                      <button type="button" onClick={() => setTableB10((prev) => prev.filter((item) => item.id !== r.id))} className="text-rose-500 hover:text-rose-700 cursor-pointer p-1"><Trash2 className="w-4 h-4" /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <button
            type="button"
            onClick={() => {
              setTableB10((prev) => [
                ...prev,
                { id: Date.now().toString(), regNo: '', author: '', classWork: 'Computer Software', title: '', regDate: '', remarks: '' },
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
