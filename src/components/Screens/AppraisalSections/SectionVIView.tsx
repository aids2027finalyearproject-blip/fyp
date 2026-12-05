import React, { useState } from 'react';
import { CheckCircle2, Save, ChevronLeft } from 'lucide-react';
import { SectionHeader } from './SectionHeader';
import { FacultyCadre } from './SectionIIView';
import { UserProfile } from '../../../types';

interface SectionVIViewProps {
  cadre: FacultyCadre;
  currentFaculty?: UserProfile;
  onPrevious: () => void;
  onSave: () => void;
  onPrintComplete?: () => void;
}

export const SectionVIView: React.FC<SectionVIViewProps> = ({
  cadre,
  currentFaculty,
  onPrevious,
  onSave,
  onPrintComplete,
}) => {
  const [headerData, setHeaderData] = useState({
    refNo: '',
    year: '',
    date: '',
    facultyName: (currentFaculty?.name || ''),
    designation: (currentFaculty?.title ? `${currentFaculty.title}${currentFaculty.department ? ', ' + currentFaculty.department : ''}` : ''),
    institute: 'Dr. D. Y. Patil College of Engineering, Akurdi, Pune',
  });

  const [scores, setScores] = useState([
    { srNo: 'A', criteria: 'Teaching, Learning, Feedback, Evaluation & Assessment', max: '100/150/200', claimed: 0, ro: 0, rev: 0 },
    { srNo: 'B', criteria: 'Research, Innovation, Collaborations and Industry Connect', max: '200/150/100', claimed: 0, ro: 0, rev: 0 },
    { srNo: 'C', criteria: 'Career/ Professional Development', max: '20/30/40', claimed: 0, ro: 0, rev: 0 },
    { srNo: 'D', criteria: 'Domain Specific Activities', max: '50/75/100', claimed: 0, ro: 0, rev: 0 },
    { srNo: 'E', criteria: 'Administrative /Executive responsibilities at Campus Level', max: '75/50/30', claimed: 0, ro: 0, rev: 0 },
    { srNo: 'F', criteria: 'Extension & Outreach Activities', max: '45/35/20', claimed: 0, ro: 0, rev: 0 },
    { srNo: 'G', criteria: 'Personal Attributes', max: '10/10/10', claimed: 0, ro: 0, rev: 0 },
  ]);

  const totalClaimed = Math.min(500, Math.round(scores.reduce((s, r) => s + r.claimed, 0)));
  const totalRo = Math.min(500, Math.round(scores.reduce((s, r) => s + r.ro, 0)));
  const totalRev = Math.min(500, Math.round(scores.reduce((s, r) => s + r.rev, 0)));

  const percentage = totalRo > 0 ? ((totalRo / 500) * 100).toFixed(1) : '0.0';
  const getGrade = (pct: number) => {
    if (pct === 0) return 'Pending Evaluation';
    if (pct >= 90) return 'A+ (Excellent)';
    if (pct >= 80) return 'A (Very Good)';
    if (pct >= 70) return 'B+ (Good)';
    if (pct >= 60) return 'B (Fair)';
    if (pct >= 50) return 'C (Satisfactory)';
    if (pct >= 45) return 'D (Satisfactory with warning)';
    return 'E (Not acceptable)';
  };

  const performanceGrade = totalRo > 0 ? `Grade ${getGrade(Number(percentage))} - Score: ${totalRo}/500 (${percentage}%)` : 'Pending Evaluation';

  const [suggestions, setSuggestions] = useState('');
  const [roRemarks, setRoRemarks] = useState('');
  const [roName, setRoName] = useState('');
  const [revRemarks, setRevRemarks] = useState('');
  const [revName, setRevName] = useState('');

  return (
    <div className="space-y-6 text-slate-800">
      <SectionHeader title="Section VI – Evaluation Report of Performance Appraisal" />

      {/* Official Header Card matching s6_614872ab.png */}
      <div className="bg-white border border-blue-200 rounded-xl p-5 shadow-xs space-y-4">
        {/* DYP Letterhead */}
        <div className="flex items-center justify-between border-b border-blue-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="px-3 py-1.5 bg-red-600 text-white font-serif font-black text-xl rounded tracking-widest border border-red-700 shadow-xs">
              DYP
            </div>
            <div>
              <h2 className="font-serif font-bold text-base text-blue-950">
                Dr D Y Patil Pratishthan
              </h2>
              <p className="text-xs text-slate-600">
                Dr D Y Patil Educational Complex, Akurdi, Pune
              </p>
            </div>
          </div>
          <div className="text-right">
            <span className="text-[10px] font-bold text-blue-800 uppercase bg-blue-50 px-2.5 py-1 rounded border border-blue-200">
              Form Enclosure - I (Rev 2)
            </span>
          </div>
        </div>

        {/* Reference & Year Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 text-xs bg-blue-50/40 p-3 rounded-lg border border-blue-100">
          <div className="flex items-center gap-2">
            <span className="font-bold text-blue-900">Ref: DYPEC/Appraisal/</span>
            <input
              type="text"
              value={headerData.refNo}
              onChange={(e) => setHeaderData({ ...headerData, refNo: e.target.value })}
              className="px-2 py-1 bg-white border border-blue-200 rounded text-xs w-36 font-semibold"
            />
          </div>
          <div className="flex items-center gap-2">
            <span className="font-bold text-blue-900">Year</span>
            <input
              type="text"
              value={headerData.year}
              onChange={(e) => setHeaderData({ ...headerData, year: e.target.value })}
              className="px-2 py-1 bg-white border border-blue-200 rounded text-xs w-24 font-semibold text-center"
            />
          </div>
          <div className="flex items-center gap-2">
            <span className="font-bold text-blue-900">Date:</span>
            <input
              type="date"
              value={headerData.date}
              onChange={(e) => setHeaderData({ ...headerData, date: e.target.value })}
              className="px-2 py-1 bg-white border border-blue-200 rounded text-xs font-semibold"
            />
          </div>
        </div>

        {/* Section Title */}
        <h3 className="font-bold text-blue-900 text-sm text-center uppercase tracking-wide pt-1">
          Section VI – Evaluation Report of Performance Appraisal Year 2025-2026
        </h3>

        {/* Faculty Metadata Fields */}
        <div className="space-y-2.5 text-xs">
          <div className="flex items-center gap-3">
            <span className="w-36 font-semibold text-slate-700">Name of Faculty:</span>
            <input
              type="text"
              value={headerData.facultyName}
              onChange={(e) => setHeaderData({ ...headerData, facultyName: e.target.value })}
              className="flex-1 px-3 py-1.5 bg-white border border-blue-200 rounded font-bold text-blue-900 text-xs"
            />
          </div>
          <div className="flex items-center gap-3">
            <span className="w-36 font-semibold text-slate-700">Designation:</span>
            <input
              type="text"
              value={headerData.designation}
              onChange={(e) => setHeaderData({ ...headerData, designation: e.target.value })}
              className="flex-1 px-3 py-1.5 bg-white border border-blue-200 rounded font-semibold text-slate-800 text-xs"
            />
          </div>
          <div className="flex items-center gap-3">
            <span className="w-36 font-semibold text-slate-700">Name of the Institute:</span>
            <input
              type="text"
              value={headerData.institute}
              onChange={(e) => setHeaderData({ ...headerData, institute: e.target.value })}
              className="flex-1 px-3 py-1.5 bg-white border border-blue-200 rounded font-semibold text-slate-800 text-xs"
            />
          </div>
        </div>
      </div>

      {/* Criteria Summary Table */}
      <div className="bg-white border border-blue-200 rounded-xl overflow-x-auto shadow-xs">
        <table className="w-full text-xs text-left border-collapse min-w-[780px]">
          <thead>
            <tr className="border-b border-blue-200 bg-blue-50/50 text-blue-900 font-bold text-center">
              <th className="p-2.5 border-r border-blue-200 w-16">Sr No</th>
              <th className="p-2.5 border-r border-blue-200">Criteria</th>
              <th className="p-2.5 border-r border-blue-200 w-48">
                Max Marks as per the Designation of Faculty (tick as relevant)
              </th>
              <th className="p-2.5 border-r border-blue-200 w-32">Marks Claimed by Faculty</th>
              <th className="p-2.5 border-r border-blue-200 w-36">Marks awarded by Reporting Officer</th>
              <th className="p-2.5 w-36">Marks Awarded by Reviewing Officer</th>
            </tr>
          </thead>
          <tbody>
            {scores.map((row) => (
              <tr key={row.srNo} className="border-b border-blue-100 hover:bg-blue-50/20">
                <td className="p-2.5 text-center border-r border-blue-200 font-bold text-blue-900">
                  {row.srNo}
                </td>
                <td className="p-2.5 border-r border-blue-200 font-medium text-slate-800">
                  {row.criteria}
                </td>
                <td className="p-2.5 text-center border-r border-blue-200 text-slate-600 font-medium">
                  {row.max}
                </td>
                <td className="p-2 text-center border-r border-blue-200 font-bold text-blue-900">
                  {row.claimed}
                </td>
                <td className="p-2 text-center border-r border-blue-200 font-bold text-blue-900">
                  {row.ro}
                </td>
                <td className="p-2 text-center font-bold text-blue-900">
                  {row.rev}
                </td>
              </tr>
            ))}
            {/* Grand Total Row */}
            <tr className="bg-blue-50 font-bold text-blue-950 border-t border-blue-200">
              <td colSpan={2} className="p-3 text-right border-r border-blue-200 uppercase font-black">
                Grand Total:
              </td>
              <td className="p-3 text-center border-r border-blue-200 font-black text-sm">
                500
              </td>
              <td className="p-3 text-center border-r border-blue-200 font-black text-sm text-blue-900">
                {totalClaimed}
              </td>
              <td className="p-3 text-center border-r border-blue-200 font-black text-sm text-blue-900">
                {totalRo}
              </td>
              <td className="p-3 text-center font-black text-sm text-blue-900">
                {totalRev}
              </td>
            </tr>
            {/* Performance Grade Row */}
            <tr className="bg-blue-100/60 font-black text-blue-950">
              <td colSpan={2} className="p-3 text-right border-r border-blue-200 uppercase">
                Performance Grade:
              </td>
              <td colSpan={4} className="p-3 text-left font-black text-sm text-blue-900">
                <input
                  type="text"
                  value={performanceGrade}
                  readOnly
                  className="w-full bg-transparent border-none font-bold text-blue-900"
                />
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Suggestions for Improvement */}
      <div className="bg-white border border-blue-200 rounded-xl p-4 shadow-xs space-y-1.5">
        <label className="block text-xs font-bold text-blue-900">
          Suggestions for Improvement (if any):
        </label>
        <textarea
          rows={3}
          value={suggestions}
          onChange={(e) => setSuggestions(e.target.value)}
          className="w-full p-2.5 bg-white border border-blue-200 rounded-lg text-xs text-slate-800"
        />
      </div>

      {/* Two-column Officer Remarks */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Reporting Officer */}
        <div className="bg-white border border-blue-200 rounded-xl p-4 shadow-xs space-y-2">
          <label className="block text-xs font-bold text-blue-900">
            Reporting Officer:
          </label>
          <textarea
            rows={3}
            value={roRemarks}
            onChange={(e) => setRoRemarks(e.target.value)}
            className="w-full p-2.5 bg-white border border-blue-200 rounded-lg text-xs"
          />
          <div className="flex items-center gap-2 pt-1 text-xs">
            <span className="font-semibold text-slate-700 whitespace-nowrap">Name Reporting officer</span>
            <input
              type="text"
              value={roName}
              onChange={(e) => setRoName(e.target.value)}
              className="w-full px-2.5 py-1 bg-white border border-blue-200 rounded text-xs font-bold text-blue-950"
            />
          </div>
        </div>

        {/* Reviewing Officer */}
        <div className="bg-white border border-blue-200 rounded-xl p-4 shadow-xs space-y-2">
          <label className="block text-xs font-bold text-blue-900">
            Reviewing Officer:
          </label>
          <textarea
            rows={3}
            value={revRemarks}
            onChange={(e) => setRevRemarks(e.target.value)}
            className="w-full p-2.5 bg-white border border-blue-200 rounded-lg text-xs"
          />
          <div className="flex items-center gap-2 pt-1 text-xs">
            <span className="font-semibold text-slate-700 whitespace-nowrap">Name Reviewing officer</span>
            <input
              type="text"
              value={revName}
              onChange={(e) => setRevName(e.target.value)}
              className="w-full px-2.5 py-1 bg-white border border-blue-200 rounded text-xs font-bold text-blue-950"
            />
          </div>
        </div>
      </div>

      {/* Note and Sign-off */}
      <div className="bg-blue-50/50 border border-blue-200 rounded-lg p-2.5 text-[11px] text-blue-900">
        <strong>Note:</strong> This ink signed Sheet of Review Report is to be forwarded for retention by HR Department of Campus.
      </div>

      <div className="bg-white border border-blue-200 rounded-xl p-4 shadow-xs flex items-center justify-between text-xs">
        <div className="flex items-center gap-2">
          <span className="font-bold text-blue-900">Received by Faculty:</span>
          <span className="border-b-2 border-slate-400 w-64 inline-block pb-1 font-serif italic text-blue-950">
            {currentFaculty?.name || ''}
          </span>
        </div>
        <div className="flex items-center gap-2 text-emerald-700 font-semibold">
          <CheckCircle2 className="w-4 h-4" />
          <span>Appraisal Finalized & Archived</span>
        </div>
      </div>

      {/* Navigation Footer */}
      <div className="flex items-center justify-between pt-2">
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
            onClick={onSave}
            className="px-4 py-1.5 bg-blue-700 hover:bg-blue-800 text-white rounded-lg text-xs font-bold transition flex items-center gap-1.5 cursor-pointer shadow-xs"
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Finalize Appraisal</span>
          </button>
        </div>
      </div>
    </div>
  );
};
