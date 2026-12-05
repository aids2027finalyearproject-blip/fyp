import React, { useState, useEffect } from 'react';
import {
  Printer,
  FileDown,
  Loader2,
  Save,
  CheckCircle2,
  Trash2,
  BookOpen,
  FlaskConical,
  GraduationCap,
  Briefcase,
  Users2,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  FileSpreadsheet,
  FileSignature,
  FileText,
  Building2,
  Eye,
  AlertTriangle,
} from 'lucide-react';
import { UserProfile, UserRole } from '../../types';
import {
  INITIAL_KRA_KPI_ROWS,
  DEFAULT_ROLES_RESPONSIBILITIES,
  DEFAULT_ADDITIONAL_GOALS_PLANS,
  KraKpiRow,
  KraKpiFormState,
} from '../../data/kraKpiFormData';
import { FormattedDateInput } from '../Common/FormattedDateInput';
import { UnsavedAlertModal } from '../Modals/UnsavedAlertModal';
import { ClearAllConfirmModal } from '../Modals/ClearAllConfirmModal';
import { KpiFormPreviewModal } from '../Modals/KpiFormPreviewModal';
import { printHtmlContent } from '../../utils/printHelper';
import { downloadElementAsPdf, downloadHtmlAsPdf } from '../../utils/pdfDownloadHelper';

interface KraKpiFormScreenProps {
  currentFaculty: UserProfile;
  currentUserRole: UserRole;
  currentUser: UserProfile;
  onShowToast: (msg: string) => void;
}

interface SectionOption {
  id: string;
  label: string;
  group: string;
}

const SECTION_OPTIONS: SectionOption[] = [
  { id: 'sec-guidelines', label: '1. Guidelines & Framework (Enclosure IV)', group: 'Instructions' },
  { id: 'sec-header', label: '2. Institutional & Faculty Information', group: 'Basic Profile' },
  { id: 'sec-a1', label: '3. Criteria 1: Teaching & Learning Process & Academics (1a–1o)', group: 'Section A: KPIs' },
  { id: 'sec-a2', label: '4. Criteria 2: Research, Innovation & Industry Connect (2a–2k)', group: 'Section A: KPIs' },
  { id: 'sec-a3', label: '5. Criteria 3: Career / Professional Development (3a–3h)', group: 'Section A: KPIs' },
  { id: 'sec-a4', label: '6. Criteria 4: Administration & Accreditations (4a–4e)', group: 'Section A: KPIs' },
  { id: 'sec-a5', label: '7. Criteria 5: Student Support & Outreach (5a–5g)', group: 'Section A: KPIs' },
  { id: 'sec-b', label: '8. Section B: Roles & Responsibilities', group: 'Goals & Scope' },
  { id: 'sec-c', label: '9. Section C: Any Additional Goals / Plans', group: 'Goals & Scope' },
  { id: 'sec-signatures', label: '10. Signatures', group: 'Signatures & Print' },
];

const ALL_SECTION_IDS = SECTION_OPTIONS.map((s) => s.id);

