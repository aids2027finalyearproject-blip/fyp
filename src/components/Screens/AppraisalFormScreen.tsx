import React, { useState } from 'react';
import {
  Printer,
  FileDown,
  Loader2,
  Eye,
  Save,
  Trash2,
  AlertTriangle,
  HelpCircle,
  ChevronRight,
  CheckCircle2,
  BookOpen,
  X,
  FileText,
} from 'lucide-react';
import { AppraisalRecord, UserProfile, UserRole } from '../../types';
import { FacultyCadre } from './AppraisalSections/SectionIIView';
import { UnsavedAlertModal } from '../Modals/UnsavedAlertModal';
import { ClearAllConfirmModal } from '../Modals/ClearAllConfirmModal';
import { downloadElementAsPdf } from '../../utils/pdfDownloadHelper';

// Modular Section Components
import { SectionIView } from './AppraisalSections/SectionIView';
import { SectionIIView } from './AppraisalSections/SectionIIView';
import { SectionIIIView } from './AppraisalSections/SectionIIIView';
import { SectionIVAView } from './AppraisalSections/SectionIVAView';
import { SectionIVBView } from './AppraisalSections/SectionIVBView';
import { SectionIVCView } from './AppraisalSections/SectionIVCView';
import { SectionIVDView } from './AppraisalSections/SectionIVDView';
import { SectionIVEView } from './AppraisalSections/SectionIVEView';
import { SectionIVFView } from './AppraisalSections/SectionIVFView';
import { SectionIVGView } from './AppraisalSections/SectionIVGView';
import { SectionVView } from './AppraisalSections/SectionVView';
import { SectionVIView } from './AppraisalSections/SectionVIView';
import { CompletePrintableAppraisal } from './AppraisalSections/CompletePrintableAppraisal';

interface AppraisalFormScreenProps {
  recordsBySection: Record<string, AppraisalRecord[]>;
  onAddRecord: (
    sectionCode: string,
    record: Omit<AppraisalRecord, 'id' | 'facultyId' | 'sectionCode'>
  ) => void;
  onDeleteRecord: (sectionCode: string, id: number) => void;
  onUpdateApprovedMarks?: (
    sectionCode: string,
    id: number,
    marks: number
  ) => void;
  onNavigate: (screenId: string) => void;
  onShowToast: (msg: string) => void;
  currentUserRole: UserRole;
  currentFaculty: UserProfile;
  activeSection?: string;
  onSelectSection?: (sectionId: string) => void;
}

