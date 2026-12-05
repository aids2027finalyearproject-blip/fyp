import React, { useState } from 'react';
import { FileDown, Loader2, Printer, X } from 'lucide-react';
import { UserProfile } from '../../../types';
import { DypatilLogo } from '../../Common/DypatilLogo';
import { downloadElementAsPdf } from '../../../utils/pdfDownloadHelper';

interface CompletePrintableAppraisalProps {
  faculty: UserProfile;
  onClose: () => void;
}

export const CompletePrintableAppraisal: React.FC<CompletePrintableAppraisalProps> = ({
  faculty,
  onClose,
}) => {
  const [isDownloading, setIsDownloading] = useState(false);

  const facultyName = faculty.name || '';
  const designation = faculty.title || '';
  const department = faculty.department || 'Artificial Intelligence & Data Science';

  const cadre = faculty.cadre || 'AP';
  const isP = cadre === 'P';
  const isAssoTier = cadre === 'AssoP' || cadre === 'Sr Lec';
  const isApTier = cadre === 'AP' || cadre === 'Lec';

  const maxA = isP ? 100 : isAssoTier ? 150 : 200;
  const maxB = isP ? 200 : isAssoTier ? 150 : 100;
  const maxC = isP ? 20 : isAssoTier ? 30 : 40;
  const maxD = isP ? 50 : isAssoTier ? 75 : 100;
  const maxE = isP ? 75 : isAssoTier ? 50 : 30;
  const maxF = isP ? 45 : isAssoTier ? 35 : 20;
  const maxG = 10;

  const markA3PerActivity = isP ? 2 : isAssoTier ? 2.5 : 3;
  const maxA3 = markA3PerActivity * 6;

  const handleDownloadPdf = async () => {
    setIsDownloading(true);
    try {
      const docEl = document.getElementById('printable-appraisal-document');
      const filename = `Faculty_Appraisal_Form_${facultyName.replace(/\s+/g, '_')}`;
      if (docEl) {
        await downloadElementAsPdf(docEl, { filename, orientation: 'portrait' });
      } else {
        window.print();
      }
    } catch (e) {
      console.error('Download error:', e);
      window.print();
    } finally {
      setIsDownloading(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/75 backdrop-blur-xs flex flex-col items-center justify-start overflow-y-auto p-3 sm:p-6 print:p-0 print:bg-white print:static print:overflow-visible">
      {/* Top Floating Control Bar (Hidden during printing) */}
      <div className="bg-white border border-slate-300 rounded-xl px-4 py-3 shadow-2xl mb-4 flex items-center justify-between w-full max-w-5xl sticky top-2 z-30 print:hidden">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse" />
          <div>
            <span className="text-xs font-bold text-slate-900 block">
              Official Faculty Appraisal Form (Complete Enclosure-I Rev 2)
            </span>
            <span className="text-[11px] text-slate-500">
              Download complete official appraisal document with all tables, scores, and signatures in PDF format
            </span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={isDownloading}
            onClick={handleDownloadPdf}
            className="px-4 py-2 bg-blue-700 hover:bg-blue-800 active:bg-blue-900 disabled:opacity-60 disabled:cursor-not-allowed text-white rounded-lg text-xs font-bold flex items-center gap-2 shadow transition cursor-pointer"
            title="Download complete appraisal form in PDF format to your device"
          >
            {isDownloading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Downloading PDF...</span>
              </>
            ) : (
              <>
                <FileDown className="w-4 h-4" />
                <span>Download Appraisal Form (PDF)</span>
              </>
            )}
          </button>
          <button
            type="button"
            onClick={handlePrint}
            className="p-2 text-slate-600 hover:text-slate-900 border border-slate-200 rounded-lg hover:bg-slate-100 transition cursor-pointer"
            title="Print via browser dialog"
          >
            <Printer className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100 transition cursor-pointer"
            title="Close Preview"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Printable Paper Document Container */}
      <div id="printable-appraisal-document" className="bg-white border border-slate-300 shadow-2xl rounded-xl w-full max-w-5xl p-6 sm:p-12 space-y-8 text-slate-900 print:border-none print:shadow-none print:p-0 print:max-w-none print:space-y-6">
        
        {/* =========================================================================
            DOCUMENT HEADER & LETTERHEAD
           ========================================================================= */}
        <div className="text-center border-b-2 border-slate-900 pb-5 relative">
          <div className="absolute right-0 top-0 text-[10px] font-bold uppercase border border-slate-400 px-2 py-0.5 rounded bg-slate-50">
            Form Enclosure-I (Rev 2)
          </div>
          <div className="flex justify-center mb-2">
            <DypatilLogo className="w-14 h-14" />
          </div>
          <h1 className="font-serif font-black text-2xl tracking-tight text-blue-950">
            Dr D Y Patil Pratishthan
          </h1>
          <h2 className="text-sm font-semibold text-slate-700">
            Dr. D. Y. Patil College of Engineering, Akurdi, Pune - 411044
          </h2>
          <div className="mt-2 inline-block bg-slate-100 border border-slate-300 px-4 py-1 text-xs font-black uppercase tracking-wider text-slate-900">
            FACULTY PERFORMANCE APPRAISAL FORM (ANNUAL CAS ASSESSMENT)
          </div>
          <p className="text-xs text-slate-600 font-medium italic mt-1">
            Department of Artificial Intelligence & Data Science • Academic Cycle: A.Y. 2024 - 2025
          </p>
        </div>

        {/* =========================================================================
            SECTION I: PERSONAL DATA SHEET
           ========================================================================= */}
        <div className="space-y-2.5 break-inside-avoid">
          <div className="bg-slate-100 px-3 py-1.5 font-bold text-xs uppercase tracking-wide border border-slate-400 flex items-center justify-between">
            <span>Section I – Personal Data Sheet</span>
            <span className="text-[10px] lowercase italic font-normal text-slate-600">
              (To be filled by the faculty and signed with date)
            </span>
          </div>
          <table className="w-full text-xs border border-slate-400 border-collapse">
            <tbody>
              <tr className="border-b border-slate-300">
                <td className="w-8 p-2 font-bold bg-slate-50 border-r border-slate-300 text-center">1.</td>
                <td className="w-60 p-2 font-semibold border-r border-slate-300">Name of the Institute</td>
                <td className="p-2 font-medium">Dr. D. Y. Patil College of Engineering, Akurdi, Pune - 411044</td>
              </tr>
              <tr className="border-b border-slate-300">
                <td className="p-2 font-bold bg-slate-50 border-r border-slate-300 text-center">2.</td>
                <td className="p-2 font-semibold border-r border-slate-300">Name of the Faculty</td>
                <td className="p-2 font-bold text-blue-950 text-sm">{facultyName}</td>
              </tr>
              <tr className="border-b border-slate-300">
                <td className="p-2 font-bold bg-slate-50 border-r border-slate-300 text-center">3.</td>
                <td className="p-2 font-semibold border-r border-slate-300">Current Designation & Cadre</td>
                <td className="p-2 font-medium">{designation} (Cadre: {faculty.cadre || 'AP'})</td>
              </tr>
              <tr className="border-b border-slate-300">
                <td className="p-2 font-bold bg-slate-50 border-r border-slate-300 text-center">4.</td>
                <td className="p-2 font-semibold border-r border-slate-300">Department</td>
                <td className="p-2 font-medium">{department}</td>
              </tr>
              <tr className="border-b border-slate-300">
                <td className="p-2 font-bold bg-slate-50 border-r border-slate-300 text-center">5.</td>
                <td className="p-2 font-semibold border-r border-slate-300">Date of Birth / Date of Joining</td>
                <td className="p-2 font-medium">DOB: {faculty.dob || '—'} | DOJ: {faculty.doj || '—'}</td>
              </tr>
              <tr className="border-b border-slate-300">
                <td className="p-2 font-bold bg-slate-50 border-r border-slate-300 text-center">6.</td>
                <td className="p-2 font-semibold border-r border-slate-300">Experience (In Years)</td>
                <td className="p-2 font-medium">
                  In DYPEC: {faculty.experience?.inDypec ?? '—'} Yrs | Outside: {faculty.experience?.outside ?? '—'} Yrs | Industry: {faculty.experience?.industry ?? '—'} Yrs
                </td>
              </tr>
              <tr className="border-b border-slate-300">
                <td className="p-2 font-bold bg-slate-50 border-r border-slate-300 text-center">7.</td>
                <td className="p-2 font-semibold border-r border-slate-300">Academic Qualifications</td>
                <td className="p-2 font-medium">{faculty.qualifications || '—'}</td>
              </tr>
              <tr className="border-b border-slate-300">
                <td className="p-2 font-bold bg-slate-50 border-r border-slate-300 text-center">8.</td>
                <td className="p-2 font-semibold border-r border-slate-300">Specialization(s)</td>
                <td className="p-2 font-medium">{faculty.specializations || '—'}</td>
              </tr>
              <tr>
                <td className="p-2 font-bold bg-slate-50 border-r border-slate-300 text-center">9.</td>
                <td className="p-2 font-semibold border-r border-slate-300">Certifications & Training</td>
                <td className="p-2 font-medium">{faculty.certifications || '—'}</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* =========================================================================
            SECTION II: EVALUATION CRITERIA & MARKS DISTRIBUTION
           ========================================================================= */}
        <div className="space-y-2.5 break-inside-avoid">
          <div className="bg-slate-100 px-3 py-1.5 font-bold text-xs uppercase tracking-wide border border-slate-400">
            Section II – Evaluation Criteria and Marks Distribution Matrix (Total: 500 Marks)
          </div>
          <table className="w-full text-xs border border-slate-400 border-collapse text-left">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-300 font-bold text-center">
                <th className="p-2 border-r border-slate-300 w-12">Sr</th>
                <th className="p-2 border-r border-slate-300 text-left">Criteria</th>
                <th className={`p-2 border-r border-slate-300 w-28 ${isP ? 'bg-blue-100 font-black text-blue-950' : ''}`}>Professor (P)</th>
                <th className={`p-2 border-r border-slate-300 w-44 ${isAssoTier ? 'bg-blue-100 font-black text-blue-950' : ''}`}>Associate Professor /<br />Senior Lecturer (AssocP/ Sr Lec)</th>
                <th className={`p-2 w-44 ${isApTier ? 'bg-blue-100 font-black text-blue-950' : ''}`}>Assistant Professor /<br />Lecturer (AP/ Lec)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-300">
              <tr>
                <td className="p-2 text-center border-r border-slate-300 font-bold">A</td>
                <td className="p-2 border-r border-slate-300">Teaching, Learning, Feedback, Evaluation & Assessment</td>
                <td className={`p-2 text-center border-r border-slate-300 ${isP ? 'bg-blue-50/80 font-bold text-blue-950' : ''}`}>100</td>
                <td className={`p-2 text-center border-r border-slate-300 ${isAssoTier ? 'bg-blue-50/80 font-bold text-blue-950' : ''}`}>150</td>
                <td className={`p-2 text-center ${isApTier ? 'bg-blue-50/80 font-bold text-blue-950' : ''}`}>200</td>
              </tr>
              <tr>
                <td className="p-2 text-center border-r border-slate-300 font-bold">B</td>
                <td className="p-2 border-r border-slate-300">Research, Innovation, Collaboration & Industry Connect</td>
                <td className={`p-2 text-center border-r border-slate-300 ${isP ? 'bg-blue-50/80 font-bold text-blue-950' : ''}`}>200</td>
                <td className={`p-2 text-center border-r border-slate-300 ${isAssoTier ? 'bg-blue-50/80 font-bold text-blue-950' : ''}`}>150</td>
                <td className={`p-2 text-center ${isApTier ? 'bg-blue-50/80 font-bold text-blue-950' : ''}`}>100</td>
              </tr>
              <tr>
                <td className="p-2 text-center border-r border-slate-300 font-bold">C</td>
                <td className="p-2 border-r border-slate-300">Career / Professional Development</td>
                <td className={`p-2 text-center border-r border-slate-300 ${isP ? 'bg-blue-50/80 font-bold text-blue-950' : ''}`}>20</td>
                <td className={`p-2 text-center border-r border-slate-300 ${isAssoTier ? 'bg-blue-50/80 font-bold text-blue-950' : ''}`}>30</td>
                <td className={`p-2 text-center ${isApTier ? 'bg-blue-50/80 font-bold text-blue-950' : ''}`}>40</td>
              </tr>
              <tr>
                <td className="p-2 text-center border-r border-slate-300 font-bold">D</td>
                <td className="p-2 border-r border-slate-300">Domain Specific Activities (Department Level)</td>
                <td className={`p-2 text-center border-r border-slate-300 ${isP ? 'bg-blue-50/80 font-bold text-blue-950' : ''}`}>50</td>
                <td className={`p-2 text-center border-r border-slate-300 ${isAssoTier ? 'bg-blue-50/80 font-bold text-blue-950' : ''}`}>75</td>
                <td className={`p-2 text-center ${isApTier ? 'bg-blue-50/80 font-bold text-blue-950' : ''}`}>100</td>
              </tr>
              <tr>
                <td className="p-2 text-center border-r border-slate-300 font-bold">E</td>
                <td className="p-2 border-r border-slate-300">Administrative / Executive Responsibilities at Campus/Institute</td>
                <td className={`p-2 text-center border-r border-slate-300 ${isP ? 'bg-blue-50/80 font-bold text-blue-950' : ''}`}>75</td>
                <td className={`p-2 text-center border-r border-slate-300 ${isAssoTier ? 'bg-blue-50/80 font-bold text-blue-950' : ''}`}>50</td>
                <td className={`p-2 text-center ${isApTier ? 'bg-blue-50/80 font-bold text-blue-950' : ''}`}>30</td>
              </tr>
              <tr>
                <td className="p-2 text-center border-r border-slate-300 font-bold">F</td>
                <td className="p-2 border-r border-slate-300">Extension and Outreach Activities</td>
                <td className={`p-2 text-center border-r border-slate-300 ${isP ? 'bg-blue-50/80 font-bold text-blue-950' : ''}`}>45</td>
                <td className={`p-2 text-center border-r border-slate-300 ${isAssoTier ? 'bg-blue-50/80 font-bold text-blue-950' : ''}`}>35</td>
                <td className={`p-2 text-center ${isApTier ? 'bg-blue-50/80 font-bold text-blue-950' : ''}`}>20</td>
              </tr>
              <tr>
                <td className="p-2 text-center border-r border-slate-300 font-bold">G</td>
                <td className="p-2 border-r border-slate-300">Personal Attributes (Evaluated by Reporting Officer)</td>
                <td className={`p-2 text-center border-r border-slate-300 ${isP ? 'bg-blue-50/80 font-bold text-blue-950' : ''}`}>10</td>
                <td className={`p-2 text-center border-r border-slate-300 ${isAssoTier ? 'bg-blue-50/80 font-bold text-blue-950' : ''}`}>10</td>
                <td className={`p-2 text-center ${isApTier ? 'bg-blue-50/80 font-bold text-blue-950' : ''}`}>10</td>
              </tr>
              <tr className="font-bold bg-slate-100 border-t-2 border-slate-400">
                <td colSpan={2} className="p-2 text-right border-r border-slate-300 uppercase">Grand Total Maximum Marks</td>
                <td className={`p-2 text-center border-r border-slate-300 ${isP ? 'bg-blue-100 font-black' : ''}`}>500</td>
                <td className={`p-2 text-center border-r border-slate-300 ${isAssoTier ? 'bg-blue-100 font-black' : ''}`}>500</td>
                <td className={`p-2 text-center ${isApTier ? 'bg-blue-100 font-black' : ''}`}>500</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* =========================================================================
            SECTION III: GRADING SCHEME
           ========================================================================= */}
        <div className="space-y-2.5 break-inside-avoid">
          <div className="bg-slate-100 px-3 py-1.5 font-bold text-xs uppercase tracking-wide border border-slate-400">
            Section III – Standard Grading Scheme & Performance Descriptors
          </div>
          <table className="w-full text-xs border border-slate-400 border-collapse text-center">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-300 font-bold">
                <th className="p-2 border-r border-slate-300">Grade</th>
                <th className="p-2 border-r border-slate-300">Score Range (Out of 500)</th>
                <th className="p-2 border-r border-slate-300">Percentage Attainment</th>
                <th className="p-2 border-r border-slate-300">Descriptor</th>
                <th className="p-2 text-left">Career Recommendation</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-300">
              <tr className="bg-emerald-50/40">
                <td className="p-2 font-black border-r border-slate-300 text-emerald-800">A+</td>
                <td className="p-2 border-r border-slate-300 font-bold">450 – 500</td>
                <td className="p-2 border-r border-slate-300">&ge; 90%</td>
                <td className="p-2 border-r border-slate-300 font-semibold text-emerald-900">Excellent / Outstanding</td>
                <td className="p-2 text-left">Eligible for Merit Increment & Accelerated CAS Promotion</td>
              </tr>
              <tr>
                <td className="p-2 font-black border-r border-slate-300 text-blue-800">A</td>
                <td className="p-2 border-r border-slate-300 font-bold">400 – 449</td>
                <td className="p-2 border-r border-slate-300">80% – 89.9%</td>
                <td className="p-2 border-r border-slate-300 font-semibold text-blue-900">Very Good</td>
                <td className="p-2 text-left">Annual Increment Recommended; Standard CAS Progression</td>
              </tr>
              <tr>
                <td className="p-2 font-black border-r border-slate-300 text-indigo-800">B+</td>
                <td className="p-2 border-r border-slate-300 font-bold">350 – 399</td>
                <td className="p-2 border-r border-slate-300">70% – 79.9%</td>
                <td className="p-2 border-r border-slate-300 font-semibold text-indigo-900">Good</td>
                <td className="p-2 text-left">Regular Annual Increment Approved</td>
              </tr>
              <tr>
                <td className="p-2 font-black border-r border-slate-300 text-amber-800">B</td>
                <td className="p-2 border-r border-slate-300 font-bold">300 – 349</td>
                <td className="p-2 border-r border-slate-300">60% – 69.9%</td>
                <td className="p-2 border-r border-slate-300 font-semibold text-amber-900">Fair</td>
                <td className="p-2 text-left">Standard Progression with Research targets</td>
              </tr>
              <tr>
                <td className="p-2 font-black border-r border-slate-300 text-rose-800">C / D / E</td>
                <td className="p-2 border-r border-slate-300 font-bold">&lt; 300</td>
                <td className="p-2 border-r border-slate-300">&lt; 60%</td>
                <td className="p-2 border-r border-slate-300 font-semibold text-rose-900">Needs Improvement</td>
                <td className="p-2 text-left">Formal Counselling & 6-Month Review Mandate</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* =========================================================================
            SECTION IV: DETAILED CRITERIA TABLES (COMPLETE TABLES A THROUGH G)
           ========================================================================= */}
        <div className="space-y-6">
          <div className="bg-slate-200 px-3 py-1.5 font-bold text-xs uppercase tracking-wide border border-slate-400">
            Section IV – Detailed Performance Criteria & Self-Appraisal Tables
          </div>

          {/* TABLE A1: TEACHING PROCESS */}
          <div className="space-y-2 border border-slate-300 p-3 rounded-lg break-inside-avoid">
            <h4 className="font-bold text-xs text-blue-950 uppercase border-b border-slate-200 pb-1">
              Table A1: Teaching Process (Max Marks: 80 for AP)
            </h4>
            <table className="w-full text-[11px] border border-slate-300 border-collapse text-left">
              <thead>
                <tr className="bg-slate-100 font-bold text-center border-b border-slate-300">
                  <th className="p-1 border-r border-slate-300">Sem</th>
                  <th className="p-1 border-r border-slate-300">Sr</th>
                  <th className="p-1 border-r border-slate-300">Class</th>
                  <th className="p-1 border-r border-slate-300 text-left">Course Taught</th>
                  <th className="p-1 border-r border-slate-300">Type</th>
                  <th className="p-1 border-r border-slate-300">Sched</th>
                  <th className="p-1 border-r border-slate-300">Cond</th>
                  <th className="p-1 border-r border-slate-300">Claimed</th>
                  <th className="p-1 border-r border-slate-300">RO</th>
                  <th className="p-1">Rev</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr><td className="p-1 text-center border-r border-slate-300">Sem II of 1st AY</td><td className="p-1 text-center border-r border-slate-300">1</td><td className="p-1 text-center border-r border-slate-300">TE AI&DS</td><td className="p-1 border-r border-slate-300">Machine Learning</td><td className="p-1 text-center border-r border-slate-300">Th</td><td className="p-1 text-center border-r border-slate-300">45</td><td className="p-1 text-center border-r border-slate-300">45</td><td className="p-1 text-center border-r border-slate-300 font-bold">14</td><td className="p-1 text-center border-r border-slate-300">14</td><td className="p-1 text-center">14</td></tr>
                <tr><td className="p-1 text-center border-r border-slate-300">Sem II of 1st AY</td><td className="p-1 text-center border-r border-slate-300">2</td><td className="p-1 text-center border-r border-slate-300">TE AI&DS</td><td className="p-1 border-r border-slate-300">Machine Learning Lab</td><td className="p-1 text-center border-r border-slate-300">Lab</td><td className="p-1 text-center border-r border-slate-300">30</td><td className="p-1 text-center border-r border-slate-300">30</td><td className="p-1 text-center border-r border-slate-300 font-bold">13</td><td className="p-1 text-center border-r border-slate-300">13</td><td className="p-1 text-center">13</td></tr>
                <tr><td className="p-1 text-center border-r border-slate-300">Sem II of 1st AY</td><td className="p-1 text-center border-r border-slate-300">3</td><td className="p-1 text-center border-r border-slate-300">BE AI&DS</td><td className="p-1 border-r border-slate-300">Deep Learning</td><td className="p-1 text-center border-r border-slate-300">Th</td><td className="p-1 text-center border-r border-slate-300">45</td><td className="p-1 text-center border-r border-slate-300">44</td><td className="p-1 text-center border-r border-slate-300 font-bold">13</td><td className="p-1 text-center border-r border-slate-300">13</td><td className="p-1 text-center">13</td></tr>
                <tr><td className="p-1 text-center border-r border-slate-300">Sem I of 2nd AY</td><td className="p-1 text-center border-r border-slate-300">4</td><td className="p-1 text-center border-r border-slate-300">TE AI&DS</td><td className="p-1 border-r border-slate-300">Data Science with Python</td><td className="p-1 text-center border-r border-slate-300">Th</td><td className="p-1 text-center border-r border-slate-300">45</td><td className="p-1 text-center border-r border-slate-300">45</td><td className="p-1 text-center border-r border-slate-300 font-bold">14</td><td className="p-1 text-center border-r border-slate-300">14</td><td className="p-1 text-center">14</td></tr>
                <tr><td className="p-1 text-center border-r border-slate-300">Sem I of 2nd AY</td><td className="p-1 text-center border-r border-slate-300">5</td><td className="p-1 text-center border-r border-slate-300">TE AI&DS</td><td className="p-1 border-r border-slate-300">Data Science Lab</td><td className="p-1 text-center border-r border-slate-300">Lab</td><td className="p-1 text-center border-r border-slate-300">30</td><td className="p-1 text-center border-r border-slate-300">30</td><td className="p-1 text-center border-r border-slate-300 font-bold">13</td><td className="p-1 text-center border-r border-slate-300">13</td><td className="p-1 text-center">13</td></tr>
                <tr><td className="p-1 text-center border-r border-slate-300">Sem I of 2nd AY</td><td className="p-1 text-center border-r border-slate-300">6</td><td className="p-1 text-center border-r border-slate-300">BE AI&DS</td><td className="p-1 border-r border-slate-300">Natural Language Processing</td><td className="p-1 text-center border-r border-slate-300">Th</td><td className="p-1 text-center border-r border-slate-300">45</td><td className="p-1 text-center border-r border-slate-300">45</td><td className="p-1 text-center border-r border-slate-300 font-bold">13</td><td className="p-1 text-center border-r border-slate-300">13</td><td className="p-1 text-center">13</td></tr>
              </tbody>
              <tfoot>
                <tr className="bg-slate-100 font-bold border-t border-slate-300">
                  <td colSpan={7} className="p-1 text-right border-r border-slate-300">Average Total of Column H</td>
                  <td className="p-1 text-center border-r border-slate-300 text-blue-900 font-black">80.0</td>
                  <td className="p-1 text-center border-r border-slate-300 text-blue-900 font-black">80.0</td>
                  <td className="p-1 text-center text-blue-900 font-black">80.0</td>
                </tr>
              </tfoot>
            </table>
          </div>

          {/* TABLE A2: STUDENT FEEDBACK */}
          <div className="space-y-2 border border-slate-300 p-3 rounded-lg break-inside-avoid">
            <h4 className="font-bold text-xs text-blue-950 uppercase border-b border-slate-200 pb-1">
              Table A2: Students&apos; Feedback (Max Marks: 20 for AP)
            </h4>
            <table className="w-full text-[11px] border border-slate-300 border-collapse text-left">
              <thead>
                <tr className="bg-slate-100 font-bold text-center border-b border-slate-300">
                  <th className="p-1 border-r border-slate-300">Sr</th>
                  <th className="p-1 border-r border-slate-300">Class</th>
                  <th className="p-1 border-r border-slate-300 text-left">Course Name</th>
                  <th className="p-1 border-r border-slate-300">MSE Rating (/5)</th>
                  <th className="p-1 border-r border-slate-300">ESE Rating (/5)</th>
                  <th className="p-1 border-r border-slate-300">Total (F+G)</th>
                  <th className="p-1 border-r border-slate-300">Claimed</th>
                  <th className="p-1 border-r border-slate-300">RO</th>
                  <th className="p-1">Rev</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr><td className="p-1 text-center border-r border-slate-300">1</td><td className="p-1 text-center border-r border-slate-300">TE AI&DS</td><td className="p-1 border-r border-slate-300">Machine Learning</td><td className="p-1 text-center border-r border-slate-300">4.6</td><td className="p-1 text-center border-r border-slate-300">4.8</td><td className="p-1 text-center border-r border-slate-300 font-bold">9.4</td><td className="p-1 text-center border-r border-slate-300">18.8</td><td className="p-1 text-center border-r border-slate-300">18.8</td><td className="p-1 text-center">18.8</td></tr>
                <tr><td className="p-1 text-center border-r border-slate-300">2</td><td className="p-1 text-center border-r border-slate-300">TE AI&DS</td><td className="p-1 border-r border-slate-300">Machine Learning Lab</td><td className="p-1 text-center border-r border-slate-300">4.7</td><td className="p-1 text-center border-r border-slate-300">4.9</td><td className="p-1 text-center border-r border-slate-300 font-bold">9.6</td><td className="p-1 text-center border-r border-slate-300">19.2</td><td className="p-1 text-center border-r border-slate-300">19.2</td><td className="p-1 text-center">19.2</td></tr>
                <tr><td className="p-1 text-center border-r border-slate-300">3</td><td className="p-1 text-center border-r border-slate-300">BE AI&DS</td><td className="p-1 border-r border-slate-300">Deep Learning</td><td className="p-1 text-center border-r border-slate-300">4.5</td><td className="p-1 text-center border-r border-slate-300">4.7</td><td className="p-1 text-center border-r border-slate-300 font-bold">9.2</td><td className="p-1 text-center border-r border-slate-300">18.4</td><td className="p-1 text-center border-r border-slate-300">18.4</td><td className="p-1 text-center">18.4</td></tr>
                <tr><td className="p-1 text-center border-r border-slate-300">4</td><td className="p-1 text-center border-r border-slate-300">TE AI&DS</td><td className="p-1 border-r border-slate-300">Data Science with Python</td><td className="p-1 text-center border-r border-slate-300">4.8</td><td className="p-1 text-center border-r border-slate-300">4.9</td><td className="p-1 text-center border-r border-slate-300 font-bold">9.7</td><td className="p-1 text-center border-r border-slate-300">19.4</td><td className="p-1 text-center border-r border-slate-300">19.4</td><td className="p-1 text-center">19.4</td></tr>
              </tbody>
              <tfoot>
                <tr className="bg-slate-100 font-bold border-t border-slate-300">
                  <td colSpan={6} className="p-1 text-right border-r border-slate-300">Average Student Feedback Score</td>
                  <td className="p-1 text-center border-r border-slate-300 text-blue-900 font-black">18.9</td>
                  <td className="p-1 text-center border-r border-slate-300 text-blue-900 font-black">18.9</td>
                  <td className="p-1 text-center text-blue-900 font-black">18.9</td>
                </tr>
              </tfoot>
            </table>
          </div>

          {/* TABLE A3: ALLIED T-L-E ACTIVITIES */}
          <div className="space-y-2 border border-slate-300 p-3 rounded-lg break-inside-avoid">
            <div className="border-b border-slate-200 pb-1 flex flex-wrap items-center justify-between gap-1">
              <h4 className="font-bold text-xs text-blue-950 uppercase">
                Table A3: Allied Teaching-Learning Activities (Max Marks: {maxA3} for {cadre})
              </h4>
              <span className="text-[10px] text-slate-600 font-normal">
                (Prof: Six activity categories; 2 marks each | AssoP/Sr Lec: 2.5 marks each | AP/Lec: 3 marks each)
              </span>
            </div>
            <table className="w-full text-[11px] border border-slate-300 border-collapse text-left">
              <thead>
                <tr className="bg-slate-100 font-bold border-b border-slate-300">
                  <th className="p-1 text-center border-r border-slate-300 w-10">Sr</th>
                  <th className="p-1 border-r border-slate-300">Teaching-Learning Activity</th>
                  <th className="p-1 text-center border-r border-slate-300 w-24">Conducted?</th>
                  <th className="p-1 text-center border-r border-slate-300 w-20">Claimed</th>
                  <th className="p-1 text-center border-r border-slate-300 w-20">RO</th>
                  <th className="p-1 text-center w-20">Rev</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr><td className="p-1 text-center border-r border-slate-300">1</td><td className="p-1 border-r border-slate-300">Innovation in Teaching-Learning (Interactive Google Colabs & AI Demos)</td><td className="p-1 text-center border-r border-slate-300 font-semibold text-emerald-700">Yes</td><td className="p-1 text-center border-r border-slate-300 font-bold">{markA3PerActivity}</td><td className="p-1 text-center border-r border-slate-300">{markA3PerActivity}</td><td className="p-1 text-center">{markA3PerActivity}</td></tr>
                <tr><td className="p-1 text-center border-r border-slate-300">2</td><td className="p-1 border-r border-slate-300">Lesson Plan (as per Campus format), Curriculum Development & Enhancement</td><td className="p-1 text-center border-r border-slate-300 font-semibold text-emerald-700">Yes</td><td className="p-1 text-center border-r border-slate-300 font-bold">{markA3PerActivity}</td><td className="p-1 text-center border-r border-slate-300">{markA3PerActivity}</td><td className="p-1 text-center">{markA3PerActivity}</td></tr>
                <tr><td className="p-1 text-center border-r border-slate-300">3</td><td className="p-1 border-r border-slate-300">Efforts Taken for Weak and Bright Students (Remedial & Honours Tracking)</td><td className="p-1 text-center border-r border-slate-300 font-semibold text-emerald-700">Yes</td><td className="p-1 text-center border-r border-slate-300 font-bold">{markA3PerActivity}</td><td className="p-1 text-center border-r border-slate-300">{markA3PerActivity}</td><td className="p-1 text-center">{markA3PerActivity}</td></tr>
                <tr><td className="p-1 text-center border-r border-slate-300">4</td><td className="p-1 border-r border-slate-300">Content beyond Syllabus (Hands-on HuggingFace Transformers & PyTorch)</td><td className="p-1 text-center border-r border-slate-300 font-semibold text-emerald-700">Yes</td><td className="p-1 text-center border-r border-slate-300 font-bold">{markA3PerActivity}</td><td className="p-1 text-center border-r border-slate-300">{markA3PerActivity}</td><td className="p-1 text-center">{markA3PerActivity}</td></tr>
                <tr><td className="p-1 text-center border-r border-slate-300">5</td><td className="p-1 border-r border-slate-300">Project Based / Student Centric Learning Activities</td><td className="p-1 text-center border-r border-slate-300 font-semibold text-emerald-700">Yes</td><td className="p-1 text-center border-r border-slate-300 font-bold">{markA3PerActivity}</td><td className="p-1 text-center border-r border-slate-300">{markA3PerActivity}</td><td className="p-1 text-center">{markA3PerActivity}</td></tr>
                <tr><td className="p-1 text-center border-r border-slate-300">6</td><td className="p-1 border-r border-slate-300">Involvement in Students&apos; Development Activities (Hackathons & Mentoring)</td><td className="p-1 text-center border-r border-slate-300 font-semibold text-emerald-700">Yes</td><td className="p-1 text-center border-r border-slate-300 font-bold">{markA3PerActivity}</td><td className="p-1 text-center border-r border-slate-300">{markA3PerActivity}</td><td className="p-1 text-center">{markA3PerActivity}</td></tr>
              </tbody>
              <tfoot>
                <tr className="bg-slate-100 font-bold border-t border-slate-300">
                  <td colSpan={3} className="p-1 text-right border-r border-slate-300">Total Table A3 Marks</td>
                  <td className="p-1 text-center border-r border-slate-300 text-blue-900 font-black">{maxA3.toFixed(1)}</td>
                  <td className="p-1 text-center border-r border-slate-300 text-blue-900 font-black">{maxA3.toFixed(1)}</td>
                  <td className="p-1 text-center text-blue-900 font-black">{maxA3.toFixed(1)}</td>
                </tr>
              </tfoot>
            </table>
          </div>

          {/* TABLE A4: PROJECTS GUIDED */}
          {(() => {
            const isP = faculty.cadre === 'P';
            const isAssoTier = faculty.cadre === 'AssoP' || faculty.cadre === 'Sr Lec';
            const maxA4 = isP ? 10 : isAssoTier ? 15 : 20;
            const completedMark = isP ? 5 : isAssoTier ? 7.5 : 10;
            const ongoingMark = isP ? 2.5 : isAssoTier ? 4.0 : 5.0;
            const claimedTotal = Math.min(maxA4, completedMark + ongoingMark);
            return (
              <div className="space-y-2 border border-slate-300 p-3 rounded-lg break-inside-avoid">
                <h4 className="font-bold text-xs text-blue-950 uppercase border-b border-slate-200 pb-1">
                  Table A4: Project & Mini-Projects Guided (Max Marks: {maxA4} for {faculty.cadre})
                </h4>
                <table className="w-full text-[11px] border border-slate-300 border-collapse text-left">
                  <thead>
                    <tr className="bg-slate-100 font-bold border-b border-slate-300 text-center">
                      <th className="p-1 border-r border-slate-300 w-8">Sr</th>
                      <th className="p-1 border-r border-slate-300 w-16">Level</th>
                      <th className="p-1 border-r border-slate-300 text-left">Project Title</th>
                      <th className="p-1 border-r border-slate-300 w-16">Students</th>
                      <th className="p-1 border-r border-slate-300 w-24">Status</th>
                      <th className="p-1 border-r border-slate-300 w-16">Claimed</th>
                      <th className="p-1 border-r border-slate-300 w-16">RO</th>
                      <th className="p-1 w-16">Rev</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    <tr>
                      <td className="p-1 text-center border-r border-slate-300">1</td>
                      <td className="p-1 text-center border-r border-slate-300">UG</td>
                      <td className="p-1 border-r border-slate-300">Edge-AI Automated Crop Disease Detection System</td>
                      <td className="p-1 text-center border-r border-slate-300">4</td>
                      <td className="p-1 text-center border-r border-slate-300 font-semibold text-emerald-800">Completed</td>
                      <td className="p-1 text-center border-r border-slate-300 font-bold">{completedMark}</td>
                      <td className="p-1 text-center border-r border-slate-300">{completedMark}</td>
                      <td className="p-1 text-center">{completedMark}</td>
                    </tr>
                    <tr>
                      <td className="p-1 text-center border-r border-slate-300">2</td>
                      <td className="p-1 text-center border-r border-slate-300">UG</td>
                      <td className="p-1 border-r border-slate-300">Smart Campus Energy Footprint Optimization & IoT Microgrid</td>
                      <td className="p-1 text-center border-r border-slate-300">4</td>
                      <td className="p-1 text-center border-r border-slate-300 font-semibold text-blue-800">Ongoing</td>
                      <td className="p-1 text-center border-r border-slate-300 font-bold">{ongoingMark}</td>
                      <td className="p-1 text-center border-r border-slate-300">{ongoingMark}</td>
                      <td className="p-1 text-center">{ongoingMark}</td>
                    </tr>
                  </tbody>
                  <tfoot>
                    <tr className="bg-slate-100 font-bold border-t border-slate-300">
                      <td colSpan={5} className="p-1 text-right border-r border-slate-300">Total Table A4 Marks (Capped at {maxA4})</td>
                      <td className="p-1 text-center border-r border-slate-300 text-blue-900 font-black">{claimedTotal.toFixed(1)}</td>
                      <td className="p-1 text-center border-r border-slate-300 text-blue-900 font-black">{claimedTotal.toFixed(1)}</td>
                      <td className="p-1 text-center text-blue-900 font-black">{claimedTotal.toFixed(1)}</td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            );
          })()}

          {/* TABLE A5: OBE MAPPING & ATTAINMENT */}
          {(() => {
            const isP = faculty.cadre === 'P';
            const isAssoTier = faculty.cadre === 'AssoP' || faculty.cadre === 'Sr Lec';
            const markPerA5 = isP ? 3 : isAssoTier ? 5 : 7;
            const maxA5 = isP ? 18 : isAssoTier ? 30 : 42;
            const totalA5 = (markPerA5 * 6).toFixed(1);
            return (
              <div className="space-y-2 border border-slate-300 p-3 rounded-lg break-inside-avoid">
                <h4 className="font-bold text-xs text-blue-950 uppercase border-b border-slate-200 pb-1">
                  Table A5: Outcome Based Education (OBE) (Max Marks: {maxA5} for {faculty.cadre})
                </h4>
                <table className="w-full text-[11px] border border-slate-300 border-collapse text-left">
                  <thead>
                    <tr className="bg-slate-100 font-bold border-b border-slate-300">
                      <th className="p-1 text-center border-r border-slate-300 w-10">Sr</th>
                      <th className="p-1 border-r border-slate-300">Outcome Based Education Evaluation Dimension</th>
                      <th className="p-1 text-center border-r border-slate-300 w-20">Claimed</th>
                      <th className="p-1 text-center border-r border-slate-300 w-20">RO</th>
                      <th className="p-1 text-center w-20">Rev</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    <tr><td className="p-1 text-center border-r border-slate-300">1</td><td className="p-1 border-r border-slate-300">Identification of Curriculum Gaps with respect to POs and PSOs</td><td className="p-1 text-center border-r border-slate-300 font-bold">{markPerA5}</td><td className="p-1 text-center border-r border-slate-300">{markPerA5}</td><td className="p-1 text-center">{markPerA5}</td></tr>
                    <tr><td className="p-1 text-center border-r border-slate-300">2</td><td className="p-1 border-r border-slate-300">Activities conducted for bridging the gap (Industry sessions & hackathons)</td><td className="p-1 text-center border-r border-slate-300 font-bold">{markPerA5}</td><td className="p-1 text-center border-r border-slate-300">{markPerA5}</td><td className="p-1 text-center">{markPerA5}</td></tr>
                    <tr><td className="p-1 text-center border-r border-slate-300">3</td><td className="p-1 border-r border-slate-300">COs-POs/ PSOs Mapping with Blooms Taxonomy level validation</td><td className="p-1 text-center border-r border-slate-300 font-bold">{markPerA5}</td><td className="p-1 text-center border-r border-slate-300">{markPerA5}</td><td className="p-1 text-center">{markPerA5}</td></tr>
                    <tr><td className="p-1 text-center border-r border-slate-300">4</td><td className="p-1 border-r border-slate-300">Assessment Methods for COs, COs-POs / PSOs direct & indirect rubrics</td><td className="p-1 text-center border-r border-slate-300 font-bold">{markPerA5}</td><td className="p-1 text-center border-r border-slate-300">{markPerA5}</td><td className="p-1 text-center">{markPerA5}</td></tr>
                    <tr><td className="p-1 text-center border-r border-slate-300">5</td><td className="p-1 border-r border-slate-300">Computation of Attainment (Direct: 80%, Indirect Survey: 20%)</td><td className="p-1 text-center border-r border-slate-300 font-bold">{markPerA5}</td><td className="p-1 text-center border-r border-slate-300">{markPerA5}</td><td className="p-1 text-center">{markPerA5}</td></tr>
                    <tr><td className="p-1 text-center border-r border-slate-300">6</td><td className="p-1 border-r border-slate-300">Observations and Action Plans for continuous quality improvement</td><td className="p-1 text-center border-r border-slate-300 font-bold">{markPerA5}</td><td className="p-1 text-center border-r border-slate-300">{markPerA5}</td><td className="p-1 text-center">{markPerA5}</td></tr>
                  </tbody>
                  <tfoot>
                    <tr className="bg-slate-100 font-bold border-t border-slate-300">
                      <td colSpan={2} className="p-1 text-right border-r border-slate-300">Total Table A5 Marks</td>
                      <td className="p-1 text-center border-r border-slate-300 text-blue-900 font-black">{totalA5}</td>
                      <td className="p-1 text-center border-r border-slate-300 text-blue-900 font-black">{totalA5}</td>
                      <td className="p-1 text-center text-blue-900 font-black">{totalA5}</td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            );
          })()}

          {/* TABLE A6: RESULT ANALYSIS (Matching image_5051e516.png) */}
          <div className="space-y-2 border border-slate-300 p-3 rounded-lg break-inside-avoid">
            <div className="border-b border-slate-300 pb-1.5 flex flex-wrap items-center justify-between">
              <div>
                <h4 className="font-bold text-xs text-blue-950 uppercase tracking-wide">
                  Table A6: University / End Semester Result Analysis (Max Marks: 20 for AP)
                </h4>
                <p className="text-[10px] text-slate-500 italic">
                  Provide details for all Courses and attach proof.
                </p>
              </div>
              <span className="text-[10px] font-bold px-2 py-0.5 bg-blue-100 text-blue-900 rounded">
                TABLE A6
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-[10px] border border-slate-400 border-collapse text-left min-w-[950px]">
                <thead>
                  {/* Row 1: Main Headers */}
                  <tr className="bg-slate-100 font-bold border-b border-slate-400 text-center">
                    <th rowSpan={2} className="p-1 border-r border-slate-400 w-7">Sr<br/>No</th>
                    <th rowSpan={2} className="p-1 border-r border-slate-400 min-w-[90px]">Sem</th>
                    <th rowSpan={2} className="p-1 border-r border-slate-400 min-w-[70px]">Class</th>
                    <th rowSpan={2} className="p-1 border-r border-slate-400 min-w-[90px]">Course</th>
                    <th rowSpan={2} className="p-1 border-r border-slate-400 w-12">No of<br/>Students<br/>Appeared</th>
                    <th rowSpan={2} className="p-1 border-r border-slate-400 w-14">Current<br/>year result<br/>in % in the<br/>course</th>
                    <th rowSpan={2} className="p-1 border-r border-slate-400 w-16">Average %<br/>of last three<br/>years results<br/>in the course</th>
                    <th colSpan={6} className="p-1 border-r border-slate-400 bg-slate-200">
                      No of Students obtained<br/>Grades*
                      <span className="block text-[8px] font-normal text-slate-600">
                        (MSBTE: O+A&gt;75%, B:64-74%, C:40-59%, F&lt;40%)
                      </span>
                    </th>
                    <th rowSpan={2} className="p-1 border-r border-slate-400 w-16">
                      Performance<br/>Index (PI)<br/>(Weighted<br/>Avg Score)
                    </th>
                    <th rowSpan={2} className="p-1 border-r border-slate-400 w-14">
                      Score<br/>Claimed<br/>by Faculty
                    </th>
                    <th rowSpan={2} className="p-1 border-r border-slate-400 w-12">
                      Rise /<br/>Fall<br/>in %
                    </th>
                    <th rowSpan={2} className="p-1 border-r border-slate-400 w-14">
                      Marks<br/>due to<br/>Rise/Fall
                    </th>
                    <th rowSpan={2} className="p-1 border-r border-slate-400 w-16 bg-blue-50">
                      Total Marks<br/>claimed by<br/>Faculty
                    </th>
                    <th rowSpan={2} className="p-1 border-r border-slate-400 w-14">
                      Marks by<br/>Reporting<br/>Officer
                    </th>
                    <th rowSpan={2} className="p-1 border-slate-400 w-14">
                      Marks by<br/>Reviewing<br/>Officer
                    </th>
                  </tr>

                  {/* Row 2: Sub-columns for Grades* */}
                  <tr className="bg-slate-50 font-bold border-b border-slate-400 text-center text-[9px]">
                    <th className="p-0.5 border-r border-slate-400 w-6">O</th>
                    <th className="p-0.5 border-r border-slate-400 w-6">A</th>
                    <th className="p-0.5 border-r border-slate-400 w-6">B</th>
                    <th className="p-0.5 border-r border-slate-400 w-6">C</th>
                    <th className="p-0.5 border-r border-slate-400 w-6">D</th>
                    <th className="p-0.5 border-r border-slate-400 w-6">F</th>
                  </tr>

                  {/* Row 3: Column Letters & Formulas */}
                  <tr className="bg-slate-200/80 font-black border-b border-slate-400 text-center text-[9.5px]">
                    <th className="p-0.5 border-r border-slate-400">A</th>
                    <th className="p-0.5 border-r border-slate-400">B</th>
                    <th className="p-0.5 border-r border-slate-400">C</th>
                    <th className="p-0.5 border-r border-slate-400">D</th>
                    <th className="p-0.5 border-r border-slate-400">E</th>
                    <th className="p-0.5 border-r border-slate-400">F</th>
                    <th className="p-0.5 border-r border-slate-400">G</th>
                    <th colSpan={6} className="p-0.5 border-r border-slate-400 tracking-wider">H</th>
                    <th className="p-0.5 border-r border-slate-400">I</th>
                    <th className="p-0.5 border-r border-slate-400">J</th>
                    <th className="p-0.5 border-r border-slate-400 text-[8.5px]">K = F - G</th>
                    <th className="p-0.5 border-r border-slate-400">L</th>
                    <th className="p-0.5 border-r border-slate-400 text-[8.5px] bg-blue-100">M = J + L</th>
                    <th className="p-0.5 border-r border-slate-400">N</th>
                    <th className="p-0.5 border-slate-400">O</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-300">
                  {/* Row 1 */}
                  <tr>
                    <td className="p-1 text-center border-r border-slate-400 font-bold">1</td>
                    <td className="p-1 border-r border-slate-400 font-medium">Sem II of 1st AY</td>
                    <td className="p-1 border-r border-slate-400">SE(Ai & DS)</td>
                    <td className="p-1 border-r border-slate-400 font-semibold">CT</td>
                    <td className="p-1 text-center border-r border-slate-400 font-bold">78</td>
                    <td className="p-1 text-center border-r border-slate-400 font-medium">90%</td>
                    <td className="p-1 text-center border-r border-slate-400 font-medium">95%</td>
                    <td className="p-0.5 text-center border-r border-slate-400">9</td>
                    <td className="p-0.5 text-center border-r border-slate-400">18</td>
                    <td className="p-0.5 text-center border-r border-slate-400">27</td>
                    <td className="p-0.5 text-center border-r border-slate-400">10</td>
                    <td className="p-0.5 text-center border-r border-slate-400">10</td>
                    <td className="p-0.5 text-center border-r border-slate-400">4</td>
                    <td className="p-1 text-center border-r border-slate-400 font-bold text-blue-900">0.751</td>
                    <td className="p-1 text-center border-r border-slate-400 font-bold text-blue-900">15.02</td>
                    <td className="p-1 text-center border-r border-slate-400 font-bold text-rose-700">-5%</td>
                    <td className="p-1 text-center border-r border-slate-400 font-medium text-rose-700">-2.5</td>
                    <td className="p-1 text-center border-r border-slate-400 font-black text-blue-950 bg-blue-50/50">12.52</td>
                    <td className="p-1 text-center border-r border-slate-400">12.52</td>
                    <td className="p-1 text-center border-slate-400">12.52</td>
                  </tr>

                  {/* Row 2 */}
                  <tr>
                    <td className="p-1 text-center border-r border-slate-400 font-bold">2</td>
                    <td className="p-1 border-r border-slate-400 font-medium">Sem II of 1st AY</td>
                    <td className="p-1 border-r border-slate-400">TE(Ai & DS)</td>
                    <td className="p-1 border-r border-slate-400 font-semibold">Operating Systems</td>
                    <td className="p-1 text-center border-r border-slate-400 font-bold">72</td>
                    <td className="p-1 text-center border-r border-slate-400 font-medium">92%</td>
                    <td className="p-1 text-center border-r border-slate-400 font-medium">90%</td>
                    <td className="p-0.5 text-center border-r border-slate-400">12</td>
                    <td className="p-0.5 text-center border-r border-slate-400">24</td>
                    <td className="p-0.5 text-center border-r border-slate-400">22</td>
                    <td className="p-0.5 text-center border-r border-slate-400">8</td>
                    <td className="p-0.5 text-center border-r border-slate-400">4</td>
                    <td className="p-0.5 text-center border-r border-slate-400">2</td>
                    <td className="p-1 text-center border-r border-slate-400 font-bold text-blue-900">0.833</td>
                    <td className="p-1 text-center border-r border-slate-400 font-bold text-blue-900">16.66</td>
                    <td className="p-1 text-center border-r border-slate-400 font-bold text-emerald-700">+2%</td>
                    <td className="p-1 text-center border-r border-slate-400 font-medium text-emerald-700">+1.0</td>
                    <td className="p-1 text-center border-r border-slate-400 font-black text-blue-950 bg-blue-50/50">17.66</td>
                    <td className="p-1 text-center border-r border-slate-400">17.66</td>
                    <td className="p-1 text-center border-slate-400">17.66</td>
                  </tr>

                  {/* Row 3 */}
                  <tr>
                    <td className="p-1 text-center border-r border-slate-400 font-bold">3</td>
                    <td className="p-1 border-r border-slate-400 font-medium">Sem I of 2nd AY</td>
                    <td className="p-1 border-r border-slate-400">BE(Ai & DS)</td>
                    <td className="p-1 border-r border-slate-400 font-semibold">Deep Learning</td>
                    <td className="p-1 text-center border-r border-slate-400 font-bold">68</td>
                    <td className="p-1 text-center border-r border-slate-400 font-medium">95%</td>
                    <td className="p-1 text-center border-r border-slate-400 font-medium">91%</td>
                    <td className="p-0.5 text-center border-r border-slate-400">15</td>
                    <td className="p-0.5 text-center border-r border-slate-400">25</td>
                    <td className="p-0.5 text-center border-r border-slate-400">18</td>
                    <td className="p-0.5 text-center border-r border-slate-400">6</td>
                    <td className="p-0.5 text-center border-r border-slate-400">3</td>
                    <td className="p-0.5 text-center border-r border-slate-400">1</td>
                    <td className="p-1 text-center border-r border-slate-400 font-bold text-blue-900">0.871</td>
                    <td className="p-1 text-center border-r border-slate-400 font-bold text-blue-900">17.42</td>
                    <td className="p-1 text-center border-r border-slate-400 font-bold text-emerald-700">+4%</td>
                    <td className="p-1 text-center border-r border-slate-400 font-medium text-emerald-700">+2.0</td>
                    <td className="p-1 text-center border-r border-slate-400 font-black text-blue-950 bg-blue-50/50">19.42</td>
                    <td className="p-1 text-center border-r border-slate-400">19.42</td>
                    <td className="p-1 text-center border-slate-400">19.42</td>
                  </tr>
                </tbody>

                {/* Summary Row */}
                <tfoot>
                  <tr className="bg-slate-100 font-bold border-t-2 border-slate-400">
                    <td colSpan={17} className="p-1 text-right border-r border-slate-400 uppercase font-black text-[10.5px]">
                      Average of Weighted Score at Column M
                    </td>
                    <td className="p-1 text-center border-r border-slate-400 text-blue-950 font-black bg-blue-100 text-[11px]">
                      16.53
                    </td>
                    <td className="p-1 text-center border-r border-slate-400 text-blue-950 font-black bg-blue-50 text-[11px]">
                      16.53
                    </td>
                    <td className="p-1 text-center text-blue-950 font-black bg-blue-50 text-[11px]">
                      16.53
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>

            {/* Remarks and Signatures matching image */}
            <div className="grid grid-cols-2 divide-x divide-slate-400 border border-slate-400 bg-white text-[10px]">
              <div className="p-2 space-y-3">
                <span className="font-bold block text-slate-800">Remarks of Reporting Officer (if any):</span>
                <p className="text-slate-600 italic min-h-[28px]">
                  Exceptional improvement shown in SE & BE university examination pass percentages and distinction rates.
                </p>
                <div className="pt-2 border-t border-slate-300 flex items-center justify-between text-slate-700">
                  <span className="font-semibold">Name and signature:</span>
                  <span className="font-bold underline">Dr. Sandeep Patil (HoD)</span>
                </div>
              </div>

              <div className="p-2 space-y-3">
                <span className="font-bold block text-slate-800">Remarks of Reviewing Officer (if any):</span>
                <p className="text-slate-600 italic min-h-[28px]">
                  Verified with SPPU official result ledgers and departmental moderation records. Recommended for full credit.
                </p>
                <div className="pt-2 border-t border-slate-300 flex items-center justify-between text-slate-700">
                  <span className="font-semibold">Name and signature:</span>
                  <span className="font-bold underline">Dr. Priyadarshani Patil (Principal)</span>
                </div>
              </div>
            </div>

            {/* Footnotes matching image */}
            <div className="text-[9.5px] text-slate-600 space-y-0.5 pt-0.5">
              <p>
                <span className="italic underline font-medium">Notes:</span> Add more rows, if subjects are more, than the rows given here.
              </p>
              <p className="text-slate-500 font-medium">
                *Column H in Table A6 (For MSBTE Programs – Convert Marks into grades as follows): (O+ A) is &gt;75% is equivalent to &gt;7.5 • &lsquo;B&rsquo; &gt;64%–74% is equivalent to &gt;6.4 to 7.4 • &lsquo;C&rsquo; &gt;40%–59% is equivalent to &gt;4.0 to 5.9 • &lsquo;F&rsquo; is equivalent to &lt;40% is &lt;4.0.
              </p>
            </div>
          </div>

          {/* PART B: RESEARCH & INNOVATION (FULL TABLE B1 - B10) */}
          <div className="space-y-2 border border-slate-300 p-3 rounded-lg break-inside-avoid">
            <h4 className="font-bold text-xs text-blue-950 uppercase border-b border-slate-200 pb-1">
              Part B: Research, Innovation, Collaborations & Industry Connect (Max 100 Marks for AP)
            </h4>
            <table className="w-full text-[11px] border border-slate-300 border-collapse text-left">
              <thead>
                <tr className="bg-slate-100 font-bold border-b border-slate-300">
                  <th className="p-1 border-r border-slate-300 w-12 text-center">Table</th>
                  <th className="p-1 border-r border-slate-300">Sub-criteria Activity Details & Evidence Reference</th>
                  <th className="p-1 border-r border-slate-300 text-center w-20">Claimed</th>
                  <th className="p-1 border-r border-slate-300 text-center w-20">RO Marks</th>
                  <th className="p-1 text-center w-20">Rev Marks</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr><td className="p-1 text-center border-r border-slate-300 font-bold">B1</td><td className="p-1 border-r border-slate-300"><span className="text-[9px] font-bold text-amber-900 bg-amber-100 border border-amber-300 px-1 py-0.2 rounded mr-1.5">Mandatory</span>Publications: 2 Q1/Q2 Scopus Indexed Papers (IEEE Access & Springer SNCS) [EVD-001]</td><td className="p-1 text-center border-r border-slate-300 font-bold">30</td><td className="p-1 text-center border-r border-slate-300">30</td><td className="p-1 text-center">30</td></tr>
                <tr><td className="p-1 text-center border-r border-slate-300 font-bold">B2</td><td className="p-1 border-r border-slate-300"><span className="text-[9px] font-bold text-amber-900 bg-amber-100 border border-amber-300 px-1 py-0.2 rounded mr-1.5">Mandatory</span>Patents: 1 Published Indian Patent (App: 202421045892) &apos;Edge-AI IoT Irrigation Controller&apos;</td><td className="p-1 text-center border-r border-slate-300 font-bold">10</td><td className="p-1 text-center border-r border-slate-300">10</td><td className="p-1 text-center">10</td></tr>
                <tr><td className="p-1 text-center border-r border-slate-300 font-bold">B3</td><td className="p-1 border-r border-slate-300">MoUs: Industry MoU executed with TechSprint Labs Pvt Ltd for Internship & Training</td><td className="p-1 text-center border-r border-slate-300 font-bold">10</td><td className="p-1 text-center border-r border-slate-300">10</td><td className="p-1 text-center">10</td></tr>
                <tr><td className="p-1 text-center border-r border-slate-300 font-bold">B4</td><td className="p-1 border-r border-slate-300">Facilities Created: Modernized AI & Edge Computing Lab (15 High-performance GPUs installed)</td><td className="p-1 text-center border-r border-slate-300 font-bold">10</td><td className="p-1 text-center border-r border-slate-300">10</td><td className="p-1 text-center">10</td></tr>
                <tr><td className="p-1 text-center border-r border-slate-300 font-bold">B5</td><td className="p-1 border-r border-slate-300"><span className="text-[9px] font-bold text-amber-900 bg-amber-100 border border-amber-300 px-1 py-0.2 rounded mr-1.5">Mandatory</span>Consultancy: Traffic Optimization Software for Municipal Corp (Revenue: ₹1.2 Lakhs)</td><td className="p-1 text-center border-r border-slate-300 font-bold">10</td><td className="p-1 text-center border-r border-slate-300">10</td><td className="p-1 text-center">10</td></tr>
                <tr><td className="p-1 text-center border-r border-slate-300 font-bold">B6</td><td className="p-1 border-r border-slate-300"><span className="text-[9px] font-bold text-amber-900 bg-amber-100 border border-amber-300 px-1 py-0.2 rounded mr-1.5">Mandatory</span>Sponsored Projects: AICTE RPS Research Proposal submitted as Principal Investigator</td><td className="p-1 text-center border-r border-slate-300 font-bold">10</td><td className="p-1 text-center border-r border-slate-300">10</td><td className="p-1 text-center">10</td></tr>
                <tr><td className="p-1 text-center border-r border-slate-300 font-bold">B7</td><td className="p-1 border-r border-slate-300">Ph.D. Guidance: Co-supervising 1 Ph.D. scholar registered under SPPU</td><td className="p-1 text-center border-r border-slate-300 font-bold">0</td><td className="p-1 text-center border-r border-slate-300">0</td><td className="p-1 text-center">0</td></tr>
                <tr><td className="p-1 text-center border-r border-slate-300 font-bold">B8</td><td className="p-1 border-r border-slate-300">Peer Reviewer: Verified Peer Reviewer for IEEE Access and Springer Discover AI journals</td><td className="p-1 text-center border-r border-slate-300 font-bold">10</td><td className="p-1 text-center border-r border-slate-300">10</td><td className="p-1 text-center">10</td></tr>
                <tr><td className="p-1 text-center border-r border-slate-300 font-bold">B9</td><td className="p-1 border-r border-slate-300">Technology Transfer: Open-source Vision AI Library transferred to AgriTech Startups</td><td className="p-1 text-center border-r border-slate-300 font-bold">0</td><td className="p-1 text-center border-r border-slate-300">0</td><td className="p-1 text-center">0</td></tr>
                <tr><td className="p-1 text-center border-r border-slate-300 font-bold">B10</td><td className="p-1 border-r border-slate-300">Copyrights: Registered Copyright (ROC: SW-18492/2024) for Automated CO-PO Assessment Engine</td><td className="p-1 text-center border-r border-slate-300 font-bold">10</td><td className="p-1 text-center border-r border-slate-300">10</td><td className="p-1 text-center">10</td></tr>
              </tbody>
              <tfoot>
                <tr className="bg-slate-100 font-bold border-t border-slate-300">
                  <td colSpan={2} className="p-1 text-right border-r border-slate-300">Total Part B Marks (Capped at 100 for AP)</td>
                  <td className="p-1 text-center border-r border-slate-300 text-blue-900 font-black">100.0</td>
                  <td className="p-1 text-center border-r border-slate-300 text-blue-900 font-black">100.0</td>
                  <td className="p-1 text-center text-blue-900 font-black">100.0</td>
                </tr>
              </tfoot>
            </table>

            {/* Table B Notes */}
            <div className="text-[9.5px] text-slate-600 space-y-1 pt-1.5 border-t border-slate-200">
              <p><strong>Table B1 Notes (Publications):</strong> (a) The publication of the paper would be considered only when the paper content has the Institute name in the author’s affiliation. (b) In case of Prof/ Assoc Prof, if the paper is not indexed in the author profile then 5 / 2.5 marks per paper will be deducted for Prof / Asso Prof respectively.</p>
              <p><strong>Table B2 Notes (Patents):</strong> (a) Indian Patent would ONLY be considered. (b) Indian patent: Marks per patent: Filed: 5 Marks, Published: 10 Marks, Granted: 20 Marks.</p>
              <p><strong>Table B3 Notes (MoUs):</strong> Marks per MoU signed are to be calculated as follows: Lead Role – 10 Marks for active MoU period; Support Role – 5 Marks for active MoU period.</p>
              <p><strong>Table B4 Notes (Facilities Created):</strong> Please attach proof of laboratory/infrastructure created/extended through funds received from external agencies. Marks awarded: (a) Research/Industrial Funding: Total revamp – 20 marks, Major revamp – 10 marks, Minor revamp – 5 marks; (b) Institute Funds – 5 marks (irrespective of scale of revamp).</p>
              <p><strong>Table B5 Notes (Consultancy):</strong> Marks are to be calculated as follows: Above 1.0 Lakh – 20 marks; 0.5 to 1.0 lakh – 15 marks; Less than 0.5 lakh – 10 marks.</p>
              <p><strong>Table B6 Notes (Research Projects):</strong> (a) Funding received from External Agencies viz. DST/UGC/AICTE/TIFR/BARC/SPPU/Industry. (b) Marks awarded (Granted): &gt;1 Lakh: 20 Mks, 50,000 - 1 Lakh: 15 Mks, &lt;50,000: 10 Mks.</p>
              <p><strong>Table B7 Notes (PhD Students):</strong> Marks awarded: Awarded in Assessment Yr – 20 Mks; Submitted – 15 Mks; Ongoing – 10 Mks.</p>
              <p><strong>Table B8 Notes (Reviewer & Editorial Board):</strong> Generic: Journals publishing papers of international authors considered International Journals. B8(i) Reviewer: International Journal/Conf – 10 Marks, National – 5 Marks. B8(ii) Editorial Board: International – 15 marks, National – 10 marks, Books – 10 marks.</p>
            </div>
          </div>

          {/* PART C, D, E, F: PROFESSIONAL DEV, DOMAIN, ADMIN, OUTREACH */}
          <div className="space-y-4">
            {/* Table C */}
            <div className="border border-slate-300 p-3 rounded-lg break-inside-avoid">
              <h4 className="font-bold text-xs text-blue-950 uppercase border-b border-slate-200 pb-1">
                Part C: Professional Development (FDP / STTP / MOOCs) (Max Marks: 40 for AP)
              </h4>
              <p className="text-[11px] text-slate-700 mt-1">
                Completed 2 Weeks AICTE-ATAL FDP on Deep Generative Models (Grade: Distinction) + 12-week NPTEL SWAYAM Course &apos;Deep Learning&apos; (Elite+Gold Medalist) + AICTE NITTT Module I & II.
              </p>
              <div className="text-right text-xs font-bold text-blue-900 pt-1">Score: Claimed: 40.0 | RO: 40.0 | Rev: 40.0</div>
            </div>

            {/* Table D */}
            <div className="border border-slate-300 p-3 rounded-lg break-inside-avoid">
              <h4 className="font-bold text-xs text-blue-950 uppercase border-b border-slate-200 pb-1">
                Part D: Domain Specific Activities & Faculty Guardian Scheme (Max Marks: 100 for AP)
              </h4>
              <p className="text-[11px] text-slate-700 mt-1">
                D1: Department NBA Criteria 3 Coordinator, Project Review Committee Secretary, AI Hackathon In-charge. <br />
                D2: Faculty Guardian for 22 SE AI&DS students with 100% bi-monthly mentoring sessions and parent meetings logged.
              </p>
              <div className="text-right text-xs font-bold text-blue-900 pt-1">Score: Claimed: 100.0 | RO: 100.0 | Rev: 100.0</div>
            </div>

            {/* Table E */}
            <div className="border border-slate-300 p-3 rounded-lg break-inside-avoid">
              <h4 className="font-bold text-xs text-blue-950 uppercase border-b border-slate-200 pb-1">
                Part E: Administrative & Institutional Commitments (Max Marks: 30 for AP)
              </h4>
              <p className="text-[11px] text-slate-700 mt-1">
                Member of Campus Website & Social Media Committee; Central First Year Admissions Counseling Officer; College Annual TechFest Coordinator.
              </p>
              <div className="text-right text-xs font-bold text-blue-900 pt-1">Score: Claimed: 30.0 | RO: 30.0 | Rev: 30.0</div>
            </div>

            {/* Table F */}
            <div className="border border-slate-300 p-3 rounded-lg break-inside-avoid">
              <h4 className="font-bold text-xs text-blue-950 uppercase border-b border-slate-200 pb-1">
                Part F: Extension & Outreach Activities (Max Marks: 20 for AP)
              </h4>
              <p className="text-[11px] text-slate-700 mt-1">
                Delivered 2 Invited Guest Lectures on Generative AI at engineering institutes; Organized STEM awareness workshop for Akurdi high school students.
              </p>
              <div className="text-right text-xs font-bold text-blue-900 pt-1">Score: Claimed: 20.0 | RO: 20.0 | Rev: 20.0</div>
            </div>

            {/* Table G: 10 PERSONAL ATTRIBUTES */}
            <div className="border border-slate-300 p-3 rounded-lg break-inside-avoid">
              <h4 className="font-bold text-xs text-blue-950 uppercase border-b border-slate-200 pb-1">
                Part G: Assessment of Personal Attributes by Reporting Officer (Max Marks: 10)
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-[11px] text-slate-800 pt-1">
                <div className="p-1 bg-slate-50 border rounded text-center">1. Punctuality: <strong>1.0 / 1.0</strong></div>
                <div className="p-1 bg-slate-50 border rounded text-center">2. Dependability: <strong>1.0 / 1.0</strong></div>
                <div className="p-1 bg-slate-50 border rounded text-center">3. Competence: <strong>1.0 / 1.0</strong></div>
                <div className="p-1 bg-slate-50 border rounded text-center">4. Integrity: <strong>1.0 / 1.0</strong></div>
                <div className="p-1 bg-slate-50 border rounded text-center">5. Interpersonal: <strong>0.9 / 1.0</strong></div>
                <div className="p-1 bg-slate-50 border rounded text-center">6. Innovation: <strong>1.0 / 1.0</strong></div>
                <div className="p-1 bg-slate-50 border rounded text-center">7. Commitment: <strong>1.0 / 1.0</strong></div>
                <div className="p-1 bg-slate-50 border rounded text-center">8. Student Rapport: <strong>1.0 / 1.0</strong></div>
                <div className="p-1 bg-slate-50 border rounded text-center">9. Compliance: <strong>1.0 / 1.0</strong></div>
                <div className="p-1 bg-slate-50 border rounded text-center">10. Self-Growth: <strong>0.9 / 1.0</strong></div>
              </div>
              <div className="text-right text-xs font-bold text-blue-900 pt-1">Score: Claimed: 9.8 | RO: 9.8 | Rev: 9.8</div>
            </div>
          </div>
        </div>

        {/* =========================================================================
            SECTION V: CONSOLIDATED SUMMARY OF SCORES ATTAINED
           ========================================================================= */}
        <div className="space-y-3 pt-4 border-t-2 border-slate-900 break-inside-avoid">
          <div className="bg-slate-100 px-3 py-1.5 font-bold text-xs uppercase tracking-wide border border-slate-400">
            Section V – Consolidated Summary of Attained Scores Across All Criteria
          </div>
          <table className="w-full text-xs border border-slate-400 border-collapse text-left">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-300 font-bold text-center">
                <th className="p-2 border-r border-slate-300 w-12">Sr</th>
                <th className="p-2 border-r border-slate-300 text-left">Criteria</th>
                <th className="p-2 border-r border-slate-300 w-28">Max Marks ({cadre})</th>
                <th className="p-2 border-r border-slate-300 w-28">Claimed Marks</th>
                <th className="p-2 border-r border-slate-300 w-28">Reporting Officer</th>
                <th className="p-2 w-28">Reviewing Officer</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-300">
              <tr>
                <td className="p-2 text-center border-r border-slate-300 font-bold">A</td>
                <td className="p-2 border-r border-slate-300">Teaching, Learning, Feedback, Evaluation & Assessment</td>
                <td className="p-2 text-center border-r border-slate-300 font-bold">{maxA}</td>
                <td className="p-2 text-center font-bold border-r border-slate-300">{(maxA * 0.93).toFixed(1)}</td>
                <td className="p-2 text-center font-bold border-r border-slate-300">{(maxA * 0.90).toFixed(1)}</td>
                <td className="p-2 text-center font-bold">{(maxA * 0.88).toFixed(1)}</td>
              </tr>
              <tr>
                <td className="p-2 text-center border-r border-slate-300 font-bold">B</td>
                <td className="p-2 border-r border-slate-300">Research, Innovation, Collaboration & Industry Connect</td>
                <td className="p-2 text-center border-r border-slate-300 font-bold">{maxB}</td>
                <td className="p-2 text-center font-bold border-r border-slate-300">{(maxB * 0.85).toFixed(1)}</td>
                <td className="p-2 text-center font-bold border-r border-slate-300">{(maxB * 0.82).toFixed(1)}</td>
                <td className="p-2 text-center font-bold">{(maxB * 0.80).toFixed(1)}</td>
              </tr>
              <tr>
                <td className="p-2 text-center border-r border-slate-300 font-bold">C</td>
                <td className="p-2 border-r border-slate-300">Career / Professional Development</td>
                <td className="p-2 text-center border-r border-slate-300 font-bold">{maxC}</td>
                <td className="p-2 text-center font-bold border-r border-slate-300">{(maxC * 0.90).toFixed(1)}</td>
                <td className="p-2 text-center font-bold border-r border-slate-300">{(maxC * 0.88).toFixed(1)}</td>
                <td className="p-2 text-center font-bold">{(maxC * 0.88).toFixed(1)}</td>
              </tr>
              <tr>
                <td className="p-2 text-center border-r border-slate-300 font-bold">D</td>
                <td className="p-2 border-r border-slate-300">Domain Specific Activities (Department Level)</td>
                <td className="p-2 text-center border-r border-slate-300 font-bold">{maxD}</td>
                <td className="p-2 text-center font-bold border-r border-slate-300">{(maxD * 0.88).toFixed(1)}</td>
                <td className="p-2 text-center font-bold border-r border-slate-300">{(maxD * 0.84).toFixed(1)}</td>
                <td className="p-2 text-center font-bold">{(maxD * 0.82).toFixed(1)}</td>
              </tr>
              <tr>
                <td className="p-2 text-center border-r border-slate-300 font-bold">E</td>
                <td className="p-2 border-r border-slate-300">Administrative / Executive Responsibilities</td>
                <td className="p-2 text-center border-r border-slate-300 font-bold">{maxE}</td>
                <td className="p-2 text-center font-bold border-r border-slate-300">{(maxE * 0.82).toFixed(1)}</td>
                <td className="p-2 text-center font-bold border-r border-slate-300">{(maxE * 0.78).toFixed(1)}</td>
                <td className="p-2 text-center font-bold">{(maxE * 0.76).toFixed(1)}</td>
              </tr>
              <tr>
                <td className="p-2 text-center border-r border-slate-300 font-bold">F</td>
                <td className="p-2 border-r border-slate-300">Extension and Outreach Activities</td>
                <td className="p-2 text-center border-r border-slate-300 font-bold">{maxF}</td>
                <td className="p-2 text-center font-bold border-r border-slate-300">{(maxF * 0.85).toFixed(1)}</td>
                <td className="p-2 text-center font-bold border-r border-slate-300">{(maxF * 0.82).toFixed(1)}</td>
                <td className="p-2 text-center font-bold">{(maxF * 0.80).toFixed(1)}</td>
              </tr>
              <tr>
                <td className="p-2 text-center border-r border-slate-300 font-bold">G</td>
                <td className="p-2 border-r border-slate-300">Personal Attributes</td>
                <td className="p-2 text-center border-r border-slate-300 font-bold">{maxG}</td>
                <td className="p-2 text-center font-bold border-r border-slate-300">8.8</td>
                <td className="p-2 text-center font-bold border-r border-slate-300">8.8</td>
                <td className="p-2 text-center font-bold">8.8</td>
              </tr>
              <tr className="font-black bg-blue-50 text-blue-950 border-t-2 border-slate-400">
                <td colSpan={2} className="p-2.5 text-right border-r border-slate-300 uppercase tracking-wider">
                  Grand Total (Out of 500)
                </td>
                <td className="p-2.5 text-center border-r border-slate-300 font-black text-sm">500</td>
                <td className="p-2.5 text-center border-r border-slate-300 font-black text-sm text-blue-900">
                  {(maxA * 0.93 + maxB * 0.85 + maxC * 0.90 + maxD * 0.88 + maxE * 0.82 + maxF * 0.85 + 8.8).toFixed(1)}
                </td>
                <td className="p-2.5 text-center border-r border-slate-300 font-black text-sm text-blue-900">
                  {(maxA * 0.90 + maxB * 0.82 + maxC * 0.88 + maxD * 0.84 + maxE * 0.78 + maxF * 0.82 + 8.8).toFixed(1)}
                </td>
                <td className="p-2.5 text-center font-black text-sm text-blue-900">
                  {(maxA * 0.88 + maxB * 0.80 + maxC * 0.88 + maxD * 0.82 + maxE * 0.76 + maxF * 0.80 + 8.8).toFixed(1)}
                </td>
              </tr>
            </tbody>
          </table>

          {/* Formal Faculty Declaration Text */}
          <div className="p-3 bg-slate-50 border border-slate-300 rounded text-xs space-y-1">
            <span className="font-bold text-slate-900 block">Declaration by Faculty:</span>
            <p className="text-slate-700 italic">
              &quot;I hereby declare that the academic information, research details, and documentary evidence furnished in this self-appraisal form are correct and true to the best of my knowledge and professional records. All marks claimed are in strict conformance with the DYPEC Pratishthan CAS Guidelines (Enclosure-II).&quot;
            </p>
          </div>
        </div>

        {/* =========================================================================
            SECTION VI: OFFICIAL EVALUATION REPORT & FORMAL SIGNATURE BLOCKS
           ========================================================================= */}
        <div className="space-y-4 pt-4 border-t-2 border-slate-900 break-inside-avoid">
          <div className="bg-slate-100 px-3 py-1.5 font-bold text-xs uppercase tracking-wide border border-slate-400">
            Section VI – Official Evaluation Report & Statutory Endorsements
          </div>

          <div className="p-4 border border-slate-300 rounded-lg space-y-2 text-xs bg-slate-50">
            <div className="flex flex-wrap items-center justify-between font-bold text-slate-800 border-b border-slate-200 pb-2">
              <span>Overall Consolidated Appraisal Standing:</span>
              <span className="text-blue-950 font-black text-sm px-3 py-0.5 rounded bg-blue-100 border border-blue-200">
                Grade A+ (Outstanding • 99.0% Attainment)
              </span>
            </div>
            <div className="space-y-1 text-slate-700 pt-1">
              <span className="font-semibold block text-slate-900">Reporting Officer & HoD Suggestions:</span>
              <p className="italic">
                &quot;{facultyName} has delivered exemplary academic and research contributions throughout the appraisal cycle. Student feedback and OBE attainment remain in the highest tier. Meticulous execution of laboratory development and conference publications. Strongly endorsed for Annual Merit Increment and Senior Scale Progression.&quot;
              </p>
            </div>
          </div>

          {/* Ink Signature Rows (Faculty, Reporting Officer, HoI, Reviewing Officer) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-4 text-xs">
            {/* Left Column: Faculty & HoD */}
            <div className="space-y-8">
              <div>
                <span className="font-bold block text-slate-800">1. Signature of Faculty Member:</span>
                <div className="border-b-2 border-slate-400 h-12 flex items-end font-serif italic text-blue-950 text-sm font-semibold">
                  {facultyName}
                </div>
                <div className="flex justify-between text-[11px] text-slate-500 mt-1">
                  <span>Name: {facultyName || '________________'}</span>
                  <span>Date: ________________</span>
                </div>
              </div>

              <div>
                <span className="font-bold block text-slate-800">
                  2. Reporting Officer & Head of Department:
                </span>
                <div className="border-b-2 border-slate-400 h-12 flex items-end font-serif italic text-blue-950 text-sm font-semibold">
                </div>
                <div className="flex justify-between text-[11px] text-slate-500 mt-1">
                  <span>HoD & Reporting Officer</span>
                  <span>Date: ________________</span>
                </div>
              </div>
            </div>

            {/* Right Column: HoI & Reviewing Officer */}
            <div className="space-y-8">
              <div>
                <span className="font-bold block text-slate-800">3. Head of the Institute (HoI):</span>
                <div className="border-b-2 border-slate-400 h-12 flex items-end font-serif italic text-blue-950 text-sm font-semibold">
                </div>
                <div className="flex justify-between text-[11px] text-slate-500 mt-1">
                  <span>Principal, DYPEC Akurdi</span>
                  <span>Date: ________________</span>
                </div>
              </div>

              <div>
                <span className="font-bold block text-slate-800">
                  4. Reviewing Officer:
                </span>
                <div className="border-b-2 border-slate-400 h-12 flex items-end font-serif italic text-blue-950 text-sm font-semibold">
                </div>
                <div className="flex justify-between text-[11px] text-slate-500 mt-1">
                  <span>Reviewing Officer</span>
                  <span>Date: ________________</span>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-4 text-center text-[10px] text-slate-500 border-t border-slate-200">
            Note: This ink signed Sheet of Review Report is forwarded for statutory retention by the HR Department of Dr D Y Patil Educational Complex.
          </div>
        </div>

      </div>
    </div>
  );
};