export const KraKpiFormScreen: React.FC<KraKpiFormScreenProps> = ({
  currentFaculty,
  currentUserRole: _currentUserRole,
  currentUser: _currentUser,
  onShowToast,
}) => {
  const storageKey = `kra_kpi_form_draft_${currentFaculty.id}`;

  // Guidelines as the first page shown by default
  const [activeSection, setActiveSection] = useState<string>('sec-guidelines');
  const [dirtySections, setDirtySections] = useState<Set<string>>(new Set());
  const [savedSectionsInSession, setSavedSectionsInSession] = useState<Set<string>>(new Set());
  const [showUnsavedModal, setShowUnsavedModal] = useState<boolean>(false);
  const [pendingTargetSection, setPendingTargetSection] = useState<string | null>(null);
  const [showClearConfirmModal, setShowClearConfirmModal] = useState<boolean>(false);
  const [isPreviewOpen, setIsPreviewOpen] = useState<boolean>(false);
  const [isDownloadingPdf, setIsDownloadingPdf] = useState<boolean>(false);

  // Initialize state from localStorage or default blank template (No sample data pre-filled)
  const [formData, setFormData] = useState<KraKpiFormState>(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) {
        const parsed = JSON.parse(saved);
        // If old sample data was cached, purge so user gets clean blank fields
        if (parsed.rows?.[0]?.kpiSemester1?.includes('Machine Learning (TE AI&DS')) {
          localStorage.removeItem(storageKey);
        } else {
          return parsed;
        }
      }
    } catch (e) {
      console.error('Failed to load draft from localStorage', e);
    }

    return {
      instituteName: 'D. Y. Patil College of Engineering Akurdi Pune',
      department: currentFaculty.department || 'Artificial Intelligence & Data Science',
      acadYearSemester: '2026 - 2027 / Sem 1 & 2',
      facultyName: currentFaculty.name || 'Dr. Manasi Karajgar',
      designation: currentFaculty.title || 'Assistant Professor',
      appointmentType: 'Approved / Permanent',
      dateOfJoining: currentFaculty.doj || '14/07/2017',
      rows: INITIAL_KRA_KPI_ROWS,
      rolesAndResponsibilities: DEFAULT_ROLES_RESPONSIBILITIES,
      additionalGoalsAndPlans: DEFAULT_ADDITIONAL_GOALS_PLANS,
      facultySignatureDate: new Date().toLocaleDateString('en-GB', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
      }),
      supervisorName: 'Dr. Vinayak Kottawar',
      supervisorDesignation: 'Head of Department (AI&DS)',
      principalName: 'Dr. Mrs. P. Malathi',
      lastSavedTimestamps: {},
    };
  });

  // Sync state if active faculty changes
  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.rows?.[0]?.kpiSemester1?.includes('Machine Learning (TE AI&DS')) {
          localStorage.removeItem(storageKey);
        } else {
          setFormData(parsed);
          setDirtySections(new Set());
          return;
        }
      }
      setFormData((prev) => ({
        ...prev,
        facultyName: currentFaculty.name,
        department: currentFaculty.department,
        designation: currentFaculty.title,
        dateOfJoining: currentFaculty.doj || '14/07/2017',
        rows: INITIAL_KRA_KPI_ROWS,
        rolesAndResponsibilities: '',
        additionalGoalsAndPlans: '',
      }));
      setDirtySections(new Set());
    } catch (e) {
      console.error('Error switching faculty draft', e);
    }
  }, [currentFaculty.id, currentFaculty.name, currentFaculty.department, currentFaculty.title, currentFaculty.doj, storageKey]);

  // Formatted timestamp helper
  const getNowFormatted = () => {
    return (
      new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) +
      ', ' +
      new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short' })
    );
  };

  const currentIndex = ALL_SECTION_IDS.indexOf(activeSection);

  // Helper to mark a section dirty upon editing
  const markDirty = (sectionId: string) => {
    setSavedSectionsInSession((prev) => {
      const next = new Set(prev);
      next.delete(sectionId);
      return next;
    });
    setDirtySections((prev) => {
      if (prev.has(sectionId)) return prev;
      const next = new Set(prev);
      next.add(sectionId);
      return next;
    });
  };

  // Safe navigation with alert popup if current section has not been saved as draft
  const attemptNavigateTo = (targetSectionId: string) => {
    if (targetSectionId === activeSection) return;

    // Guidelines has no form fields, so it does not require saving
    const requiresDraft = activeSection !== 'sec-guidelines';
    const isUnsaved =
      requiresDraft &&
      (!savedSectionsInSession.has(activeSection) || dirtySections.has(activeSection));

    if (isUnsaved) {
      setPendingTargetSection(targetSectionId);
      setShowUnsavedModal(true);
    } else {
      setActiveSection(targetSectionId);
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      attemptNavigateTo(ALL_SECTION_IDS[currentIndex - 1]);
    }
  };

  const handleNext = () => {
    if (currentIndex < ALL_SECTION_IDS.length - 1) {
      attemptNavigateTo(ALL_SECTION_IDS[currentIndex + 1]);
    }
  };

  // Save specific section draft
  const handleSaveSectionDraft = (sectionKey: string, sectionTitle: string) => {
    const timestamp = getNowFormatted();
    const updatedState: KraKpiFormState = {
      ...formData,
      lastSavedTimestamps: {
        ...formData.lastSavedTimestamps,
        [sectionKey]: timestamp,
        lastOverall: timestamp,
      },
    };

    setFormData(updatedState);
    setSavedSectionsInSession((prev) => new Set(prev).add(sectionKey));
    setDirtySections((prev) => {
      const next = new Set(prev);
      next.delete(sectionKey);
      return next;
    });
    try {
      localStorage.setItem(storageKey, JSON.stringify(updatedState));
      onShowToast(`Draft saved successfully: ${sectionTitle}`);
    } catch (err) {
      console.error('Failed to save draft to localStorage', err);
      onShowToast(`Section draft updated in session.`);
    }
  };

  // Save all sections as draft
  const handleSaveAllDraft = () => {
    const timestamp = getNowFormatted();
    const allTimestamps: Record<string, string> = {
      ...formData.lastSavedTimestamps,
      'sec-header': timestamp,
      'sec-a1': timestamp,
      'sec-a2': timestamp,
      'sec-a3': timestamp,
      'sec-a4': timestamp,
      'sec-a5': timestamp,
      'sec-b': timestamp,
      'sec-c': timestamp,
      'sec-signatures': timestamp,
      lastOverall: timestamp,
    };

    const updatedState: KraKpiFormState = {
      ...formData,
      lastSavedTimestamps: allTimestamps,
    };

    setFormData(updatedState);
    setSavedSectionsInSession(new Set(ALL_SECTION_IDS));
    setDirtySections(new Set());
    try {
      localStorage.setItem(storageKey, JSON.stringify(updatedState));
      onShowToast('Complete KRA & KPI Form saved as draft successfully!');
    } catch (err) {
      console.error(err);
      onShowToast('Form state updated.');
    }
  };

  // Open clear confirmation modal (Fixing window.confirm issue)
  const handleOpenClearModal = () => {
    setShowClearConfirmModal(true);
  };

  // Perform clearing when confirmed in modal
  const handleConfirmClearAll = () => {
    const clearedRows = formData.rows.map((r) => ({
      ...r,
      kpiSemester1: '',
      reviewSupervisorSem1: '',
      reviewSupervisorSem2: '',
    }));

    const clearedState: KraKpiFormState = {
      ...formData,
      rows: clearedRows,
      rolesAndResponsibilities: '',
      additionalGoalsAndPlans: '',
      lastSavedTimestamps: {
        lastOverall: `Cleared on ${getNowFormatted()}`,
      },
    };

    setFormData(clearedState);
    setSavedSectionsInSession(new Set());
    setDirtySections(new Set());
    try {
      localStorage.setItem(storageKey, JSON.stringify(clearedState));
    } catch (e) {
      console.error('Failed to clear localStorage', e);
    }
    setShowClearConfirmModal(false);
    onShowToast('All sections cleared successfully.');
  };

  // Modal actions for unsaved alert
  const handleSaveAndProceedFromModal = () => {
    const curOpt = SECTION_OPTIONS.find((s) => s.id === activeSection);
    handleSaveSectionDraft(activeSection, curOpt?.label || activeSection);
    setShowUnsavedModal(false);
    if (pendingTargetSection) {
      setActiveSection(pendingTargetSection);
      setPendingTargetSection(null);
    }
  };

  const handleProceedWithoutSavingFromModal = () => {
    // Acknowledge proceeding without saving draft
    setSavedSectionsInSession((prev) => new Set(prev).add(activeSection));
    setDirtySections((prev) => {
      const next = new Set(prev);
      next.delete(activeSection);
      return next;
    });
    setShowUnsavedModal(false);
    if (pendingTargetSection) {
      setActiveSection(pendingTargetSection);
      setPendingTargetSection(null);
    }
  };

  // Reliable PDF download handler saving directly to user device
  const handleDownloadPdf = async () => {
    setIsDownloadingPdf(true);
    onShowToast('Generating official KRA & KPI Form PDF for download...');
    try {
      const previewEl = document.getElementById('kpi-form-preview-document');
      const screenPrintEl = document.getElementById('kra-kpi-official-print-area');
      const filename = `KRA_KPI_Chart_${formData.facultyName.replace(/\s+/g, '_')}`;

      let success = false;
      if (previewEl) {
        success = await downloadElementAsPdf(previewEl, {
          filename,
          orientation: 'portrait',
        });
      } else if (screenPrintEl) {
        success = await downloadHtmlAsPdf(screenPrintEl.innerHTML, {
          filename,
          orientation: 'portrait',
        });
      } else {
        window.focus();
        setTimeout(() => window.print(), 50);
        success = true;
      }

      if (success) {
        onShowToast('KRA & KPI Form PDF downloaded successfully to your device!');
      } else {
        onShowToast('Could not complete direct PDF export, falling back to print dialog.');
        handlePrint();
      }
    } catch (e) {
      console.error('PDF download error:', e);
      onShowToast('PDF download encountered an issue, opening print dialog.');
      handlePrint();
    } finally {
      setIsDownloadingPdf(false);
    }
  };

  // Reliable print handler using isolated iframe printing
  const handlePrint = () => {
    try {
      const previewEl = document.getElementById('kpi-form-preview-document');
      const screenPrintEl = document.getElementById('kra-kpi-official-print-area');
      const targetEl = previewEl || screenPrintEl;
      if (targetEl) {
        printHtmlContent(
          targetEl.innerHTML,
          `KRA_KPI_Chart_${formData.facultyName.replace(/\s+/g, '_')}`
        );
      } else {
        window.focus();
        setTimeout(() => window.print(), 50);
      }
    } catch (e) {
      console.error('Print trigger failed', e);
      window.print();
    }
  };

  // Row update handler with dirty marking
  const handleUpdateRow = (
    rowId: string,
    field: 'kpiSemester1' | 'reviewSupervisorSem1' | 'reviewSupervisorSem2',
    value: string
  ) => {
    const row = formData.rows.find((r) => r.id === rowId);
    if (row) {
      markDirty(`sec-a${row.categoryNumber}`);
    }
    setFormData((prev) => ({
      ...prev,
      rows: prev.rows.map((r) => (r.id === rowId ? { ...r, [field]: value } : r)),
    }));
  };

  // Group rows by criteria
  const criteria1Rows = formData.rows.filter((r) => r.categoryNumber === 1);
  const criteria2Rows = formData.rows.filter((r) => r.categoryNumber === 2);
  const criteria3Rows = formData.rows.filter((r) => r.categoryNumber === 3);
  const criteria4Rows = formData.rows.filter((r) => r.categoryNumber === 4);
  const criteria5Rows = formData.rows.filter((r) => r.categoryNumber === 5);

  // Table row renderer matching Appraisal style
  const renderInteractiveTable = (
    rows: KraKpiRow[],
    categoryTitle: string
  ) => (
    <div className="overflow-x-auto border border-slate-300 rounded-xl bg-white shadow-xs">
      <table className="w-full text-xs text-left border-collapse">
        <thead>
          <tr className="bg-slate-100/90 text-slate-800 font-bold border-b border-slate-300">
            <th rowSpan={2} className="p-2.5 border-r border-slate-300 w-12 text-center">
              Sr.
            </th>
            <th rowSpan={2} className="p-2.5 border-r border-slate-300 w-36 text-center">
              Criteria
            </th>
            <th rowSpan={2} className="p-2.5 border-r border-slate-300 min-w-[280px]">
              Key Result Areas (KRAs)
            </th>
            <th rowSpan={2} className="p-2.5 border-r border-slate-300 min-w-[280px]">
              KPIs – Semester 1 (Faculty Target)
            </th>
            <th colSpan={2} className="p-2 text-center border-slate-300 bg-slate-200/70">
              Review by Supervisor – End of Sem 1
            </th>
          </tr>
          <tr className="bg-slate-50 text-slate-700 font-semibold border-b border-slate-300">
            <th className="p-2 border-r border-slate-300 min-w-[170px] text-center">
              End of Sem 1
            </th>
            <th className="p-2 min-w-[170px] text-center">End of Sem 2</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200">
          {rows.map((row, idx) => (
            <tr key={row.id} className="hover:bg-blue-50/30 transition-colors">
              <td className="p-2 border-r border-slate-200 text-center font-bold text-slate-700 align-top bg-slate-50/50">
                {row.sNo}
              </td>
              {idx === 0 && (
                <td
                  rowSpan={rows.length}
                  className="p-3 border-r border-slate-200 font-bold text-center align-middle bg-slate-50/70 leading-snug text-slate-900"
                >
                  <span className="text-[11px] font-extrabold uppercase tracking-wide text-blue-950 block">
                    {categoryTitle}
                  </span>
                </td>
              )}
              <td className="p-2.5 border-r border-slate-200 align-top font-medium text-slate-800 leading-relaxed">
                {row.kra}
              </td>
              <td className="p-2 border-r border-slate-200 align-top">
                <textarea
                  rows={2}
                  value={row.kpiSemester1}
                  onChange={(e) => handleUpdateRow(row.id, 'kpiSemester1', e.target.value)}
                  placeholder="Enter planned KPI target for Sem 1..."
                  className="w-full p-2 text-xs border border-slate-200 rounded-lg focus:border-blue-600 focus:bg-white focus:ring-1 focus:ring-blue-500 focus:outline-none resize-y leading-relaxed bg-slate-50/50 transition"
                />
              </td>
              <td className="p-2 border-r border-slate-200 align-top">
                <textarea
                  rows={2}
                  value={row.reviewSupervisorSem1}
                  onChange={(e) =>
                    handleUpdateRow(row.id, 'reviewSupervisorSem1', e.target.value)
                  }
                  placeholder="Supervisor review Sem 1..."
                  className="w-full p-2 text-xs border border-slate-200 rounded-lg focus:border-blue-600 focus:bg-white focus:ring-1 focus:ring-blue-500 focus:outline-none resize-y leading-relaxed bg-slate-50/50 transition"
                />
              </td>
              <td className="p-2 align-top">
                <textarea
                  rows={2}
                  value={row.reviewSupervisorSem2}
                  onChange={(e) =>
                    handleUpdateRow(row.id, 'reviewSupervisorSem2', e.target.value)
                  }
                  placeholder="Supervisor review Sem 2..."
                  className="w-full p-2 text-xs border border-slate-200 rounded-lg focus:border-blue-600 focus:bg-white focus:ring-1 focus:ring-blue-500 focus:outline-none resize-y leading-relaxed bg-slate-50/50 transition"
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  return (
    <div className="w-full space-y-5">
      {/* =========================================================================
          1. TOP COMMAND BAR (MATCHING APPRAISAL FORM UI)
         ========================================================================= */}
      <div className="no-print bg-white border border-blue-200 rounded-xl p-3 sm:p-4 shadow-xs space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Faculty Profile & Cadre Pill: Replaced "Dossier:" with "Profile:" */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-700">Profile:</span>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-blue-50 border border-blue-200 text-blue-900 text-xs font-bold shadow-2xs">
              <span>{currentFaculty.name}</span>
              <span className="text-blue-500">•</span>
              <span className="font-normal text-blue-700">{currentFaculty.title}</span>
            </div>
            <span className="text-xs text-slate-500 hidden md:inline">
              ({currentFaculty.department})
            </span>
          </div>

          {/* Quick Actions in Command Bar: Preview before print, print complete form, clear modal, save drafts */}
          <div className="flex flex-wrap items-center gap-2">
            {/* 1. Print/Preview Form Modal Trigger */}
            <button
              type="button"
              onClick={() => setIsPreviewOpen(true)}
              className="px-3.5 py-1.5 bg-indigo-700 hover:bg-indigo-800 text-white rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-xs transition cursor-pointer ring-2 ring-indigo-400/20"
              title="Print or preview complete official form filled with your data"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Print/Preview</span>
            </button>

            {/* 3. Clear All Sections */}
            <button
              type="button"
              onClick={handleOpenClearModal}
              className="px-3 py-1.5 bg-rose-50 hover:bg-rose-100 text-rose-800 border border-rose-200 rounded-lg text-xs font-bold flex items-center gap-1.5 transition cursor-pointer"
              title="Clear all fields across all sections"
            >
              <Trash2 className="w-3.5 h-3.5 text-rose-600" />
              <span>Clear All Sections</span>
            </button>

            {/* 4. Save Entire Form as Draft */}
            <button
              type="button"
              onClick={handleSaveAllDraft}
              className="px-3.5 py-1.5 bg-blue-700 hover:bg-blue-800 text-white rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-xs transition cursor-pointer"
              title="Save all sections as draft"
            >
              <Save className="w-3.5 h-3.5" />
              <span>Save All Drafts</span>
            </button>
          </div>
        </div>

        {/* Section Quick Jump Selector Dropdown & Stepper */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2 border-t border-slate-100">
          <div className="flex items-center gap-2 flex-1">
            <span className="text-xs font-bold text-slate-600 whitespace-nowrap">
              Go to Section / Table:
            </span>
            <select
              value={activeSection}
              onChange={(e) => attemptNavigateTo(e.target.value)}
              className="flex-1 px-3 py-1.5 bg-slate-50 border border-blue-200 rounded-lg text-xs font-semibold text-blue-950 focus:outline-none focus:ring-1 focus:ring-blue-500 cursor-pointer"
            >
              {SECTION_OPTIONS.map((opt) => (
                <option key={opt.id} value={opt.id}>
                  [{opt.group}] {opt.label}
                  {dirtySections.has(opt.id) ? ' • (Unsaved edits)' : ''}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center justify-end gap-2 text-xs">
            <span className="text-slate-500 font-medium">
              Section {currentIndex + 1} of {ALL_SECTION_IDS.length}
            </span>
            <div className="flex items-center gap-1">
              <button
                type="button"
                disabled={currentIndex === 0}
                onClick={handlePrevious}
                className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 disabled:opacity-40 disabled:cursor-not-allowed rounded text-xs font-bold text-slate-700 cursor-pointer"
              >
                ◀ Prev
              </button>
              <button
                type="button"
                disabled={currentIndex === ALL_SECTION_IDS.length - 1}
                onClick={handleNext}
                className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 disabled:opacity-40 disabled:cursor-not-allowed rounded text-xs font-bold text-slate-700 cursor-pointer"
              >
                Next ▶
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* =========================================================================
          2. ACTIVE SECTION VIEW CONTAINER (APPRAISAL SCREEN STYLE)
         ========================================================================= */}
      <div className="no-print">
        {/* SECTION 1: GUIDELINES (FIRST PAGE SHOWN BY DEFAULT, NO DRAFT BUTTON) */}
        {activeSection === 'sec-guidelines' && (
          <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden space-y-6 p-5 sm:p-7">
            {/* Section Header (No draft button/badge) */}
            <div className="border-b border-slate-200 pb-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-800 flex items-center justify-center shrink-0">
                  <BookOpen className="w-5 h-5 text-blue-700" />
                </div>
                <div>
                  <h2 className="text-base sm:text-lg font-bold text-slate-900">
                    KRA & KPI Chart Guidelines & Institutional Framework
                  </h2>
                  <p className="text-xs text-slate-500">
                    Official Statutory Guidelines – Dr. D. Y. Patil Pratishthan Institutes
                  </p>
                </div>
              </div>
            </div>

            {/* Official Guidelines Cards */}
            <div className="bg-blue-50/50 border border-blue-200 rounded-xl p-5 space-y-4">
              <h3 className="font-bold text-sm text-blue-950 uppercase tracking-wide flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-blue-700" />
                <span>Statutory Guidelines (Form Enclosure-IV)</span>
              </h3>
              <div className="grid grid-cols-1 gap-3 text-xs text-slate-800 leading-relaxed">
                <div className="p-3.5 bg-white rounded-lg border border-blue-100 shadow-2xs flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-900 font-bold flex items-center justify-center shrink-0 text-xs">
                    1
                  </span>
                  <div>
                    <strong className="text-slate-900">Consultation with HoD:</strong> The Criteria
                    and KRAs have been defined based on the expectations from the faculty. Faculty is
                    required to set the KPIs in consultation with Supervisory Head/ HoD in the
                    beginning of the Academic Year.
                  </div>
                </div>

                <div className="p-3.5 bg-white rounded-lg border border-blue-100 shadow-2xs flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-900 font-bold flex items-center justify-center shrink-0 text-xs">
                    2
                  </span>
                  <div>
                    <strong className="text-slate-900">Potential & Budget Alignment:</strong>{' '}
                    Supervisory Head/ HoD is to assist the faculty to set the KPIs for the AY,
                    keeping in mind the potential of individual faculty and yearly plans set by the
                    Institute as well as availability of budget.
                  </div>
                </div>

                <div className="p-3.5 bg-white rounded-lg border border-blue-100 shadow-2xs flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-900 font-bold flex items-center justify-center shrink-0 text-xs">
                    3
                  </span>
                  <div>
                    <strong className="text-slate-900">Biannual Review Cycle:</strong> Supervisory
                    Head/ HoD is to review the attainment of KPIs along with faculty, twice viz end of
                    1st as well as end of 2nd Semester in the Academic Year.
                  </div>
                </div>

                <div className="p-3.5 bg-white rounded-lg border border-blue-100 shadow-2xs flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-900 font-bold flex items-center justify-center shrink-0 text-xs">
                    4
                  </span>
                  <div>
                    <strong className="text-slate-900">Intervention in Case of Difficulty:</strong> In
                    case of difficulty in the attainments of KPI(s) by faculty, Sup Head/ HoD to find
                    the ways for fulfillment of KPI(s).
                  </div>
                </div>

                <div className="p-3.5 bg-white rounded-lg border border-blue-100 shadow-2xs flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-900 font-bold flex items-center justify-center shrink-0 text-xs">
                    5
                  </span>
                  <div>
                    <strong className="text-slate-900">Cadre Differentiation:</strong> The premises
                    defined for various cadres in the Criteria of KRAs, as per the Annual Appraisal
                    Report must be kept in mind while finalising the KPIs.
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Actions Bar */}
            <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs text-slate-500 font-medium">Page 1 of 10 • Statutory Guidelines</span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={true}
                  className="px-3.5 py-1.5 bg-slate-100 opacity-40 cursor-not-allowed text-slate-500 rounded-lg text-xs font-bold flex items-center gap-1"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  <span>Previous</span>
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="px-4 py-1.5 bg-blue-700 hover:bg-blue-800 text-white rounded-lg text-xs font-bold transition flex items-center gap-1 cursor-pointer shadow-xs"
                >
                  <span>Next: Basic Profile</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* SECTION 2: INSTITUTIONAL & FACULTY INFORMATION */}
        {activeSection === 'sec-header' && (
          <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden space-y-6 p-5 sm:p-7">
            {/* Section Header */}
            <div className="border-b border-slate-200 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-800 flex items-center justify-center shrink-0">
                  <Building2 className="w-5 h-5 text-blue-700" />
                </div>
                <div>
                  <h2 className="text-base sm:text-lg font-bold text-slate-900">
                    Institutional & Faculty Information Header
                  </h2>
                  <p className="text-xs text-slate-500">
                    Official Identification Data for Dr. D. Y. Patil College of Engineering Akurdi
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {dirtySections.has('sec-header') && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-800 border border-amber-300">
                    <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
                    Unsaved Edits
                  </span>
                )}
                {formData.lastSavedTimestamps['sec-header'] && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    Draft Saved: {formData.lastSavedTimestamps['sec-header']}
                  </span>
                )}
              </div>
            </div>

            {/* Form Fields */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="space-y-1">
                <label className="font-bold text-slate-700">Name of the Institute:</label>
                <input
                  type="text"
                  value={formData.instituteName}
                  onChange={(e) => {
                    setFormData({ ...formData, instituteName: e.target.value });
                    markDirty('sec-header');
                  }}
                  className="w-full p-2.5 border border-slate-300 rounded-lg focus:ring-1 focus:ring-blue-500 focus:outline-none font-semibold text-slate-900 bg-slate-50"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700">Name of Department:</label>
                <input
                  type="text"
                  value={formData.department}
                  onChange={(e) => {
                    setFormData({ ...formData, department: e.target.value });
                    markDirty('sec-header');
                  }}
                  className="w-full p-2.5 border border-slate-300 rounded-lg focus:ring-1 focus:ring-blue-500 focus:outline-none font-semibold text-slate-900"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700">Academic Year / Semester:</label>
                <input
                  type="text"
                  value={formData.acadYearSemester}
                  onChange={(e) => {
                    setFormData({ ...formData, acadYearSemester: e.target.value });
                    markDirty('sec-header');
                  }}
                  className="w-full p-2.5 border border-slate-300 rounded-lg focus:ring-1 focus:ring-blue-500 focus:outline-none font-semibold text-slate-900"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700">Name of Faculty:</label>
                <input
                  type="text"
                  value={formData.facultyName}
                  onChange={(e) => {
                    setFormData({ ...formData, facultyName: e.target.value });
                    markDirty('sec-header');
                  }}
                  className="w-full p-2.5 border border-slate-300 rounded-lg focus:ring-1 focus:ring-blue-500 focus:outline-none font-bold text-slate-900"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700">Designation:</label>
                <input
                  type="text"
                  value={formData.designation}
                  onChange={(e) => {
                    setFormData({ ...formData, designation: e.target.value });
                    markDirty('sec-header');
                  }}
                  className="w-full p-2.5 border border-slate-300 rounded-lg focus:ring-1 focus:ring-blue-500 focus:outline-none font-semibold text-slate-900"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-700">Type of Appointment:</label>
                <input
                  type="text"
                  value={formData.appointmentType}
                  onChange={(e) => {
                    setFormData({ ...formData, appointmentType: e.target.value });
                    markDirty('sec-header');
                  }}
                  className="w-full p-2.5 border border-slate-300 rounded-lg focus:ring-1 focus:ring-blue-500 focus:outline-none font-semibold text-slate-900"
                />
              </div>

              <div className="space-y-1.5 md:col-span-2">
                <label className="font-bold text-slate-700 block">
                  Date of Joining Institute:
                </label>
                <FormattedDateInput
                  value={formData.dateOfJoining}
                  onChange={(val) => {
                    setFormData({ ...formData, dateOfJoining: val });
                    markDirty('sec-header');
                  }}
                  showTodayButton={true}
                />
              </div>
            </div>

            {/* Bottom Actions Bar: Save draft on left, Previous beside Next on right */}
            <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() =>
                  handleSaveSectionDraft('sec-header', 'Section 2: Basic & Institutional Profile')
                }
                className="px-3.5 py-1.5 bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 rounded-lg text-xs font-bold transition flex items-center gap-1.5 cursor-pointer shadow-2xs"
              >
                <Save className="w-3.5 h-3.5 text-blue-700" />
                <span>Save as Draft (Header Info)</span>
              </button>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrevious}
                  className="px-3.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-bold transition flex items-center gap-1 cursor-pointer"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  <span>Previous: Guidelines</span>
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="px-4 py-1.5 bg-blue-700 hover:bg-blue-800 text-white rounded-lg text-xs font-bold transition flex items-center gap-1 cursor-pointer shadow-xs"
                >
                  <span>Next: Criteria 1</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* SECTION 3: CRITERIA 1 - TEACHING & LEARNING (1a - 1o) */}
        {activeSection === 'sec-a1' && (
          <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden space-y-6 p-5 sm:p-7">
            {/* Section Header */}
            <div className="border-b border-slate-200 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-800 flex items-center justify-center shrink-0">
                  <BookOpen className="w-5 h-5 text-blue-700" />
                </div>
                <div>
                  <h2 className="text-base sm:text-lg font-bold text-slate-900">
                    Criteria 1: Teaching & Learning Process & Academics (1a – 1o)
                  </h2>
                  <p className="text-xs text-slate-500">
                    15 Key Result Areas covering curriculum delivery, lesson plans, slow/advanced learners, and ICT tools
                  </p>
                </div>
              </div>
              {formData.lastSavedTimestamps['sec-a1'] && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  Draft Saved: {formData.lastSavedTimestamps['sec-a1']}
                </span>
              )}
            </div>

            {renderInteractiveTable(
              criteria1Rows,
              'Teaching & Learning Process & Academics'
            )}

            {/* Bottom Actions Bar: Save draft on left, Previous beside Next on right */}
            <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() =>
                  handleSaveSectionDraft(
                    'sec-a1',
                    'Criteria 1: Teaching & Learning Process & Academics'
                  )
                }
                className="px-3.5 py-1.5 bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 rounded-lg text-xs font-bold transition flex items-center gap-1.5 cursor-pointer shadow-2xs"
              >
                <Save className="w-3.5 h-3.5 text-blue-700" />
                <span>Save as Draft (Criteria 1)</span>
              </button>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrevious}
                  className="px-3.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-bold transition flex items-center gap-1 cursor-pointer"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  <span>Previous: Basic Profile</span>
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="px-4 py-1.5 bg-blue-700 hover:bg-blue-800 text-white rounded-lg text-xs font-bold transition flex items-center gap-1 cursor-pointer shadow-xs"
                >
                  <span>Next: Criteria 2</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* SECTION 4: CRITERIA 2 - RESEARCH & INNOVATION (2a - 2k) */}
        {activeSection === 'sec-a2' && (
          <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden space-y-6 p-5 sm:p-7">
            {/* Section Header */}
            <div className="border-b border-slate-200 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-100 text-indigo-800 flex items-center justify-center shrink-0">
                  <FlaskConical className="w-5 h-5 text-indigo-700" />
                </div>
                <div>
                  <h2 className="text-base sm:text-lg font-bold text-slate-900">
                    Criteria 2: Research, Innovation, Collaboration & Industry Connect (2a – 2k)
                  </h2>
                  <p className="text-xs text-slate-500">
                    11 Key Result Areas covering Scopus/WoS publications, patents, MoUs, consultancy, and grants
                  </p>
                </div>
              </div>
              {formData.lastSavedTimestamps['sec-a2'] && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  Draft Saved: {formData.lastSavedTimestamps['sec-a2']}
                </span>
              )}
            </div>

            {renderInteractiveTable(
              criteria2Rows,
              'Research, Innovation, Collaboration & Industry Connect'
            )}

            {/* Bottom Actions Bar: Save draft on left, Previous beside Next on right */}
            <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() =>
                  handleSaveSectionDraft(
                    'sec-a2',
                    'Criteria 2: Research, Innovation & Industry Connect'
                  )
                }
                className="px-3.5 py-1.5 bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 rounded-lg text-xs font-bold transition flex items-center gap-1.5 cursor-pointer shadow-2xs"
              >
                <Save className="w-3.5 h-3.5 text-blue-700" />
                <span>Save as Draft (Criteria 2)</span>
              </button>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrevious}
                  className="px-3.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-bold transition flex items-center gap-1 cursor-pointer"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  <span>Previous: Criteria 1</span>
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="px-4 py-1.5 bg-blue-700 hover:bg-blue-800 text-white rounded-lg text-xs font-bold transition flex items-center gap-1 cursor-pointer shadow-xs"
                >
                  <span>Next: Criteria 3</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* SECTION 5: CRITERIA 3 - PROFESSIONAL DEVELOPMENT (3a - 3h) */}
        {activeSection === 'sec-a3' && (
          <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden space-y-6 p-5 sm:p-7">
            {/* Section Header */}
            <div className="border-b border-slate-200 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0">
                  <GraduationCap className="w-5 h-5 text-emerald-700" />
                </div>
                <div>
                  <h2 className="text-base sm:text-lg font-bold text-slate-900">
                    Criteria 3: Career / Professional Development (3a – 3h)
                  </h2>
                  <p className="text-xs text-slate-500">
                    8 Key Result Areas covering FDP/STTPs, conferences, industrial training, and Swayam/NPTEL courses
                  </p>
                </div>
              </div>
              {formData.lastSavedTimestamps['sec-a3'] && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  Draft Saved: {formData.lastSavedTimestamps['sec-a3']}
                </span>
              )}
            </div>

            {renderInteractiveTable(
              criteria3Rows,
              'Career / Professional Development'
            )}

            {/* Bottom Actions Bar: Save draft on left, Previous beside Next on right */}
            <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() =>
                  handleSaveSectionDraft(
                    'sec-a3',
                    'Criteria 3: Career / Professional Development'
                  )
                }
                className="px-3.5 py-1.5 bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 rounded-lg text-xs font-bold transition flex items-center gap-1.5 cursor-pointer shadow-2xs"
              >
                <Save className="w-3.5 h-3.5 text-blue-700" />
                <span>Save as Draft (Criteria 3)</span>
              </button>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrevious}
                  className="px-3.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-bold transition flex items-center gap-1 cursor-pointer"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  <span>Previous: Criteria 2</span>
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="px-4 py-1.5 bg-blue-700 hover:bg-blue-800 text-white rounded-lg text-xs font-bold transition flex items-center gap-1 cursor-pointer shadow-xs"
                >
                  <span>Next: Criteria 4</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* SECTION 6: CRITERIA 4 - ADMINISTRATION (4a - 4e) */}
        {activeSection === 'sec-a4' && (
          <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden space-y-6 p-5 sm:p-7">
            {/* Section Header */}
            <div className="border-b border-slate-200 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center shrink-0">
                  <Briefcase className="w-5 h-5 text-amber-700" />
                </div>
                <div>
                  <h2 className="text-base sm:text-lg font-bold text-slate-900">
                    Criteria 4: Administration / Executive Responsibilities & Accreditations (4a – 4e)
                  </h2>
                  <p className="text-xs text-slate-500">
                    5 Key Result Areas covering department/institute governance, NAAC/NBA criteria leads, and documentation
                  </p>
                </div>
              </div>
              {formData.lastSavedTimestamps['sec-a4'] && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  Draft Saved: {formData.lastSavedTimestamps['sec-a4']}
                </span>
              )}
            </div>

            {renderInteractiveTable(
              criteria4Rows,
              'Administration/ Executive Responsibilities at Dept/ Institute/ campus level & Accreditations'
            )}

            {/* Bottom Actions Bar: Save draft on left, Previous beside Next on right */}
            <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() =>
                  handleSaveSectionDraft(
                    'sec-a4',
                    'Criteria 4: Administration & Accreditations'
                  )
                }
                className="px-3.5 py-1.5 bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 rounded-lg text-xs font-bold transition flex items-center gap-1.5 cursor-pointer shadow-2xs"
              >
                <Save className="w-3.5 h-3.5 text-blue-700" />
                <span>Save as Draft (Criteria 4)</span>
              </button>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrevious}
                  className="px-3.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-bold transition flex items-center gap-1 cursor-pointer"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  <span>Previous: Criteria 3</span>
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="px-4 py-1.5 bg-blue-700 hover:bg-blue-800 text-white rounded-lg text-xs font-bold transition flex items-center gap-1 cursor-pointer shadow-xs"
                >
                  <span>Next: Criteria 5</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* SECTION 7: CRITERIA 5 - STUDENT SUPPORT & OUTREACH (5a - 5g) */}
        {activeSection === 'sec-a5' && (
          <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden space-y-6 p-5 sm:p-7">
            {/* Section Header */}
            <div className="border-b border-slate-200 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-purple-100 text-purple-800 flex items-center justify-center shrink-0">
                  <Users2 className="w-5 h-5 text-purple-700" />
                </div>
                <div>
                  <h2 className="text-base sm:text-lg font-bold text-slate-900">
                    Criteria 5: Student Support & Extension/ Outreach Activities (5a – 5g)
                  </h2>
                  <p className="text-xs text-slate-500">
                    7 Key Result Areas covering BoS membership, mentoring other institutes, UBA/NSS drives, and alumni engagement
                  </p>
                </div>
              </div>
              {formData.lastSavedTimestamps['sec-a5'] && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  Draft Saved: {formData.lastSavedTimestamps['sec-a5']}
                </span>
              )}
            </div>

            {renderInteractiveTable(
              criteria5Rows,
              'Student Support & Extension/ Outreach Activities'
            )}

            {/* Bottom Actions Bar: Save draft on left, Previous beside Next on right */}
            <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() =>
                  handleSaveSectionDraft(
                    'sec-a5',
                    'Criteria 5: Student Support & Outreach'
                  )
                }
                className="px-3.5 py-1.5 bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 rounded-lg text-xs font-bold transition flex items-center gap-1.5 cursor-pointer shadow-2xs"
              >
                <Save className="w-3.5 h-3.5 text-blue-700" />
                <span>Save as Draft (Criteria 5)</span>
              </button>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrevious}
                  className="px-3.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-bold transition flex items-center gap-1 cursor-pointer"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  <span>Previous: Criteria 4</span>
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="px-4 py-1.5 bg-blue-700 hover:bg-blue-800 text-white rounded-lg text-xs font-bold transition flex items-center gap-1 cursor-pointer shadow-xs"
                >
                  <span>Next: Section B</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* SECTION 8: SECTION B - ROLES & RESPONSIBILITIES */}
        {activeSection === 'sec-b' && (
          <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden space-y-6 p-5 sm:p-7">
            {/* Section Header */}
            <div className="border-b border-slate-200 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-800 flex items-center justify-center shrink-0">
                  <FileText className="w-5 h-5 text-blue-700" />
                </div>
                <div>
                  <h2 className="text-base sm:text-lg font-bold text-slate-900">
                    Section B: Roles & Responsibilities
                  </h2>
                  <p className="text-xs text-slate-500">
                    Define your comprehensive roles and responsibilities in the Academic Year
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {dirtySections.has('sec-b') && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-800 border border-amber-300">
                    <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
                    Unsaved Edits
                  </span>
                )}
                {formData.lastSavedTimestamps['sec-b'] && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    Draft Saved: {formData.lastSavedTimestamps['sec-b']}
                  </span>
                )}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-700 block">
                Define your Roles and Responsibilities in the Academic Year:
              </label>
              <textarea
                rows={8}
                value={formData.rolesAndResponsibilities}
                onChange={(e) => {
                  setFormData({ ...formData, rolesAndResponsibilities: e.target.value });
                  markDirty('sec-b');
                }}
                placeholder="Define your comprehensive academic, administrative, and research roles and responsibilities in the Academic Year..."
                className="w-full p-3.5 text-xs border border-slate-300 rounded-xl focus:border-blue-600 focus:bg-white focus:ring-1 focus:ring-blue-500 focus:outline-none resize-y leading-relaxed text-slate-900 bg-slate-50/50"
              />
            </div>

            {/* Bottom Actions Bar: Save draft on left, Previous beside Next on right */}
            <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() =>
                  handleSaveSectionDraft('sec-b', 'Section B: Roles & Responsibilities')
                }
                className="px-3.5 py-1.5 bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 rounded-lg text-xs font-bold transition flex items-center gap-1.5 cursor-pointer shadow-2xs"
              >
                <Save className="w-3.5 h-3.5 text-blue-700" />
                <span>Save as Draft (Section B)</span>
              </button>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrevious}
                  className="px-3.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-bold transition flex items-center gap-1 cursor-pointer"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  <span>Previous: Criteria 5</span>
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="px-4 py-1.5 bg-blue-700 hover:bg-blue-800 text-white rounded-lg text-xs font-bold transition flex items-center gap-1 cursor-pointer shadow-xs"
                >
                  <span>Next: Section C</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* SECTION 9: SECTION C - ANY ADDITIONAL GOALS / PLANS */}
        {activeSection === 'sec-c' && (
          <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden space-y-6 p-5 sm:p-7">
            {/* Section Header */}
            <div className="border-b border-slate-200 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-800 flex items-center justify-center shrink-0">
                  <FileSpreadsheet className="w-5 h-5 text-blue-700" />
                </div>
                <div>
                  <h2 className="text-base sm:text-lg font-bold text-slate-900">
                    Section C: Any Additional Goals / Plans
                  </h2>
                  <p className="text-xs text-slate-500">
                    Write your plans beyond KPIs, if any
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {dirtySections.has('sec-c') && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-800 border border-amber-300">
                    <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
                    Unsaved Edits
                  </span>
                )}
                {formData.lastSavedTimestamps['sec-c'] && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    Draft Saved: {formData.lastSavedTimestamps['sec-c']}
                  </span>
                )}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-700 block">
                Write your plans beyond KPIs, if any:
              </label>
              <textarea
                rows={8}
                value={formData.additionalGoalsAndPlans}
                onChange={(e) => {
                  setFormData({ ...formData, additionalGoalsAndPlans: e.target.value });
                  markDirty('sec-c');
                }}
                placeholder="Write your plans beyond KPIs, if any..."
                className="w-full p-3.5 text-xs border border-slate-300 rounded-xl focus:border-blue-600 focus:bg-white focus:ring-1 focus:ring-blue-500 focus:outline-none resize-y leading-relaxed text-slate-900 bg-slate-50/50"
              />
            </div>

            {/* Bottom Actions Bar: Save draft on left, Previous beside Next on right */}
            <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() =>
                  handleSaveSectionDraft('sec-c', 'Section C: Additional Goals & Plans')
                }
                className="px-3.5 py-1.5 bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 rounded-lg text-xs font-bold transition flex items-center gap-1.5 cursor-pointer shadow-2xs"
              >
                <Save className="w-3.5 h-3.5 text-blue-700" />
                <span>Save as Draft (Section C)</span>
              </button>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrevious}
                  className="px-3.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-bold transition flex items-center gap-1 cursor-pointer"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  <span>Previous: Section B</span>
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="px-4 py-1.5 bg-blue-700 hover:bg-blue-800 text-white rounded-lg text-xs font-bold transition flex items-center gap-1 cursor-pointer shadow-xs"
                >
                  <span>Next: Signatures</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* SECTION 10: SIGNATURES (MATCHING UPLOADED FORM UI WITH PHYSICAL SIGNING SPACE) */}
        {activeSection === 'sec-signatures' && (
          <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden space-y-6 p-5 sm:p-7">
            {/* Section Header */}
            <div className="border-b border-slate-200 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-800 flex items-center justify-center shrink-0">
                  <FileSignature className="w-5 h-5 text-blue-700" />
                </div>
                <div>
                  <h2 className="text-base sm:text-lg font-bold text-slate-900">
                    Signatures
                  </h2>
                  <p className="text-xs text-slate-500">
                    Faculty, Supervisory Head/ HoD, and Principal Signatures as per Pratishthan Institutes Chart
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {dirtySections.has('sec-signatures') && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-800 border border-amber-300">
                    <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
                    Unsaved Edits
                  </span>
                )}
                {formData.lastSavedTimestamps['sec-signatures'] && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    Draft Saved: {formData.lastSavedTimestamps['sec-signatures']}
                  </span>
                )}
              </div>
            </div>

            {/* Signature UI as per uploaded form: With generous vertical physical signing space */}
            <div className="p-6 border-2 border-black bg-white rounded-lg space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-xs text-black">
                {/* 1. Faculty Signature & Date */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="text-slate-900">1. Faculty Signature:</span>
                    <span className="text-[11px] text-slate-500 italic">Space for physical pen signature</span>
                  </div>
                  {/* Generous physical signature box */}
                  <div className="h-20 border-b-2 border-black bg-slate-50/50 rounded-t flex flex-col justify-end p-2">
                    <span className="text-[11px] text-slate-400 select-none">✍ Sign Here in Ink</span>
                  </div>
                  <div className="flex items-center justify-between text-xs pt-1">
                    <span className="font-semibold text-slate-600">Faculty Name:</span>
                    <span className="font-serif italic font-bold text-slate-900 text-sm">
                      {formData.facultyName}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-600">Designation:</span>
                    <span className="font-medium text-slate-800">{formData.designation}</span>
                  </div>
                  <div className="flex items-center gap-2 pt-2 border-t border-slate-200">
                    <span className="font-bold text-slate-900 shrink-0">Date:</span>
                    <FormattedDateInput
                      value={formData.facultySignatureDate}
                      onChange={(val) => {
                        setFormData({
                          ...formData,
                          facultySignatureDate: val,
                        });
                        markDirty('sec-signatures');
                      }}
                      variant="underline"
                      showTodayButton={true}
                    />
                  </div>
                </div>

                {/* 2. Supervisory Head/HoD Signature & Principal */}
                <div className="space-y-6">
                  {/* Supervisory Head/HoD */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-xs font-bold">
                      <span className="text-slate-900">2. Supervisory Head / HoD Signature:</span>
                      <span className="text-[11px] text-slate-500 italic">Department Stamp &amp; Signature</span>
                    </div>
                    {/* Generous physical signature box */}
                    <div className="h-20 border-b-2 border-black bg-slate-50/50 rounded-t flex flex-col justify-end p-2">
                      <span className="text-[11px] text-slate-400 select-none">✍ HoD Signature &amp; Department Stamp</span>
                    </div>
                    <div className="flex items-center justify-between text-xs pt-1">
                      <span className="font-semibold text-slate-600">Name:</span>
                      <span className="font-serif italic font-bold text-indigo-950 text-sm">
                        {formData.supervisorName}
                      </span>
                    </div>
                  </div>

                  {/* Principal */}
                  <div className="space-y-3 pt-4 border-t border-slate-200">
                    <div className="flex items-center justify-between text-xs font-bold">
                      <span className="text-slate-900">3. Principal:</span>
                      <span className="text-[11px] text-slate-500 italic">Institute Seal &amp; Signature</span>
                    </div>
                    {/* Generous physical signature box */}
                    <div className="h-20 border-b-2 border-black bg-slate-50/50 rounded-t flex flex-col justify-end p-2">
                      <span className="text-[11px] text-slate-400 select-none">✍ Principal Signature &amp; College Seal</span>
                    </div>
                    <div className="flex items-center justify-between text-xs pt-1">
                      <span className="font-semibold text-slate-600">Principal Name:</span>
                      <span className="font-serif italic font-bold text-slate-900 text-sm">
                        {formData.principalName}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Actions Bar: Save draft on left, Previous beside Next/Print on right */}
            <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    handleSaveSectionDraft(
                      'sec-signatures',
                      'Section 10: Signatures'
                    )
                  }
                  className="px-3.5 py-1.5 bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 rounded-lg text-xs font-bold transition flex items-center gap-1.5 cursor-pointer shadow-2xs"
                >
                  <Save className="w-3.5 h-3.5 text-blue-700" />
                  <span>Save as Draft (Signatures)</span>
                </button>
                <button
                  type="button"
                  onClick={handleSaveAllDraft}
                  className="px-3.5 py-1.5 bg-blue-50 hover:bg-blue-100 text-blue-900 border border-blue-200 rounded-lg text-xs font-bold transition flex items-center gap-1.5 cursor-pointer"
                >
                  <Save className="w-3.5 h-3.5 text-blue-700" />
                  <span>Save All Drafts</span>
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrevious}
                  className="px-3.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-bold transition flex items-center gap-1 cursor-pointer"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  <span>Previous: Section C</span>
                </button>
                <button
                  type="button"
                  onClick={() => setIsPreviewOpen(true)}
                  className="px-3.5 py-1.5 bg-indigo-700 hover:bg-indigo-800 text-white rounded-lg text-xs font-bold transition flex items-center gap-1.5 cursor-pointer shadow-xs"
                  title="Preview complete official form filled with your data before printing"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>Preview Form</span>
                </button>
                <button
                  type="button"
                  disabled={isDownloadingPdf}
                  onClick={handleDownloadPdf}
                  className="px-4 py-1.5 bg-emerald-700 hover:bg-emerald-800 active:bg-emerald-900 disabled:opacity-60 disabled:cursor-not-allowed text-white rounded-lg text-xs font-bold transition flex items-center gap-1.5 cursor-pointer shadow-xs hover:shadow"
                  title="Download complete official form in PDF format directly to your device"
                >
                  {isDownloadingPdf ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>Downloading PDF...</span>
                    </>
                  ) : (
                    <>
                      <FileDown className="w-3.5 h-3.5" />
                      <span>Download Form (PDF)</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* =========================================================================
          3. COMPLETE PRINTABLE DOCUMENT (HIDDEN ON SCREEN, REVEALED ON PRINT)
          Prints the complete official form as it is exactly matching the Pratishthan PDF
         ========================================================================= */}
      <div id="kra-kpi-official-print-area" className="kra-kpi-print-area w-full text-black space-y-6">
        {/* PAGE 1: HEADER & SECTION A CRITERIA 1 */}
        <div className="space-y-4">
          {/* Header Table */}
          <table className="w-full text-xs border-2 border-black border-collapse print-table">
            <tbody>
              <tr className="bg-slate-100 font-black text-center border-b-2 border-black">
                <td
                  colSpan={3}
                  className="p-2 text-center text-sm uppercase tracking-wide font-black font-serif"
                >
                  KRA AND KPI CHART FOR FACULTY AT PRATISTHAN INSTITUTES
                </td>
              </tr>
              <tr className="border-b border-black">
                <td className="p-2 border-r border-black w-5/12 font-semibold">
                  <strong>Name of the Institute:</strong> {formData.instituteName}
                </td>
                <td className="p-2 border-r border-black w-4/12 font-semibold">
                  <strong>Name of Department:</strong> {formData.department}
                </td>
                <td className="p-2 w-3/12 font-semibold">
                  <strong>Acad Year / Semester:</strong> {formData.acadYearSemester}
                </td>
              </tr>
              <tr className="border-b border-black">
                <td className="p-2 border-r border-black font-semibold" colSpan={2}>
                  <strong>Name of Faculty:</strong> {formData.facultyName}
                </td>
                <td className="p-2 font-semibold">
                  <strong>Designation:</strong> {formData.designation}
                </td>
              </tr>
              <tr className="border-b-2 border-black">
                <td className="p-2 border-r border-black font-semibold" colSpan={2}>
                  <strong>Date of Joining Institute (DD/MM/YYYY):</strong> {formData.dateOfJoining}
                </td>
                <td className="p-2 font-semibold">
                  <strong>Type of Appointment:</strong> {formData.appointmentType}
                </td>
              </tr>
              <tr className="bg-slate-200 font-black text-center border-b-2 border-black">
                <td
                  colSpan={3}
                  className="p-1.5 text-center text-xs uppercase tracking-wider font-black"
                >
                  SECTION A: TABULATION OF DETAILS OF KPI
                </td>
              </tr>
            </tbody>
          </table>

          {/* Table Criteria 1 */}
          <table className="w-full text-xs border border-black border-collapse print-table">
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
                <th rowSpan={2} className="p-1.5 border-r border-black w-4/12 text-left">
                  KPIs – Semester 1
                </th>
                <th colSpan={2} className="p-1 border-black text-center">
                  Review by Supervisor – End of Sem 1
                </th>
              </tr>
              <tr className="bg-slate-50 font-bold text-center border-b border-black">
                <th className="p-1 border-r border-black w-24 text-center">End of Sem 1</th>
                <th className="p-1 border-black w-24 text-center">End of Sem 2</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black">
              {criteria1Rows.map((row, idx) => (
                <tr key={row.id} className="border-b border-black">
                  <td className="p-1.5 border-r border-black text-center font-bold align-top">
                    {row.sNo}
                  </td>
                  {idx === 0 && (
                    <td
                      rowSpan={criteria1Rows.length}
                      className="p-2 border-r border-black font-bold text-center align-middle bg-slate-50/60 leading-snug"
                    >
                      <div className="font-bold text-xs uppercase tracking-tight text-black">
                        Teaching & Learning Process & Academics
                      </div>
                    </td>
                  )}
                  <td className="p-1.5 border-r border-black align-top font-medium leading-relaxed">
                    {row.kra}
                  </td>
                  <td className="p-1.5 border-r border-black align-top whitespace-pre-wrap leading-relaxed text-[11px]">
                    {row.kpiSemester1 || '—'}
                  </td>
                  <td className="p-1.5 border-r border-black align-top whitespace-pre-wrap leading-relaxed text-[11px]">
                    {row.reviewSupervisorSem1 || '—'}
                  </td>
                  <td className="p-1.5 border-black align-top whitespace-pre-wrap leading-relaxed text-[11px]">
                    {row.reviewSupervisorSem2 || '—'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* PAGE 2: CRITERIA 2 & 3 */}
        <div className="space-y-4 page-break-before">
          {/* Criteria 2 */}
          <table className="w-full text-xs border border-black border-collapse print-table">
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
                <th rowSpan={2} className="p-1.5 border-r border-black w-4/12 text-left">
                  KPIs – Semester 1
                </th>
                <th colSpan={2} className="p-1 border-black text-center">
                  Review by Supervisor – End of Sem 1
                </th>
              </tr>
              <tr className="bg-slate-50 font-bold text-center border-b border-black">
                <th className="p-1 border-r border-black w-24 text-center">End of Sem 1</th>
                <th className="p-1 border-black w-24 text-center">End of Sem 2</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black">
              {criteria2Rows.map((row, idx) => (
                <tr key={row.id} className="border-b border-black">
                  <td className="p-1.5 border-r border-black text-center font-bold align-top">
                    {row.sNo}
                  </td>
                  {idx === 0 && (
                    <td
                      rowSpan={criteria2Rows.length}
                      className="p-2 border-r border-black font-bold text-center align-middle bg-slate-50/60 leading-snug"
                    >
                      <div className="font-bold text-xs uppercase tracking-tight text-black">
                        Research, Innovation, Collaboration & Industry Connect
                      </div>
                    </td>
                  )}
                  <td className="p-1.5 border-r border-black align-top font-medium leading-relaxed">
                    {row.kra}
                  </td>
                  <td className="p-1.5 border-r border-black align-top whitespace-pre-wrap leading-relaxed text-[11px]">
                    {row.kpiSemester1 || '—'}
                  </td>
                  <td className="p-1.5 border-r border-black align-top whitespace-pre-wrap leading-relaxed text-[11px]">
                    {row.reviewSupervisorSem1 || '—'}
                  </td>
                  <td className="p-1.5 border-black align-top whitespace-pre-wrap leading-relaxed text-[11px]">
                    {row.reviewSupervisorSem2 || '—'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Criteria 3 */}
          <table className="w-full text-xs border border-black border-collapse print-table">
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
                <th rowSpan={2} className="p-1.5 border-r border-black w-4/12 text-left">
                  KPIs – Semester 1
                </th>
                <th colSpan={2} className="p-1 border-black text-center">
                  Review by Supervisor – End of Sem 1
                </th>
              </tr>
              <tr className="bg-slate-50 font-bold text-center border-b border-black">
                <th className="p-1 border-r border-black w-24 text-center">End of Sem 1</th>
                <th className="p-1 border-black w-24 text-center">End of Sem 2</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black">
              {criteria3Rows.map((row, idx) => (
                <tr key={row.id} className="border-b border-black">
                  <td className="p-1.5 border-r border-black text-center font-bold align-top">
                    {row.sNo}
                  </td>
                  {idx === 0 && (
                    <td
                      rowSpan={criteria3Rows.length}
                      className="p-2 border-r border-black font-bold text-center align-middle bg-slate-50/60 leading-snug"
                    >
                      <div className="font-bold text-xs uppercase tracking-tight text-black">
                        Career / Professional Development
                      </div>
                    </td>
                  )}
                  <td className="p-1.5 border-r border-black align-top font-medium leading-relaxed">
                    {row.kra}
                  </td>
                  <td className="p-1.5 border-r border-black align-top whitespace-pre-wrap leading-relaxed text-[11px]">
                    {row.kpiSemester1 || '—'}
                  </td>
                  <td className="p-1.5 border-r border-black align-top whitespace-pre-wrap leading-relaxed text-[11px]">
                    {row.reviewSupervisorSem1 || '—'}
                  </td>
                  <td className="p-1.5 border-black align-top whitespace-pre-wrap leading-relaxed text-[11px]">
                    {row.reviewSupervisorSem2 || '—'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* PAGE 3: CRITERIA 4 & 5, SECTION B & C */}
        <div className="space-y-4 page-break-before">
          {/* Criteria 4 */}
          <table className="w-full text-xs border border-black border-collapse print-table">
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
                <th rowSpan={2} className="p-1.5 border-r border-black w-4/12 text-left">
                  KPIs – Semester 1
                </th>
                <th colSpan={2} className="p-1 border-black text-center">
                  Review by Supervisor – End of Sem 1
                </th>
              </tr>
              <tr className="bg-slate-50 font-bold text-center border-b border-black">
                <th className="p-1 border-r border-black w-24 text-center">End of Sem 1</th>
                <th className="p-1 border-black w-24 text-center">End of Sem 2</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black">
              {criteria4Rows.map((row, idx) => (
                <tr key={row.id} className="border-b border-black">
                  <td className="p-1.5 border-r border-black text-center font-bold align-top">
                    {row.sNo}
                  </td>
                  {idx === 0 && (
                    <td
                      rowSpan={criteria4Rows.length}
                      className="p-2 border-r border-black font-bold text-center align-middle bg-slate-50/60 leading-snug"
                    >
                      <div className="font-bold text-xs uppercase tracking-tight text-black">
                        Administration/ Executive Responsibilities at Dept/ Institute/ campus level & Accreditations
                      </div>
                    </td>
                  )}
                  <td className="p-1.5 border-r border-black align-top font-medium leading-relaxed">
                    {row.kra}
                  </td>
                  <td className="p-1.5 border-r border-black align-top whitespace-pre-wrap leading-relaxed text-[11px]">
                    {row.kpiSemester1 || '—'}
                  </td>
                  <td className="p-1.5 border-r border-black align-top whitespace-pre-wrap leading-relaxed text-[11px]">
                    {row.reviewSupervisorSem1 || '—'}
                  </td>
                  <td className="p-1.5 border-black align-top whitespace-pre-wrap leading-relaxed text-[11px]">
                    {row.reviewSupervisorSem2 || '—'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Criteria 5 */}
          <table className="w-full text-xs border border-black border-collapse print-table">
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
                <th rowSpan={2} className="p-1.5 border-r border-black w-4/12 text-left">
                  KPIs – Semester 1
                </th>
                <th colSpan={2} className="p-1 border-black text-center">
                  Review by Supervisor – End of Sem 1
                </th>
              </tr>
              <tr className="bg-slate-50 font-bold text-center border-b border-black">
                <th className="p-1 border-r border-black w-24 text-center">End of Sem 1</th>
                <th className="p-1 border-black w-24 text-center">End of Sem 2</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black">
              {criteria5Rows.map((row, idx) => (
                <tr key={row.id} className="border-b border-black">
                  <td className="p-1.5 border-r border-black text-center font-bold align-top">
                    {row.sNo}
                  </td>
                  {idx === 0 && (
                    <td
                      rowSpan={criteria5Rows.length}
                      className="p-2 border-r border-black font-bold text-center align-middle bg-slate-50/60 leading-snug"
                    >
                      <div className="font-bold text-xs uppercase tracking-tight text-black">
                        Student Support & Extension/ Outreach Activities
                      </div>
                    </td>
                  )}
                  <td className="p-1.5 border-r border-black align-top font-medium leading-relaxed">
                    {row.kra}
                  </td>
                  <td className="p-1.5 border-r border-black align-top whitespace-pre-wrap leading-relaxed text-[11px]">
                    {row.kpiSemester1 || '—'}
                  </td>
                  <td className="p-1.5 border-r border-black align-top whitespace-pre-wrap leading-relaxed text-[11px]">
                    {row.reviewSupervisorSem1 || '—'}
                  </td>
                  <td className="p-1.5 border-black align-top whitespace-pre-wrap leading-relaxed text-[11px]">
                    {row.reviewSupervisorSem2 || '—'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Section B */}
          <div className="border-2 border-black">
            <div className="bg-slate-100 p-2 font-bold text-xs uppercase border-b-2 border-black">
              Section B: Roles & Responsibilities(Define your Roles and Responsibilities in the Academic Year)
            </div>
            <div className="p-3 whitespace-pre-wrap leading-relaxed text-xs">
              {formData.rolesAndResponsibilities || '—'}
            </div>
          </div>

          {/* Section C */}
          <div className="border-2 border-black">
            <div className="bg-slate-100 p-2 font-bold text-xs uppercase border-b-2 border-black">
              Section C: Any Additional Goals/ Plans(Write your plans beyond KPIs, if any)
            </div>
            <div className="p-3 whitespace-pre-wrap leading-relaxed text-xs">
              {formData.additionalGoalsAndPlans || '—'}
            </div>
          </div>
        </div>

        {/* PAGE 4: GUIDELINES & SIGNATURES */}
        <div className="space-y-6 page-break-before">
          {/* Guidelines Box */}
          <div className="border-2 border-black p-4 space-y-2 text-xs leading-relaxed">
            <div className="font-bold uppercase tracking-wider underline text-black">
              Guidelines:
            </div>
            <ol className="list-decimal pl-5 space-y-1.5 text-black text-xs font-normal">
              <li>
                The Criteria and KRAs have been defined based on the expectations from the faculty. Faculty is required to set the KPIs in consultation with Supervisory Head/ HoD in the beginning of the Academic Year.
              </li>
              <li>
                Supervisory Head/ HoD is to assist the faculty to set the KPIs for the AY, keeping in mind the potential of individual faculty and yearly plans set by the Institute as well as availability of budget.
              </li>
              <li>
                Supervisory Head/ HoD is to review the attainment of KPIs along with faculty, twice viz end of 1st as well as end of 2nd Semester in the Academic Year.
              </li>
              <li>
                In case of difficulty in the attainments of KPI(s) by faculty, Sup Head/ HoD to find the ways for fulfillment of KPI(s).
              </li>
              <li>
                The premises defined for various cadres in the Criteria of KRAs, as per the Annual Appraisal Report must be kept in mind while finalising the KPIs.
              </li>
            </ol>
          </div>

          {/* Signatures as per uploaded form with generous physical space for hardcopy signing */}
          <div className="pt-6 border-t-2 border-black space-y-6 avoid-page-break">
            <div className="grid grid-cols-2 gap-8 text-xs font-bold text-black">
              {/* Faculty Signature Box */}
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span>1. Faculty Signature:</span>
                  <span className="text-[10px] text-slate-500 italic">(Sign with pen in space below)</span>
                </div>
                {/* Physical blank signing box */}
                <div className="h-20 border-b-2 border-black bg-slate-50/40 rounded-t flex flex-col justify-end p-2">
                  <span className="text-[10px] text-slate-400 select-none">✍ Sign Here</span>
                </div>
                <div className="pt-1 flex items-center justify-between text-xs">
                  <span className="text-slate-600 font-medium">Faculty Name:</span>
                  <span className="font-serif italic font-bold text-slate-900 text-sm">
                    {formData.facultyName}
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-600 font-medium">Designation:</span>
                  <span className="font-semibold text-slate-800">{formData.designation}</span>
                </div>
                <div className="flex items-center gap-2 pt-2 border-t border-black">
                  <span className="font-bold text-xs">Date:</span>
                  <div className="border-b border-black px-2 pb-0.5 font-bold text-xs min-w-[130px]">
                    {formData.facultySignatureDate || 'DD / MM / YYYY'}
                  </div>
                </div>
              </div>

              {/* Supervisory Head/HoD & Principal */}
              <div className="space-y-6">
                {/* Supervisory Head/HoD */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span>2. Supervisory Head / HoD Signature:</span>
                    <span className="text-[10px] text-slate-500 italic">(Signature &amp; Dept Stamp)</span>
                  </div>
                  {/* Physical blank signing box */}
                  <div className="h-20 border-b-2 border-black bg-slate-50/40 rounded-t flex flex-col justify-end p-2">
                    <span className="text-[10px] text-slate-400 select-none">✍ HoD Signature &amp; Department Stamp</span>
                  </div>
                  <div className="pt-1 flex items-center justify-between text-xs">
                    <span className="text-slate-600 font-medium">HoD Name:</span>
                    <span className="font-serif italic font-bold text-slate-900 text-sm">
                      {formData.supervisorName}
                    </span>
                  </div>
                </div>

                {/* Principal */}
                <div className="space-y-3 pt-3 border-t border-black">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span>3. Principal:</span>
                    <span className="text-[10px] text-slate-500 italic">(Signature &amp; Institute Seal)</span>
                  </div>
                  {/* Physical blank signing box */}
                  <div className="h-20 border-b-2 border-black bg-slate-50/40 rounded-t flex flex-col justify-end p-2">
                    <span className="text-[10px] text-slate-400 select-none">✍ Principal Signature &amp; Seal</span>
                  </div>
                  <div className="pt-1 flex items-center justify-between text-xs">
                    <span className="text-slate-600 font-medium">Principal Name:</span>
                    <span className="font-serif italic font-bold text-slate-900 text-sm">
                      {formData.principalName}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* =========================================================================
          4. POPUPS & MODALS: UNSAVED ALERT, CLEAR CONFIRM, & LIVE PRINT PREVIEW
         ========================================================================= */}
      {/* 1. Unsaved Changes Alert Modal */}
      <UnsavedAlertModal
        isOpen={showUnsavedModal}
        onClose={() => {
          setShowUnsavedModal(false);
          setPendingTargetSection(null);
        }}
        currentSectionTitle={
          SECTION_OPTIONS.find((s) => s.id === activeSection)?.label || activeSection
        }
        targetSectionTitle={
          SECTION_OPTIONS.find((s) => s.id === pendingTargetSection)?.label ||
          pendingTargetSection ||
          undefined
        }
        onSaveAndProceed={handleSaveAndProceedFromModal}
        onProceedWithoutSaving={handleProceedWithoutSavingFromModal}
      />

      {/* 2. Clear All Sections Confirmation Modal */}
      <ClearAllConfirmModal
        isOpen={showClearConfirmModal}
        onClose={() => setShowClearConfirmModal(false)}
        onConfirmClear={handleConfirmClearAll}
      />

      {/* 3. Official Form Print & Download Preview Modal */}
      <KpiFormPreviewModal
        isOpen={isPreviewOpen}
        onClose={() => setIsPreviewOpen(false)}
        onPrint={handlePrint}
        onDownloadPdf={handleDownloadPdf}
        isDownloading={isDownloadingPdf}
        formData={formData}
        criteria1Rows={criteria1Rows}
        criteria2Rows={criteria2Rows}
        criteria3Rows={criteria3Rows}
        criteria4Rows={criteria4Rows}
        criteria5Rows={criteria5Rows}
      />
    </div>
  );
};