const SECTION_OPTIONS = [
  { id: 'sec-1', label: 'Section I: Personal Data Sheet', group: 'General' },
  { id: 'sec-2', label: 'Section II: Evaluation Criteria & Marks', group: 'General' },
  { id: 'sec-3', label: 'Section III: Grading Scheme', group: 'General' },
  // Section IV - A
  { id: 'sec-4-a1', label: 'Section IV (Teaching) Table A1: Teaching Process', group: 'IV – A. Teaching' },
  { id: 'sec-4-a2', label: 'Section IV (Teaching) Table A2: Students Feedback', group: 'IV – A. Teaching' },
  { id: 'sec-4-a3', label: 'Section IV (Teaching) Table A3: Allied T-L-E Activities', group: 'IV – A. Teaching' },
  { id: 'sec-4-a4', label: 'Section IV (Teaching) Table A4: Projects Guided', group: 'IV – A. Teaching' },
  { id: 'sec-4-a5', label: 'Section IV (Teaching) Table A5: Outcome Based Education (OBE)', group: 'IV – A. Teaching' },
  { id: 'sec-4-a6', label: 'Section IV (Teaching) Table A6: Result Analysis & PI Score', group: 'IV – A. Teaching' },
  // Section IV - B
  { id: 'sec-4-b', label: 'Section IV (Research) Table B: Research Sub-criteria Summary (B1-B10)', group: 'IV – B. Research' },
  { id: 'sec-4-b1', label: 'Section IV (Research) Table B1: Publications [Mandatory]', group: 'IV – B. Research' },
  { id: 'sec-4-b2', label: 'Section IV (Research) Table B2: Indian Patents [Mandatory]', group: 'IV – B. Research' },
  { id: 'sec-4-b3', label: 'Section IV (Research) Table B3: Industry / Institute MoUs', group: 'IV – B. Research' },
  { id: 'sec-4-b4', label: 'Section IV (Research) Table B4: Facilities Created & Lab Revamp', group: 'IV – B. Research' },
  { id: 'sec-4-b5', label: 'Section IV (Research) Table B5: Consultancy Projects [Mandatory]', group: 'IV – B. Research' },
  { id: 'sec-4-b6', label: 'Section IV (Research) Table B6: Sponsored Research Projects [Mandatory]', group: 'IV – B. Research' },
  { id: 'sec-4-b7', label: 'Section IV (Research) Table B7: Ph.D. Guided', group: 'IV – B. Research' },
  { id: 'sec-4-b8', label: 'Section IV (Research) Table B8: Reviewer & Editorial Board Member [B8(i) & B8(ii)]', group: 'IV – B. Research' },
  { id: 'sec-4-b9', label: 'Section IV (Research) Table B9: Technology Transfer', group: 'IV – B. Research' },
  { id: 'sec-4-b10', label: 'Section IV (Research) Table B10: Registered Copyrights', group: 'IV – B. Research' },
  // Section IV - C
  { id: 'sec-4-c', label: 'Section IV (Professional Development) Table C: Professional Development', group: 'IV – C. Professional Dev' },
  { id: 'sec-4-c1', label: 'Section IV (Professional Development) Table C1: FDP / STTP / Swayam Courses', group: 'IV – C. Professional Dev' },
  // Section IV - D
  { id: 'sec-4-d1', label: 'Section IV (Domain Specific) Table D1: Department Activities + Certificate', group: 'IV – D. Domain Specific' },
  { id: 'sec-4-d2', label: 'Section IV (Domain Specific) Table D2: Faculty Guardian Scheme', group: 'IV – D. Domain Specific' },
  // Section IV - E
  { id: 'sec-4-e', label: 'Section IV (Administration) Table E: Campus / Institute Admin + Certificates', group: 'IV – E. Administration' },
  // Section IV - F
  { id: 'sec-4-f', label: 'Section IV (Outreach) Table F: Extension & Outreach Activities', group: 'IV – F. Outreach' },
  { id: 'sec-4-f1', label: 'Section IV (Outreach) Table F1: Delivered Technical Sessions', group: 'IV – F. Outreach' },
  { id: 'sec-4-f2', label: 'Section IV (Outreach) Table F2: Other Major Roles', group: 'IV – F. Outreach' },
  { id: 'sec-4-f3', label: 'Section IV (Outreach) Table F3: Other Activities', group: 'IV – F. Outreach' },
  // Section IV - G
  { id: 'sec-4-g', label: 'Section IV (Personal Attributes) Table G: Personal Attributes (10 Items)', group: 'IV – G. Attributes' },
  // Sections V & VI
  { id: 'sec-5', label: 'Section V: Summary of Scores & Declarations', group: 'Final Evaluation' },
  { id: 'sec-6', label: 'Section VI: Evaluation Report & HR Archive', group: 'Final Evaluation' },
];

const ALL_SECTION_IDS = SECTION_OPTIONS.map((s) => s.id);

