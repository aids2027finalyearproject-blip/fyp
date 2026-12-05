import React from 'react';
import { FileDown, Loader2, Printer, X, Eye, CheckCircle2 } from 'lucide-react';
import { KraKpiFormState, KraKpiRow } from '../../data/kraKpiFormData';

interface KpiFormPreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  onPrint?: () => void;
  onDownloadPdf?: () => void;
  isDownloading?: boolean;
  formData: KraKpiFormState;
  criteria1Rows: KraKpiRow[];
  criteria2Rows: KraKpiRow[];
  criteria3Rows: KraKpiRow[];
  criteria4Rows: KraKpiRow[];
  criteria5Rows: KraKpiRow[];
}

export const KpiFormPreviewModal: React.FC<KpiFormPreviewModalProps> = ({
  isOpen,
  onClose,
  onPrint,
  onDownloadPdf,
  isDownloading = false,
  formData,
  criteria1Rows,
  criteria2Rows,
  criteria3Rows,
  criteria4Rows,
  criteria5Rows,
}) => {
  if (!isOpen) return null;

  const handleDownload = onDownloadPdf || onPrint;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-xs flex flex-col items-center justify-start overflow-y-auto p-2 sm:p-6 print:p-0 print:bg-white print:static print:overflow-visible">
      {/* Top Floating Control Bar */}
      <div className="bg-white border border-slate-300 rounded-2xl px-4 sm:px-6 py-3 shadow-2xl mb-4 flex items-center justify-between w-full max-w-5xl sticky top-2 z-30 no-print">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-blue-100 text-blue-800 flex items-center justify-center shrink-0">
            <Eye className="w-5 h-5 text-blue-700" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-black text-slate-900">
                Official KRA &amp; KPI Form – Preview &amp; PDF Download
              </h3>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
                <CheckCircle2 className="w-3 h-3" />
                Live Filled Data
              </span>
            </div>
            <p className="text-[11px] text-slate-500">
              Review all entered targets, reviews, goals, and download official PDF document
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleDownload}
            disabled={isDownloading}
            className="px-4 py-2 bg-emerald-700 hover:bg-emerald-800 active:bg-emerald-900 disabled:opacity-60 disabled:cursor-not-allowed text-white rounded-lg text-xs font-bold flex items-center gap-1.5 shadow transition cursor-pointer"
            title="Download complete official form in PDF format to your device"
          >
            {isDownloading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Downloading PDF...</span>
              </>
            ) : (
              <>
                <FileDown className="w-4 h-4" />
                <span>Download Form (PDF)</span>
              </>
            )}
          </button>
          {onPrint && (
            <button
              type="button"
              onClick={onPrint}
              className="p-2 text-slate-600 hover:text-slate-900 border border-slate-200 rounded-lg hover:bg-slate-100 transition cursor-pointer"
              title="Print via browser dialog"
            >
              <Printer className="w-4 h-4" />
            </button>
          )}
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

      {/* Printable Preview Paper Sheet */}
      <div id="kpi-form-preview-document" className="bg-white border border-slate-300 shadow-2xl rounded-2xl w-full max-w-5xl p-6 sm:p-10 space-y-8 text-black mb-12 print:border-none print:shadow-none print:p-0 print:max-w-none print:mb-0">
        {/* PAGE 1: HEADER & SECTION A CRITERIA 1 */}
        <div className="space-y-4">
          <div className="text-center font-bold font-serif text-sm border-2 border-black p-2.5 bg-slate-100 uppercase tracking-wide">
            KRA AND KPI CHART FOR FACULTY AT PRATISTHAN INSTITUTES
          </div>

          {/* Header Details Table */}
          <table className="w-full text-xs border border-black border-collapse">
            <tbody>
              <tr className="border-b border-black">
                <td className="p-2 border-r border-black w-5/12 font-medium">
                  <strong>Name of the Institute:</strong>{' '}
                  <span className="font-semibold text-slate-900">{formData.instituteName}</span>
                </td>
                <td className="p-2 border-r border-black w-4/12 font-medium">
                  <strong>Name of Department:</strong>{' '}
                  <span className="font-semibold text-slate-900">{formData.department}</span>
                </td>
                <td className="p-2 w-3/12 font-medium">
                  <strong>Acad Year / Semester:</strong>{' '}
                  <span className="font-semibold text-slate-900">{formData.acadYearSemester}</span>
                </td>
              </tr>
              <tr className="border-b border-black">
                <td className="p-2 border-r border-black font-medium" colSpan={2}>
                  <strong>Name of Faculty:</strong>{' '}
                  <span className="font-bold text-slate-900">{formData.facultyName}</span>
                </td>
                <td className="p-2 font-medium">
                  <strong>Designation:</strong>{' '}
                  <span className="font-semibold text-slate-900">{formData.designation}</span>
                </td>
              </tr>
              <tr className="border-b border-black">
                <td className="p-2 border-r border-black font-medium" colSpan={2}>
                  <strong>Date of Joining Institute (DD/MM/YYYY):</strong>{' '}
                  <span className="font-semibold text-slate-900">
                    {formData.dateOfJoining || '14/07/2017'}
                  </span>
                </td>
                <td className="p-2 font-medium">
                  <strong>Type of Appointment:</strong>{' '}
                  <span className="font-semibold text-slate-900">{formData.appointmentType}</span>
                </td>
              </tr>
              <tr className="bg-slate-200 font-bold text-center border-t border-black">
                <td colSpan={3} className="p-1.5 text-center text-xs uppercase tracking-wider font-black">
                  SECTION A: TABULATION OF DETAILS OF KPI
                </td>
              </tr>
            </tbody>
          </table>

          {/* Criteria 1 Table */}
          <div className="space-y-1">
            <div className="font-bold text-xs uppercase bg-slate-100 p-1 border-x border-t border-black text-center">
              Criteria 1: Teaching &amp; Learning Process &amp; Academics
            </div>
            <table className="w-full text-xs border border-black border-collapse">
              <thead>
                <tr className="bg-slate-100 font-bold text-center border-b border-black">
                  <th rowSpan={2} className="p-1.5 border-r border-black w-10 text-center">
                    S. No.
                  </th>
                  <th rowSpan={2} className="p-1.5 border-r border-black w-28 text-center">
                    Criteria
                  </th>
                  <th rowSpan={2} className="p-1.5 border-r border-black w-5/12 text-left">
                    Key Result Areas (KRAs)
                  </th>
                  <th rowSpan={2} className="p-1.5 border-r border-black w-3/12 text-left">
                    KPIs – Semester 1 (Faculty Target)
                  </th>
                  <th colSpan={2} className="p-1 border-b border-black text-center bg-slate-200">
                    Review by Supervisor – End of Sem
                  </th>
                </tr>
                <tr className="bg-slate-50 font-semibold text-center border-b border-black">
                  <th className="p-1 border-r border-black w-24 text-center">End of Sem 1</th>
                  <th className="p-1 w-24 text-center">End of Sem 2</th>
                </tr>
              </thead>
              <tbody>
                {criteria1Rows.map((row, idx) => (
                  <tr key={row.id} className="border-b border-black">
                    <td className="p-1.5 border-r border-black text-center font-bold align-top">
                      {row.sNo}
                    </td>
                    {idx === 0 && (
                      <td
                        rowSpan={criteria1Rows.length}
                        className="p-2 border-r border-black font-bold text-center align-middle bg-slate-50 uppercase text-[10px]"
                      >
                        Teaching &amp; Learning Process &amp; Academics
                      </td>
                    )}
                    <td className="p-1.5 border-r border-black align-top leading-tight text-[11px]">
                      {row.kra}
                    </td>
                    <td className="p-1.5 border-r border-black align-top text-[11px] font-semibold text-blue-950 bg-blue-50/20">
                      {row.kpiSemester1 || <span className="text-slate-400 italic">Not specified</span>}
                    </td>
                    <td className="p-1.5 border-r border-black align-top text-[11px] text-center">
                      {row.reviewSupervisorSem1 || '-'}
                    </td>
                    <td className="p-1.5 align-top text-[11px] text-center">
                      {row.reviewSupervisorSem2 || '-'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* PAGE 2: CRITERIA 2 & CRITERIA 3 */}
        <div className="space-y-4 pt-4 border-t-2 border-dashed border-slate-300">
          <div className="space-y-1">
            <div className="font-bold text-xs uppercase bg-slate-100 p-1 border-x border-t border-black text-center">
              Criteria 2: Research, Innovation &amp; Industry Connect
            </div>
            <table className="w-full text-xs border border-black border-collapse">
              <thead>
                <tr className="bg-slate-100 font-bold text-center border-b border-black">
                  <th rowSpan={2} className="p-1.5 border-r border-black w-10 text-center">
                    S. No.
                  </th>
                  <th rowSpan={2} className="p-1.5 border-r border-black w-28 text-center">
                    Criteria
                  </th>
                  <th rowSpan={2} className="p-1.5 border-r border-black w-5/12 text-left">
                    Key Result Areas (KRAs)
                  </th>
                  <th rowSpan={2} className="p-1.5 border-r border-black w-3/12 text-left">
                    KPIs – Semester 1 (Faculty Target)
                  </th>
                  <th colSpan={2} className="p-1 border-b border-black text-center bg-slate-200">
                    Review by Supervisor – End of Sem
                  </th>
                </tr>
                <tr className="bg-slate-50 font-semibold text-center border-b border-black">
                  <th className="p-1 border-r border-black w-24 text-center">End of Sem 1</th>
                  <th className="p-1 w-24 text-center">End of Sem 2</th>
                </tr>
              </thead>
              <tbody>
                {criteria2Rows.map((row, idx) => (
                  <tr key={row.id} className="border-b border-black">
                    <td className="p-1.5 border-r border-black text-center font-bold align-top">
                      {row.sNo}
                    </td>
                    {idx === 0 && (
                      <td
                        rowSpan={criteria2Rows.length}
                        className="p-2 border-r border-black font-bold text-center align-middle bg-slate-50 uppercase text-[10px]"
                      >
                        Research, Innovation &amp; Industry Connect
                      </td>
                    )}
                    <td className="p-1.5 border-r border-black align-top leading-tight text-[11px]">
                      {row.kra}
                    </td>
                    <td className="p-1.5 border-r border-black align-top text-[11px] font-semibold text-blue-950 bg-blue-50/20">
                      {row.kpiSemester1 || <span className="text-slate-400 italic">Not specified</span>}
                    </td>
                    <td className="p-1.5 border-r border-black align-top text-[11px] text-center">
                      {row.reviewSupervisorSem1 || '-'}
                    </td>
                    <td className="p-1.5 align-top text-[11px] text-center">
                      {row.reviewSupervisorSem2 || '-'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="space-y-1">
            <div className="font-bold text-xs uppercase bg-slate-100 p-1 border-x border-t border-black text-center">
              Criteria 3: Career / Professional Development
            </div>
            <table className="w-full text-xs border border-black border-collapse">
              <thead>
                <tr className="bg-slate-100 font-bold text-center border-b border-black">
                  <th rowSpan={2} className="p-1.5 border-r border-black w-10 text-center">
                    S. No.
                  </th>
                  <th rowSpan={2} className="p-1.5 border-r border-black w-28 text-center">
                    Criteria
                  </th>
                  <th rowSpan={2} className="p-1.5 border-r border-black w-5/12 text-left">
                    Key Result Areas (KRAs)
                  </th>
                  <th rowSpan={2} className="p-1.5 border-r border-black w-3/12 text-left">
                    KPIs – Semester 1 (Faculty Target)
                  </th>
                  <th colSpan={2} className="p-1 border-b border-black text-center bg-slate-200">
                    Review by Supervisor – End of Sem
                  </th>
                </tr>
                <tr className="bg-slate-50 font-semibold text-center border-b border-black">
                  <th className="p-1 border-r border-black w-24 text-center">End of Sem 1</th>
                  <th className="p-1 w-24 text-center">End of Sem 2</th>
                </tr>
              </thead>
              <tbody>
                {criteria3Rows.map((row, idx) => (
                  <tr key={row.id} className="border-b border-black">
                    <td className="p-1.5 border-r border-black text-center font-bold align-top">
                      {row.sNo}
                    </td>
                    {idx === 0 && (
                      <td
                        rowSpan={criteria3Rows.length}
                        className="p-2 border-r border-black font-bold text-center align-middle bg-slate-50 uppercase text-[10px]"
                      >
                        Career / Professional Development
                      </td>
                    )}
                    <td className="p-1.5 border-r border-black align-top leading-tight text-[11px]">
                      {row.kra}
                    </td>
                    <td className="p-1.5 border-r border-black align-top text-[11px] font-semibold text-blue-950 bg-blue-50/20">
                      {row.kpiSemester1 || <span className="text-slate-400 italic">Not specified</span>}
                    </td>
                    <td className="p-1.5 border-r border-black align-top text-[11px] text-center">
                      {row.reviewSupervisorSem1 || '-'}
                    </td>
                    <td className="p-1.5 align-top text-[11px] text-center">
                      {row.reviewSupervisorSem2 || '-'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* PAGE 3: CRITERIA 4 & CRITERIA 5 */}
        <div className="space-y-4 pt-4 border-t-2 border-dashed border-slate-300">
          <div className="space-y-1">
            <div className="font-bold text-xs uppercase bg-slate-100 p-1 border-x border-t border-black text-center">
              Criteria 4: Administration &amp; Accreditations
            </div>
            <table className="w-full text-xs border border-black border-collapse">
              <thead>
                <tr className="bg-slate-100 font-bold text-center border-b border-black">
                  <th rowSpan={2} className="p-1.5 border-r border-black w-10 text-center">
                    S. No.
                  </th>
                  <th rowSpan={2} className="p-1.5 border-r border-black w-28 text-center">
                    Criteria
                  </th>
                  <th rowSpan={2} className="p-1.5 border-r border-black w-5/12 text-left">
                    Key Result Areas (KRAs)
                  </th>
                  <th rowSpan={2} className="p-1.5 border-r border-black w-3/12 text-left">
                    KPIs – Semester 1 (Faculty Target)
                  </th>
                  <th colSpan={2} className="p-1 border-b border-black text-center bg-slate-200">
                    Review by Supervisor – End of Sem
                  </th>
                </tr>
                <tr className="bg-slate-50 font-semibold text-center border-b border-black">
                  <th className="p-1 border-r border-black w-24 text-center">End of Sem 1</th>
                  <th className="p-1 w-24 text-center">End of Sem 2</th>
                </tr>
              </thead>
              <tbody>
                {criteria4Rows.map((row, idx) => (
                  <tr key={row.id} className="border-b border-black">
                    <td className="p-1.5 border-r border-black text-center font-bold align-top">
                      {row.sNo}
                    </td>
                    {idx === 0 && (
                      <td
                        rowSpan={criteria4Rows.length}
                        className="p-2 border-r border-black font-bold text-center align-middle bg-slate-50 uppercase text-[10px]"
                      >
                        Administration &amp; Accreditations
                      </td>
                    )}
                    <td className="p-1.5 border-r border-black align-top leading-tight text-[11px]">
                      {row.kra}
                    </td>
                    <td className="p-1.5 border-r border-black align-top text-[11px] font-semibold text-blue-950 bg-blue-50/20">
                      {row.kpiSemester1 || <span className="text-slate-400 italic">Not specified</span>}
                    </td>
                    <td className="p-1.5 border-r border-black align-top text-[11px] text-center">
                      {row.reviewSupervisorSem1 || '-'}
                    </td>
                    <td className="p-1.5 align-top text-[11px] text-center">
                      {row.reviewSupervisorSem2 || '-'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="space-y-1">
            <div className="font-bold text-xs uppercase bg-slate-100 p-1 border-x border-t border-black text-center">
              Criteria 5: Student Support &amp; Outreach
            </div>
            <table className="w-full text-xs border border-black border-collapse">
              <thead>
                <tr className="bg-slate-100 font-bold text-center border-b border-black">
                  <th rowSpan={2} className="p-1.5 border-r border-black w-10 text-center">
                    S. No.
                  </th>
                  <th rowSpan={2} className="p-1.5 border-r border-black w-28 text-center">
                    Criteria
                  </th>
                  <th rowSpan={2} className="p-1.5 border-r border-black w-5/12 text-left">
                    Key Result Areas (KRAs)
                  </th>
                  <th rowSpan={2} className="p-1.5 border-r border-black w-3/12 text-left">
                    KPIs – Semester 1 (Faculty Target)
                  </th>
                  <th colSpan={2} className="p-1 border-b border-black text-center bg-slate-200">
                    Review by Supervisor – End of Sem
                  </th>
                </tr>
                <tr className="bg-slate-50 font-semibold text-center border-b border-black">
                  <th className="p-1 border-r border-black w-24 text-center">End of Sem 1</th>
                  <th className="p-1 w-24 text-center">End of Sem 2</th>
                </tr>
              </thead>
              <tbody>
                {criteria5Rows.map((row, idx) => (
                  <tr key={row.id} className="border-b border-black">
                    <td className="p-1.5 border-r border-black text-center font-bold align-top">
                      {row.sNo}
                    </td>
                    {idx === 0 && (
                      <td
                        rowSpan={criteria5Rows.length}
                        className="p-2 border-r border-black font-bold text-center align-middle bg-slate-50 uppercase text-[10px]"
                      >
                        Student Support &amp; Outreach
                      </td>
                    )}
                    <td className="p-1.5 border-r border-black align-top leading-tight text-[11px]">
                      {row.kra}
                    </td>
                    <td className="p-1.5 border-r border-black align-top text-[11px] font-semibold text-blue-950 bg-blue-50/20">
                      {row.kpiSemester1 || <span className="text-slate-400 italic">Not specified</span>}
                    </td>
                    <td className="p-1.5 border-r border-black align-top text-[11px] text-center">
                      {row.reviewSupervisorSem1 || '-'}
                    </td>
                    <td className="p-1.5 align-top text-[11px] text-center">
                      {row.reviewSupervisorSem2 || '-'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* PAGE 4: SECTION B, SECTION C, GUIDELINES, & SIGNATURES */}
        <div className="space-y-5 pt-4 border-t-2 border-dashed border-slate-300">
          {/* Section B Table */}
          <table className="w-full text-xs border border-black border-collapse">
            <thead>
              <tr className="bg-slate-200 font-bold border-b border-black">
                <th className="p-1.5 text-left uppercase font-black">
                  SECTION B: ROLES &amp; RESPONSIBILITIES AT THE INSTITUTE / DEPARTMENT LEVEL
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="p-3 text-[11px] leading-relaxed whitespace-pre-wrap min-h-[60px] font-medium">
                  {formData.rolesAndResponsibilities || (
                    <span className="text-slate-400 italic">No roles specified</span>
                  )}
                </td>
              </tr>
            </tbody>
          </table>

          {/* Section C Table */}
          <table className="w-full text-xs border border-black border-collapse">
            <thead>
              <tr className="bg-slate-200 font-bold border-b border-black">
                <th className="p-1.5 text-left uppercase font-black">
                  SECTION C: ANY ADDITIONAL GOALS / PLANS IN ADDITION TO KPI
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="p-3 text-[11px] leading-relaxed whitespace-pre-wrap min-h-[60px] font-medium">
                  {formData.additionalGoalsAndPlans || (
                    <span className="text-slate-400 italic">No additional goals specified</span>
                  )}
                </td>
              </tr>
            </tbody>
          </table>

          {/* Guidelines Table */}
          <table className="w-full text-xs border border-black border-collapse">
            <thead>
              <tr className="bg-slate-200 font-bold text-center border-b border-black">
                <th className="p-1.5 text-center uppercase font-black">
                  GUIDELINES TO FILL THE KRA AND KPI CHART
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="p-3 text-[10px] leading-relaxed space-y-1.5 text-slate-800">
                  <p><strong>1.</strong> The Faculty KRA and KPI Chart is mapped in five different criteria.</p>
                  <p><strong>2.</strong> Criteria 1 to 5 include 39 KRAs. Faculty members have to define their own Semester 1 targets.</p>
                  <p><strong>3.</strong> The review by the supervisor will be conducted at the end of each semester.</p>
                  <p><strong>4.</strong> In Section B, faculty members should specify assigned institutional/departmental roles.</p>
                  <p><strong>5.</strong> In Section C, faculty members can outline any specialized research, innovation, or student startup goals.</p>
                </td>
              </tr>
            </tbody>
          </table>

          {/* Signatures Block with Generous Physical Space for Hardcopy Signing */}
          <div className="border-2 border-black p-4 space-y-4 text-xs">
            <div className="font-bold uppercase tracking-wider text-[11px] text-slate-700 pb-1 border-b border-black">
              Official Endorsements &amp; Physical Signatures
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-2">
              {/* Faculty Signature Box */}
              <div className="space-y-4">
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-[11px] font-bold">
                    <span>1. Faculty Signature:</span>
                    <span className="text-[10px] text-slate-400 italic">(Sign with pen in space below)</span>
                  </div>
                  {/* Physical blank signing box */}
                  <div className="h-20 border-b-2 border-black bg-slate-50/40 rounded-t flex flex-col justify-end p-1.5">
                    <span className="text-[10px] text-slate-400 select-none">✍ Sign Here</span>
                  </div>
                  <div className="pt-1 flex items-center justify-between text-[11px]">
                    <span className="text-slate-600 font-medium">Name:</span>
                    <span className="font-serif italic font-bold text-slate-900 text-sm">
                      {formData.facultyName}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-slate-600 font-medium">Designation:</span>
                    <span className="font-semibold text-slate-800">{formData.designation}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-2 border-t border-slate-200">
                  <span className="font-bold text-xs">Date of Signing:</span>
                  <div className="border-b border-black px-2 pb-0.5 font-bold text-xs min-w-[130px]">
                    {formData.facultySignatureDate || 'DD / MM / YYYY'}
                  </div>
                </div>
              </div>

              {/* Supervisory Head / HoD & Principal */}
              <div className="space-y-6">
                {/* Supervisory Head/HoD */}
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-[11px] font-bold">
                    <span>2. Supervisory Head / HoD Signature:</span>
                    <span className="text-[10px] text-slate-400 italic">(Signature &amp; Department Stamp)</span>
                  </div>
                  {/* Physical blank signing box */}
                  <div className="h-20 border-b-2 border-black bg-slate-50/40 rounded-t flex flex-col justify-end p-1.5">
                    <span className="text-[10px] text-slate-400 select-none">✍ Head of Department Signature &amp; Stamp</span>
                  </div>
                  <div className="pt-1 flex items-center justify-between text-[11px]">
                    <span className="text-slate-600 font-medium">Name:</span>
                    <span className="font-serif italic font-bold text-slate-900 text-sm">
                      {formData.supervisorName}
                    </span>
                  </div>
                </div>

                {/* Principal Signature */}
                <div className="space-y-1 pt-2">
                  <div className="flex items-center justify-between text-[11px] font-bold">
                    <span>3. Principal / Institutional Authority:</span>
                    <span className="text-[10px] text-slate-400 italic">(Institute Seal &amp; Signature)</span>
                  </div>
                  {/* Physical blank signing box */}
                  <div className="h-20 border-b-2 border-black bg-slate-50/40 rounded-t flex flex-col justify-end p-1.5">
                    <span className="text-[10px] text-slate-400 select-none">✍ Principal Signature &amp; College Seal</span>
                  </div>
                  <div className="pt-1 flex items-center justify-between text-[11px]">
                    <span className="text-slate-600 font-medium">Name:</span>
                    <span className="font-serif italic font-bold text-slate-900 text-sm">
                      {formData.principalName}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Modal Bottom Actions */}
        <div className="flex items-center justify-between pt-4 border-t border-slate-200 no-print">
          <span className="text-xs text-slate-500">
            Official Dr. D. Y. Patil Pratishthan KRA &amp; KPI Document (4 Pages)
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-bold transition cursor-pointer"
            >
              Close Preview
            </button>
            <button
              type="button"
              onClick={onPrint}
              className="px-5 py-2 bg-emerald-700 hover:bg-emerald-800 text-white rounded-lg text-xs font-bold flex items-center gap-1.5 shadow transition cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>Print Complete Form</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