export const AppraisalFormScreen: React.FC<AppraisalFormScreenProps> = ({
  recordsBySection,
  onAddRecord,
  onDeleteRecord,
  onUpdateApprovedMarks,
  onNavigate,
  onShowToast,
  currentUserRole,
  currentFaculty,
  activeSection = 'sec-1',
  onSelectSection,
}) => {
  // Cadre state for max marks formula computation (P: Professor, AssoP: Associate Prof, Sr Lec: Senior Lecturer, AP: Assistant Prof, Lec: Lecturer)
  // Automatically bound to faculty profile; only HoD / Reviewing Officer can switch matrix
  const initialCadre: FacultyCadre = React.useMemo(() => {
    if (
      currentFaculty.cadre === 'P' ||
      currentFaculty.cadre === 'AssoP' ||
      currentFaculty.cadre === 'Sr Lec' ||
      currentFaculty.cadre === 'AP' ||
      currentFaculty.cadre === 'Lec'
    ) {
      return currentFaculty.cadre;
    }
    const des = (currentFaculty.title || '').toLowerCase();
    if (des.includes('senior lecturer') || des.includes('sr lec') || des.includes('sr. lec')) return 'Sr Lec';
    if (des.includes('lecturer') && !des.includes('senior')) return 'Lec';
    if (des.includes('associate')) return 'AssoP';
    if (des.includes('professor') && !des.includes('assistant')) return 'P';
    return 'AP';
  }, [currentFaculty.cadre, currentFaculty.title]);

  const [cadre, setCadre] = useState<FacultyCadre>(initialCadre);

  React.useEffect(() => {
    setCadre(initialCadre);
  }, [initialCadre]);

  const getCadreDetails = (c: FacultyCadre) => {
    switch (c) {
      case 'P':
        return { label: 'Professor (P)', tier: 'Professor Matrix (500 Marks)' };
      case 'AssoP':
        return { label: 'Associate Professor (AssoP)', tier: 'AssoP / Sr Lec Matrix (500 Marks)' };
      case 'Sr Lec':
        return { label: 'Senior Lecturer (Sr Lec)', tier: 'AssoP / Sr Lec Matrix (500 Marks)' };
      case 'AP':
        return { label: 'Assistant Professor (AP)', tier: 'AP / Lec Matrix (500 Marks)' };
      case 'Lec':
        return { label: 'Lecturer (Lec)', tier: 'AP / Lec Matrix (500 Marks)' };
      default:
        return { label: c, tier: 'Standard Matrix (500 Marks)' };
    }
  };

  const [showGuidelinesModal, setShowGuidelinesModal] = useState(false);
  const [showPrintModal, setShowPrintModal] = useState(false);

  const storageKey = `appraisal_form_draft_${currentFaculty.id}`;
  const currentIndex = ALL_SECTION_IDS.indexOf(activeSection);

  const [formResetKey, setFormResetKey] = useState<number>(0);
  const [dirtySections, setDirtySections] = useState<Set<string>>(new Set());
  const [savedSectionsInSession, setSavedSectionsInSession] = useState<Set<string>>(new Set());
  const [showUnsavedModal, setShowUnsavedModal] = useState<boolean>(false);
  const [pendingTargetSection, setPendingTargetSection] = useState<string | null>(null);
  const [showClearConfirmModal, setShowClearConfirmModal] = useState<boolean>(false);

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

  const attemptNavigateTo = (targetSectionId: string) => {
    if (targetSectionId === activeSection) return;

    // Static informational reference sections II & III do not require saving
    const requiresDraft = activeSection !== 'sec-2' && activeSection !== 'sec-3';
    const isUnsaved =
      requiresDraft &&
      (!savedSectionsInSession.has(activeSection) || dirtySections.has(activeSection));

    if (isUnsaved) {
      setPendingTargetSection(targetSectionId);
      setShowUnsavedModal(true);
    } else {
      if (onSelectSection) onSelectSection(targetSectionId);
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

  const handleSaveSectionDraft = (sectionId: string) => {
    setDirtySections((prev) => {
      const next = new Set(prev);
      next.delete(sectionId);
      return next;
    });
    setSavedSectionsInSession((prev) => new Set(prev).add(sectionId));
    const secLabel = SECTION_OPTIONS.find((s) => s.id === sectionId)?.label || sectionId;
    try {
      localStorage.setItem(`${storageKey}_${sectionId}`, JSON.stringify({
        savedAt: new Date().toISOString(),
        facultyId: currentFaculty.id,
      }));
    } catch (e) {
      console.error(e);
    }
    onShowToast(`Draft for ${secLabel} saved successfully!`);
  };

  const handleSave = () => {
    handleSaveSectionDraft(activeSection);
  };

  const handleSaveAllDraft = () => {
    setSavedSectionsInSession(new Set(ALL_SECTION_IDS));
    setDirtySections(new Set());
    try {
      localStorage.setItem(storageKey, JSON.stringify({
        lastOverallSaved: new Date().toISOString(),
        facultyId: currentFaculty.id,
      }));
    } catch (e) {
      console.error(e);
    }
    onShowToast('Complete Faculty Appraisal Form saved as draft successfully!');
  };

  const handleOpenClearModal = () => {
    setShowClearConfirmModal(true);
  };

  const handleConfirmClearAll = () => {
    setSavedSectionsInSession(new Set());
    setDirtySections(new Set());
    try {
      localStorage.removeItem(storageKey);
      ALL_SECTION_IDS.forEach((id) => localStorage.removeItem(`${storageKey}_${id}`));
    } catch (e) {
      console.error(e);
    }
    setFormResetKey((prev) => prev + 1);
    setShowClearConfirmModal(false);
    onShowToast('All appraisal form sections cleared successfully.');
  };

  const handleSaveAndProceedFromModal = () => {
    handleSaveSectionDraft(activeSection);
    setShowUnsavedModal(false);
    if (pendingTargetSection) {
      if (onSelectSection) onSelectSection(pendingTargetSection);
      setPendingTargetSection(null);
    }
  };

  const handleProceedWithoutSavingFromModal = () => {
    setDirtySections((prev) => {
      const next = new Set(prev);
      next.delete(activeSection);
      return next;
    });
    setSavedSectionsInSession((prev) => new Set(prev).add(activeSection));
    setShowUnsavedModal(false);
    if (pendingTargetSection) {
      if (onSelectSection) onSelectSection(pendingTargetSection);
      setPendingTargetSection(null);
    }
  };

  // Render Section Component depending on activeSection
  const renderActiveSection = () => {
    if (activeSection === 'sec-1') {
      return (
        <SectionIView
          currentFaculty={currentFaculty}
          onSave={handleSave}
          onNext={handleNext}
        />
      );
    }

    if (activeSection === 'sec-2') {
      return (
        <SectionIIView
          cadre={cadre}
          onSetCadre={setCadre}
          onPrevious={handlePrevious}
          onSave={handleSave}
          onNext={handleNext}
        />
      );
    }

    if (activeSection === 'sec-3') {
      return (
        <SectionIIIView
          onPrevious={handlePrevious}
          onSave={handleSave}
          onNext={handleNext}
        />
      );
    }

    // Section IV - A Tables A1 through A6
    if (activeSection.startsWith('sec-4-a')) {
      return (
        <SectionIVAView
          tableId={activeSection}
          cadre={cadre}
          onPrevious={handlePrevious}
          onSave={handleSave}
          onNext={handleNext}
        />
      );
    }

    // Section IV - B Tables B, B1 through B10
    if (activeSection.startsWith('sec-4-b')) {
      return (
        <SectionIVBView
          tableId={activeSection}
          cadre={cadre}
          currentFaculty={currentFaculty}
          onPrevious={handlePrevious}
          onSave={handleSave}
          onNext={handleNext}
        />
      );
    }

    // Section IV - C Tables C, C1
    if (activeSection.startsWith('sec-4-c')) {
      return (
        <SectionIVCView
          tableId={activeSection}
          cadre={cadre}
          onPrevious={handlePrevious}
          onSave={handleSave}
          onNext={handleNext}
        />
      );
    }

    // Section IV - D Tables D1, D2
    if (activeSection.startsWith('sec-4-d')) {
      return (
        <SectionIVDView
          tableId={activeSection}
          cadre={cadre}
          currentFaculty={currentFaculty}
          onPrevious={handlePrevious}
          onSave={handleSave}
          onNext={handleNext}
        />
      );
    }

    // Section IV - E Table E
    if (activeSection === 'sec-4-e') {
      return (
        <SectionIVEView
          cadre={cadre}
          currentFaculty={currentFaculty}
          onPrevious={handlePrevious}
          onSave={handleSave}
          onNext={handleNext}
        />
      );
    }

    // Section IV - F Tables F, F1, F2, F3
    if (activeSection.startsWith('sec-4-f')) {
      return (
        <SectionIVFView
          tableId={activeSection}
          cadre={cadre}
          onPrevious={handlePrevious}
          onSave={handleSave}
          onNext={handleNext}
        />
      );
    }

    // Section IV - G Table G
    if (activeSection === 'sec-4-g') {
      return (
        <SectionIVGView
          cadre={cadre}
          onPrevious={handlePrevious}
          onSave={handleSave}
          onNext={handleNext}
        />
      );
    }

    // Section V Summary
    if (activeSection === 'sec-5') {
      return (
        <SectionVView
          cadre={cadre}
          currentFaculty={currentFaculty}
          onPrevious={handlePrevious}
          onSave={handleSave}
          onNext={handleNext}
        />
      );
    }

    // Section VI Review Report
    if (activeSection === 'sec-6') {
      return (
        <SectionVIView
          cadre={cadre}
          currentFaculty={currentFaculty}
          onPrevious={handlePrevious}
          onSave={handleSave}
          onPrintComplete={() => setShowPrintModal(true)}
        />
      );
    }

    // Fallback
    return (
      <SectionIView
        currentFaculty={currentFaculty}
        onSave={handleSave}
        onNext={handleNext}
      />
    );
  };

  return (
    <div className="w-full space-y-5">
      {/* 1. TOP APPRAISAL FORM COMMAND BAR */}
      <div className="bg-white border border-blue-200 rounded-xl p-3 sm:p-4 shadow-xs space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Cadre Display (Read-only for Faculty, Switchable for HoD/Reviewing Officer) */}
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs font-bold text-slate-700">Designated Cadre:</span>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-blue-50 border border-blue-200 text-blue-900 text-xs font-bold shadow-2xs">
              <span>{getCadreDetails(cadre).label}</span>
              <span className="text-blue-400">•</span>
              <span className="text-[11px] font-semibold text-blue-700">{getCadreDetails(cadre).tier}</span>
            </div>
            {currentUserRole !== 'Faculty' ? (
              <div className="inline-flex rounded-lg border border-blue-200 p-0.5 bg-blue-50/50 ml-1 gap-0.5">
                <button
                  type="button"
                  onClick={() => setCadre('P')}
                  className={`px-2 py-1 rounded text-[11px] font-bold transition cursor-pointer ${
                    cadre === 'P' ? 'bg-blue-600 text-white shadow-2xs' : 'text-blue-900 hover:bg-blue-100'
                  }`}
                  title="Professor (P)"
                >
                  P
                </button>
                <button
                  type="button"
                  onClick={() => setCadre('AssoP')}
                  className={`px-2 py-1 rounded text-[11px] font-bold transition cursor-pointer ${
                    cadre === 'AssoP' ? 'bg-blue-600 text-white shadow-2xs' : 'text-blue-900 hover:bg-blue-100'
                  }`}
                  title="Associate Professor (AssoP)"
                >
                  AssoP
                </button>
                <button
                  type="button"
                  onClick={() => setCadre('Sr Lec')}
                  className={`px-2 py-1 rounded text-[11px] font-bold transition cursor-pointer ${
                    cadre === 'Sr Lec' ? 'bg-blue-600 text-white shadow-2xs' : 'text-blue-900 hover:bg-blue-100'
                  }`}
                  title="Senior Lecturer (Sr Lec) - Evaluated under AssoP / Sr Lec matrix"
                >
                  Sr Lec
                </button>
                <button
                  type="button"
                  onClick={() => setCadre('AP')}
                  className={`px-2 py-1 rounded text-[11px] font-bold transition cursor-pointer ${
                    cadre === 'AP' ? 'bg-blue-600 text-white shadow-2xs' : 'text-blue-900 hover:bg-blue-100'
                  }`}
                  title="Assistant Professor (AP)"
                >
                  AP
                </button>
                <button
                  type="button"
                  onClick={() => setCadre('Lec')}
                  className={`px-2 py-1 rounded text-[11px] font-bold transition cursor-pointer ${
                    cadre === 'Lec' ? 'bg-blue-600 text-white shadow-2xs' : 'text-blue-900 hover:bg-blue-100'
                  }`}
                  title="Lecturer (Lec) - Evaluated under AP / Lec matrix"
                >
                  Lec
                </button>
              </div>
            ) : null}
          </div>

          {/* Quick Actions in Command Bar: Print/Preview, clear modal, save drafts, guidelines */}
          <div className="flex flex-wrap items-center gap-2">
            {/* 1. Print/Preview Button */}
            <button
              type="button"
              onClick={() => setShowPrintModal(true)}
              className="px-3.5 py-1.5 bg-indigo-700 hover:bg-indigo-800 text-white rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-xs transition cursor-pointer ring-2 ring-indigo-400/20"
              title="Print or preview complete official appraisal form filled with your data"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Print/Preview</span>
            </button>

            {/* 2. Clear All Sections */}
            <button
              type="button"
              onClick={handleOpenClearModal}
              className="px-3 py-1.5 bg-rose-50 hover:bg-rose-100 text-rose-800 border border-rose-200 rounded-lg text-xs font-bold flex items-center gap-1.5 transition cursor-pointer"
              title="Clear all fields across all appraisal sections"
            >
              <Trash2 className="w-3.5 h-3.5 text-rose-600" />
              <span>Clear All Sections</span>
            </button>

            {/* 3. Save Entire Form as Draft */}
            <button
              type="button"
              onClick={handleSaveAllDraft}
              className="px-3.5 py-1.5 bg-blue-700 hover:bg-blue-800 text-white rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-xs transition cursor-pointer"
              title="Save all appraisal sections as draft"
            >
              <Save className="w-3.5 h-3.5" />
              <span>Save All Drafts</span>
            </button>

            {/* 4. Guidelines & Process Notes Button */}
            <button
              type="button"
              onClick={() => setShowGuidelinesModal(true)}
              className="px-3 py-1.5 bg-blue-50 hover:bg-blue-100 text-blue-800 border border-blue-200 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer"
              title="View statutory guidelines & process notes"
            >
              <BookOpen className="w-3.5 h-3.5 text-blue-600" />
              <span>Guidelines (Enclosure 2)</span>
            </button>
          </div>
        </div>

        {/* Section Quick Jump Selector Dropdown & Stepper */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2 border-t border-slate-100">
          <div className="flex items-center gap-2 flex-1">
            <span className="text-xs font-bold text-slate-600 whitespace-nowrap">Go to Section / Table:</span>
            <select
              value={activeSection}
              onChange={(e) => attemptNavigateTo(e.target.value)}
              className="flex-1 px-3 py-1.5 bg-slate-50 border border-blue-200 rounded-lg text-xs font-semibold text-blue-950 focus:outline-none focus:ring-1 focus:ring-blue-500 cursor-pointer"
            >
              {SECTION_OPTIONS.map((opt) => (
                <option key={opt.id} value={opt.id}>
                  {opt.label}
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

      {/* 2. MAIN SECTION CONTENT WITH RESET KEY & DIRTY CHANGE DETECTION */}
      <div
        key={formResetKey}
        className="no-print"
        onInput={() => markDirty(activeSection)}
        onChange={() => markDirty(activeSection)}
      >
        {renderActiveSection()}
      </div>

      {/* 3. PRINT / PREVIEW COMPLETE APPRAISAL FORM MODAL */}
      {showPrintModal && (
        <CompletePrintableAppraisal
          faculty={currentFaculty}
          onClose={() => setShowPrintModal(false)}
        />
      )}

      {/* 4. UNSAVED CHANGES ALERT MODAL */}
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

      {/* 5. CLEAR ALL SECTIONS CONFIRMATION MODAL */}
      <ClearAllConfirmModal
        isOpen={showClearConfirmModal}
        onClose={() => setShowClearConfirmModal(false)}
        onConfirmClear={handleConfirmClearAll}
        title="Clear All Appraisal Sections?"
        description="Are you sure you want to clear all entered sections across the Faculty Appraisal Form?"
        bulletPoints={[
          'All entered self-appraisal claimed marks and scores across all tables will be reset.',
          'All evaluation notes, committee details, and remarks will be reset.',
          'Personal data sheet and certifications will be restored to profile defaults.',
          'Saved drafts in browser storage will be cleared.',
        ]}
      />

      {/* 4. GUIDELINES & PROCESS NOTES MODAL (ENCLOSURE 2) */}
      {showGuidelinesModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[85vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden">
            {/* Modal Header */}
            <div className="p-4 sm:p-5 border-b border-blue-100 bg-[#0F2744] text-white flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <BookOpen className="w-5 h-5 text-blue-300" />
                <div>
                  <h3 className="font-bold text-sm sm:text-base">
                    Faculty Appraisal Guidelines & Process Notes
                  </h3>
                  <p className="text-[11px] text-blue-200">
                    Official Enclosure 2 – Dr. D. Y. Patil Pratishthan Akurdi
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowGuidelinesModal(false)}
                className="p-1 text-slate-300 hover:text-white rounded-lg hover:bg-white/10 transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto space-y-5 text-xs text-slate-700 leading-relaxed">
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-3.5 space-y-1">
                <h4 className="font-bold text-blue-900">Part I – General Instructions</h4>
                <p>1. Faculty is requested to enter accurate verified information in all sections of the form.</p>
                <p>2. Proofs must be sequentially numbered and indicated in the respective row/column for verification.</p>
                <p>3. Additional rows can be added to any table as needed via the "+ Add Row" button.</p>
              </div>

              <div className="space-y-3">
                <h4 className="font-black text-blue-950 uppercase text-xs tracking-wider border-b border-slate-200 pb-1">
                  Key Table Marking Schemes & Process Rules
                </h4>

                <div className="space-y-2">
                  <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-200">
                    <strong className="text-blue-900 block font-bold mb-1">Table A1 & A2 (Teaching & Feedback):</strong>
                    Student feedback is evaluated strictly through the ERP portal on a 1-5 Likert scale, calculating the average of MSE and ESE ratings across both semesters.
                  </div>

                  <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-200">
                    <strong className="text-blue-900 block font-bold mb-1">Table A3 (Allied T-L-E Activities):</strong>
                    Prof: Six listed activity categories; 2 marks each | AssoP/ Sr Lec: Six categories; 2.5 marks each | AP/ Lec: Six categories; 3 marks each. Includes Innovation in teaching, lesson plans per campus format, and bright/weak student efforts.
                  </div>

                  <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-200">
                    <strong className="text-blue-900 block font-bold mb-1">Table A4 (Projects Guided):</strong>
                    Completed / Ongoing projects: P (5 / 2.5M, RO/Rev max: 5), AssoP / Sr Lec (7.5 / 4.0M, RO/Rev max: 7.5), AP / Lec (10 / 5.0M, RO/Rev max: 10). Dropdowns provided for faculty claim and cadre-specific 0 to 5/7.5/10 (interval 0.5) for reporting & reviewing officers.
                  </div>

                  <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-200">
                    <strong className="text-blue-900 block font-bold mb-1">Table A5 (Outcome Based Education):</strong>
                    Six OBE activities: P (3M each, max 18), AssoP / Sr Lec (5M each, max 30), AP / Lec (7M each, max 42). Dropdowns provided for faculty claim, reporting officer, and reviewing officer (0 to 3/5/7 with 0.5 interval).
                  </div>

                  <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-200">
                    <strong className="text-blue-900 block font-bold mb-1">Table A6 (Result Analysis PI & Scoring Formulas):</strong>
                    Performance Index: <code>I = &#123;1.0*(O+A) + 0.8*B + 0.6*C + 0.4*D + 0.0*F&#125; / Col E</code>. <em>MSBTE Conversion:</em> (O+A) &gt;75% (equiv. &gt;7.5), &lsquo;B&rsquo; &gt;64%–74% (equiv. &gt;6.4–7.4), &lsquo;C&rsquo; &gt;40%–59% (equiv. &gt;4.0–5.9), &lsquo;F&rsquo; &lt;40% (equiv. &lt;4.0). Score Claimed: <code>J = I * Max Marks for Cadre</code> (P: 10, AssoP: 15, AP: 20). Rise/Fall: <code>K = F - G</code>. Fall/rise marks: ≥5% (±2.5M), 4% (±2M), 3% (±1.5M), 2% (±1M), 1% (±0.5M) (not factored if 3-yr avg unavailable). Total Claimed: <code>M = J + L</code>.
                  </div>

                  <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-200">
                    <strong className="text-blue-900 block font-bold mb-1">Table B (Research & Publications):</strong>
                    Criteria 1 (B1), 2 (B2), 5 (B5), 6 (B6) are mandatory. <em>Table B1:</em> Affiliation check; 5 / 2.5 marks deducted for unindexed papers. <em>Table B2:</em> Indian patents only: Filed (5M), Published (10M), Granted (20M). <em>Table B3:</em> MoUs: Lead (10M), Support (5M). <em>Table B4:</em> Facilities: Total (20M), Major (10M), Minor (5M), Institute (5M). <em>Table B5:</em> Consultancy: &gt;1.0L (20M), 0.5–1.0L (15M), &lt;0.5L (10M). <em>Table B6:</em> Grants: &gt;1L (20M), 50k–1L (15M), &lt;50k (10M). <em>Table B7:</em> PhD: Awarded in Yr (20M), Submitted (15M), Ongoing (10M). <em>Table B8:</em> Reviewer (Intl: 10M, Nat: 5M); Editorial (Intl: 15M, Nat: 10M, Books: 10M); International author papers define International Journals.
                  </div>

                  <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-200">
                    <strong className="text-blue-900 block font-bold mb-1">Table D1 & D2 (Department & Guardian Scheme):</strong>
                    Duties certified by HoD / Reporting Officer. Faculty Guardian Scheme (Table D2) evaluates parent communication, career guidance, all-round development, and fee dues.
                  </div>

                  <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-200">
                    <strong className="text-blue-900 block font-bold mb-1">Table E & F (Admin & Outreach):</strong>
                    Campus/Institute level duties certified by HoI / Campus Director. Extension activities: 12 marks per activity subject to cadre max.
                  </div>

                  <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-200">
                    <strong className="text-blue-900 block font-bold mb-1">Table G, Section V & VI (Sign-offs):</strong>
                    Table G personal attributes scored 0-4 by Reporting Officer (weighted to 10 marks). Section V & VI ink-signed and forwarded for HR Department retention.
                  </div>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-4 border-t border-slate-200 bg-slate-50 flex justify-end">
              <button
                type="button"
                onClick={() => setShowGuidelinesModal(false)}
                className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-lg cursor-pointer"
              >
                Close Guidelines
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
