import React, { useState } from 'react';
import {
  LayoutDashboard,
  Target,
  FileSpreadsheet,
  FileCheck2,
  FileText,
  Clock,
  Calendar,
  ChevronRight,
  Upload,
  Printer,
  Sparkles,
  ShieldCheck,
  CheckCircle,
  CheckCircle2,
  XCircle,
  AlertCircle,
  ExternalLink,
  Megaphone,
  Pin,
  Plus,
  Trash2,
  Filter,
  Send,
  AlertTriangle,
  TrendingDown,
  TrendingUp,
  BarChart3,
  Award,
  Users,
  Settings as SettingsIcon,
  Bell,
  X,
  Tag,
  ClipboardList,
  Fingerprint,
  CalendarCheck,
} from 'lucide-react';
import {
  KpiItem,
  EvidenceItem,
  UserProfile,
  UserRole,
  BulletinAnnouncement,
  FacultyAppraisalSummary,
  InstitutionalDeadline,
  AttendanceRecord,
} from '../../types';

interface DashboardScreenProps {
  onNavigate: (screenId: string) => void;
  kpis: KpiItem[];
  evidenceList: EvidenceItem[];
  currentUser: UserProfile;
  currentUserRole: UserRole;
  announcements: BulletinAnnouncement[];
  onAddAnnouncement: (
    announcement: Omit<BulletinAnnouncement, 'id' | 'date'>
  ) => void;
  onDeleteAnnouncement: (id: string) => void;
  onTogglePinAnnouncement: (id: string) => void;
  onShowToast: (msg: string) => void;
  facultySummaries: FacultyAppraisalSummary[];
  onSelectFaculty?: (facultyId: string) => void;
  onOpenBulletinBoard?: () => void;
  deadlines?: InstitutionalDeadline[];
  onUpdateEvidenceStatus?: (
    id: number,
    status: 'Verified' | 'Rejected',
    remarks?: string
  ) => void;
  attendance?: AttendanceRecord;
  onCheckIn?: () => void;
  onToggleCheckIn?: () => void;
}

export const DashboardScreen: React.FC<DashboardScreenProps> = ({
  onNavigate,
  kpis,
  evidenceList,
  currentUser,
  currentUserRole,
  announcements,
  onAddAnnouncement,
  onDeleteAnnouncement,
  onTogglePinAnnouncement,
  onShowToast,
  facultySummaries,
  onSelectFaculty,
  onOpenBulletinBoard,
  deadlines = [],
  onUpdateEvidenceStatus,
  attendance,
  onCheckIn,
  onToggleCheckIn,
}) => {
  // Evidence Gate filter state ('all' | 'verified' | 'unverified')
  const [evidenceGateFilter, setEvidenceGateFilter] = useState<'all' | 'verified' | 'unverified'>('all');

  // Announcement states
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [isNewPostModalOpen, setIsNewPostModalOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');
  const [newCategory, setNewCategory] =
    useState<BulletinAnnouncement['category']>('Urgent');
  const [newPriority, setNewPriority] =
    useState<BulletinAnnouncement['priority']>('Urgent');
  const [newAudience, setNewAudience] =
    useState<BulletinAnnouncement['targetAudience']>('All Faculty');
  const [newIsPinned, setNewIsPinned] = useState(true);
  const [newAttachment, setNewAttachment] = useState('');

  const isHod = currentUserRole === 'Reporting Officer';
  const isAdmin = currentUserRole === 'Admin';
  const isReviewer = currentUserRole === 'Reviewing Officer';
  const canPostAnnouncements = isHod || isAdmin;

  // Evidence Verification stats
  const totalEvidenceUploaded = evidenceList.length;
  const verifiedEvidenceCount = evidenceList.filter(
    (e) => e.status === 'Verified'
  ).length;
  const pendingEvidenceCount = evidenceList.filter(
    (e) => e.status === 'Pending'
  ).length;
  const verificationRate =
    totalEvidenceUploaded > 0
      ? Math.round((verifiedEvidenceCount / totalEvidenceUploaded) * 100)
      : 0;

  // KPI Attainment calculation
  const verifiedKpis = kpis.filter((k) => {
    const isAchieved = k.status === 'Completed' || k.achieved >= k.target;
    const hasVerifiedProof =
      k.isEvidenceVerified === true ||
      evidenceList.some(
        (e) =>
          (e.refNo === k.evidenceRef ||
            e.type.toLowerCase().includes(k.kra.toLowerCase().slice(0, 4))) &&
          e.status === 'Verified'
      );
    return isAchieved && hasVerifiedProof;
  });

  const verifiedKpiCount = verifiedKpis.length;
  const unverifiedAchievedCount = kpis.filter(
    (k) =>
      (k.status === 'Completed' || k.achieved >= k.target) &&
      !verifiedKpis.includes(k)
  ).length;

  // Filtered announcements
  const filteredAnnouncements = announcements
    .filter((a) => selectedCategory === 'All' || a.category === selectedCategory)
    .sort((a, b) => (b.isPinned ? 1 : 0) - (a.isPinned ? 1 : 0));

  const handleCreateAnnouncement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newContent.trim()) {
      onShowToast('Please provide both a title and details for the announcement.');
      return;
    }

    onAddAnnouncement({
      title: newTitle,
      content: newContent,
      category: newCategory,
      priority: newPriority,
      targetAudience: newAudience,
      postedBy: currentUser.name,
      authorRole: `${currentUser.title} (${currentUserRole})`,
      isPinned: newIsPinned,
      attachmentName: newAttachment.trim() ? newAttachment : undefined,
    });

    onShowToast(`Announcement "${newTitle.slice(0, 30)}..." published to bulletin board!`);
    setIsNewPostModalOpen(false);
    setNewTitle('');
    setNewContent('');
    setNewAttachment('');
  };

  return (
    <div className="space-y-6">
      {/* 1. UNIFIED WELCOME BANNER WITH INTEGRATED DAILY ATTENDANCE CHECK-IN */}
      <div className="bg-gradient-to-r from-[#0F2744] via-[#153460] to-[#1E3A8A] text-white p-6 rounded-2xl shadow-md flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        {/* Left Side: System Title, Welcome, Metadata & Navigation Buttons */}
        <div className="flex-1 space-y-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-black tracking-tight text-white">
              Faculty Performance Evaluation and Appraisal System
            </h2>
            <p className="text-xs text-blue-200 mt-1 font-medium">
              Welcome, <span className="font-bold text-white">{currentUser.name}</span> • {currentUser.title}
            </p>
            <div className="mt-2.5 flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-bold px-2.5 py-0.5 bg-blue-500/25 text-blue-100 rounded-md border border-blue-400/40">
                A.Y. 2026 - 2027
              </span>
              <span className="text-xs text-blue-200 font-medium">
                • Department : <strong className="text-white font-semibold">{currentUser.department}</strong>
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <button
              onClick={() => onNavigate('5')}
              className="px-4 py-2.5 bg-white text-blue-900 rounded-lg text-xs font-bold hover:bg-blue-50 transition shadow flex items-center gap-1.5 cursor-pointer"
            >
              <FileSpreadsheet className="w-4 h-4 text-blue-800" />
              <span>Appraisal Form</span>
              <ChevronRight className="w-4 h-4 text-blue-800" />
            </button>
            <button
              onClick={() => onNavigate('9')}
              className="px-4 py-2.5 bg-blue-600/80 hover:bg-blue-600 text-white border border-blue-400/30 rounded-lg text-xs font-bold transition shadow flex items-center gap-1.5 cursor-pointer"
            >
              <LayoutDashboard className="w-4 h-4 text-blue-200" />
              <span>Dashboard</span>
            </button>
          </div>
        </div>

        {/* Right Side: Integrated Daily Attendance Card (Inside the Same Div with fixed height slot) */}
        <div className="w-full sm:w-72 bg-white text-slate-800 rounded-xl p-4 shadow-lg border border-white/20 shrink-0 self-stretch sm:self-auto flex flex-col justify-between">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <div className={`p-1.5 rounded-lg ${attendance?.isCheckedInToday ? 'bg-emerald-50 text-emerald-600' : 'bg-blue-50 text-blue-600'}`}>
                <Fingerprint className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-xs leading-tight">Daily Attendance</h3>
                <span className="text-[9px] text-slate-400">Academic Year 2026-27</span>
              </div>
            </div>
            <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full ${attendance?.isCheckedInToday ? 'bg-emerald-100 text-emerald-800 border border-emerald-300' : 'bg-amber-100 text-amber-800 border border-amber-300'}`}>
              {attendance?.isCheckedInToday ? '✓ Present' : 'Pending'}
            </span>
          </div>

          <div className="my-2.5 flex items-center justify-between bg-slate-50 rounded-lg px-3 py-1.5 border border-slate-100">
            <span className="text-[10px] text-slate-500 uppercase font-bold">Attendance Rate</span>
            <span className="text-base font-black text-emerald-700">
              {attendance ? Math.round((attendance.presentDays / attendance.totalWorkingDays) * 1000) / 10 : 96.4}%
            </span>
          </div>

          <div className="space-y-1.5">
            <button
              type="button"
              onClick={onCheckIn}
              disabled={attendance?.isCheckedInToday}
              className={`w-full py-2 px-3 rounded-lg text-xs font-black flex items-center justify-center gap-2 transition ${
                attendance?.isCheckedInToday
                  ? 'bg-slate-200 text-slate-500 cursor-not-allowed border border-slate-300 shadow-none'
                  : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-sm cursor-pointer animate-pulse hover:animate-none border border-emerald-400/40'
              }`}
              title={attendance?.isCheckedInToday ? `Already checked in today at ${attendance.checkInTime}` : 'Click to check in'}
            >
              <Fingerprint className={`w-3.5 h-3.5 ${attendance?.isCheckedInToday ? 'text-slate-400' : 'text-emerald-200'}`} />
              <span>Check-In</span>
            </button>

            {/* Fixed-height container (h-6) ensures ZERO layout shift or size jump upon check-in */}
            <div className="h-6 flex items-center justify-between text-[11px] font-bold px-0.5">
              {attendance?.isCheckedInToday ? (
                <>
                  <div className="flex items-center gap-1 text-emerald-700 truncate">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span className="truncate">Punched: {attendance.checkInTime}</span>
                  </div>
                  {onToggleCheckIn && (
                    <button
                      type="button"
                      onClick={onToggleCheckIn}
                      className="text-[10px] text-slate-400 hover:text-rose-600 underline ml-1 cursor-pointer shrink-0 font-medium"
                      title="Reset attendance punch to test again"
                    >
                      Reset
                    </button>
                  )}
                </>
              ) : (
                <span className="text-[10px] text-slate-400 font-medium italic">Punch pending today</span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* 3. DEPARTMENT PERFORMANCE & FORECAST SHORTCUT (Requirement 4) */}
      {(isHod || isAdmin || isReviewer) && (
        <div className="bg-gradient-to-r from-blue-900 to-indigo-900 rounded-2xl p-5 sm:p-6 text-white shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/10 text-blue-200 text-xs font-semibold">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>Department Oversight & Administration</span>
            </div>
            <h3 className="text-lg font-bold">Department Performance & Target Feasibility Forecast</h3>
            <p className="text-xs text-blue-100 max-w-2xl">
              Forecast analytics, high-risk section diagnosis, faculty progress inspector, and reminder dispatch system are now available in the dedicated Department Performance navigation section.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('dept-performance')}
            className="px-4 py-2.5 bg-white text-blue-950 hover:bg-blue-50 rounded-xl text-xs font-bold flex items-center gap-2 shrink-0 shadow transition cursor-pointer"
          >
            <span>Open Department Performance</span>
            <ChevronRight className="w-4 h-4 text-blue-700" />
          </button>
        </div>
      )}

      {/* 4. FIVE INTERACTIVE METRIC CARDS (Requirement 1) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
        {/* Card A: KRA/KPI Progress */}
        <div
          onClick={() => onNavigate('kra-kpi-form')}
          className="bg-white p-4 sm:p-5 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition cursor-pointer hover:border-blue-400 group flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Faculty KRA / KPI Form
              </span>
              <div className="p-2 bg-blue-50 text-blue-600 rounded-lg group-hover:bg-blue-600 group-hover:text-white transition-colors">
                <ClipboardList className="w-4 h-4" />
              </div>
            </div>
            <div className="text-xl sm:text-2xl font-black text-slate-900 mt-2 flex items-baseline gap-1.5">
              <span>{verifiedKpiCount} / {kpis.length}</span>
              <span className="text-[11px] font-bold text-emerald-600">
                ({kpis.length > 0 ? Math.round((verifiedKpiCount / kpis.length) * 100) : 0}%)
              </span>
            </div>
            <div className="flex items-center justify-between mt-1 text-[11px]">
              <span className="text-blue-700 font-semibold">Targets Completed</span>
              <span className="text-slate-400">Total {kpis.length} KPIs</span>
            </div>
          </div>
          <div className="w-full bg-slate-100 rounded-full h-1.5 mt-3 overflow-hidden">
            <div
              className="bg-blue-600 h-1.5 rounded-full transition-all duration-500"
              style={{
                width: `${kpis.length > 0 ? (verifiedKpiCount / kpis.length) * 100 : 0}%`,
              }}
            />
          </div>
        </div>

        {/* Card B: Appraisal Form (Sections Saved) */}
        <div
          onClick={() => onNavigate('5')}
          className="bg-white p-4 sm:p-5 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition cursor-pointer hover:border-indigo-400 group flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Appraisal Form
              </span>
              <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                <FileSpreadsheet className="w-4 h-4" />
              </div>
            </div>
            <div className="text-xl sm:text-2xl font-black text-slate-900 mt-2 flex items-baseline gap-1.5">
              <span>10 / 12</span>
              <span className="text-[11px] font-bold text-indigo-600">(83%)</span>
            </div>
            <div className="flex items-center justify-between mt-1 text-[11px]">
              <span className="text-indigo-700 font-semibold">Sections Saved</span>
              <span className="text-slate-400">Parts A to G</span>
            </div>
          </div>
          <div className="w-full bg-slate-100 rounded-full h-1.5 mt-3 overflow-hidden">
            <div
              className="bg-indigo-600 h-1.5 rounded-full transition-all duration-500"
              style={{ width: '83%' }}
            />
          </div>
        </div>

        {/* Card C: Evidence Uploaded */}
        <div
          onClick={() => onNavigate('6')}
          className="bg-white p-4 sm:p-5 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition cursor-pointer hover:border-purple-400 group flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Evidence Uploaded
              </span>
              <div className="p-2 bg-purple-50 text-purple-600 rounded-lg group-hover:bg-purple-600 group-hover:text-white transition-colors">
                <Upload className="w-4 h-4" />
              </div>
            </div>
            <div className="text-xl sm:text-2xl font-black text-slate-900 mt-2">
              {totalEvidenceUploaded} <span className="text-xs font-normal text-slate-500">Files</span>
            </div>
            <div className="flex items-center justify-between mt-1 text-[11px]">
              <span className="text-purple-600 font-semibold">Supporting Proofs</span>
              <span className="text-slate-400">{pendingEvidenceCount} Pending Audit</span>
            </div>
          </div>
          <div className="w-full bg-slate-100 rounded-full h-1.5 mt-3 overflow-hidden">
            <div
              className="bg-purple-600 h-1.5 rounded-full transition-all duration-500"
              style={{ width: `${Math.min(100, (totalEvidenceUploaded / 8) * 100)}%` }}
            />
          </div>
        </div>

        {/* Card D: Evidence Verified */}
        <div
          onClick={() => onNavigate('6')}
          className="bg-white p-4 sm:p-5 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition cursor-pointer hover:border-emerald-400 group flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Evidence Verified
              </span>
              <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                <FileCheck2 className="w-4 h-4" />
              </div>
            </div>
            <div className="text-xl sm:text-2xl font-black text-emerald-700 mt-2 flex items-baseline gap-1.5">
              <span>{verifiedEvidenceCount} / {totalEvidenceUploaded}</span>
              <span className="text-[11px] font-semibold text-slate-500">({verificationRate}%)</span>
            </div>
            <div className="flex items-center justify-between mt-1 text-[11px]">
              <span className="text-emerald-700 font-semibold">Officer Endorsed</span>
              <span className="text-slate-400">Authentic Seal</span>
            </div>
          </div>
          <div className="w-full bg-slate-100 rounded-full h-1.5 mt-3 overflow-hidden">
            <div
              className="bg-emerald-600 h-1.5 rounded-full transition-all duration-500"
              style={{ width: `${verificationRate}%` }}
            />
          </div>
        </div>

        {/* Card E: Workflow Status */}
        <div
          onClick={() => onNavigate('8')}
          className="bg-white p-4 sm:p-5 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition cursor-pointer hover:border-amber-400 group flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Workflow Status
              </span>
              <div className="p-2 bg-amber-50 text-amber-600 rounded-lg group-hover:bg-amber-600 group-hover:text-white transition-colors">
                <Clock className="w-4 h-4" />
              </div>
            </div>
            <div className="text-xl sm:text-2xl font-black text-amber-700 mt-2">
              Stage 2 Active
            </div>
            <div className="flex items-center justify-between mt-1 text-[11px]">
              <span className="text-amber-600 font-semibold">HoD Reviewing</span>
              <span className="px-1.5 py-0.5 rounded bg-amber-100 text-amber-800 font-bold">2 / 5</span>
            </div>
          </div>
          <div className="w-full bg-slate-100 rounded-full h-1.5 mt-3 overflow-hidden">
            <div
              className="bg-amber-500 h-1.5 rounded-full transition-all duration-500"
              style={{ width: '40%' }}
            />
          </div>
        </div>
      </div>

      {/* 5. EVIDENCE VERIFICATION GATE (Requirement 2) */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 bg-slate-50 border-b border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-blue-100 text-blue-700 rounded-lg">
              <ShieldCheck className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-slate-900 text-xs sm:text-sm">
                  Evidence Verification Gate
                </h3>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-100 text-blue-800 border border-blue-200">
                  {verifiedEvidenceCount} of {totalEvidenceUploaded} Verified ({verificationRate}%)
                </span>
              </div>
              <p className="text-[11px] text-slate-500">
                Official audit gate displaying the verification status of uploaded proofs and corroborating links
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Filter Tabs for Verified vs Not Verified */}
            <div className="inline-flex p-0.5 bg-slate-200/70 rounded-lg text-xs font-semibold">
              <button
                type="button"
                onClick={() => setEvidenceGateFilter('all')}
                className={`px-2.5 py-1 rounded-md text-[11px] transition cursor-pointer ${
                  evidenceGateFilter === 'all'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                All ({evidenceList.length})
              </button>
              <button
                type="button"
                onClick={() => setEvidenceGateFilter('verified')}
                className={`px-2.5 py-1 rounded-md text-[11px] transition cursor-pointer flex items-center gap-1 ${
                  evidenceGateFilter === 'verified'
                    ? 'bg-emerald-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-emerald-700'
                }`}
              >
                <CheckCircle2 className="w-3 h-3" />
                <span>Verified ({verifiedEvidenceCount})</span>
              </button>
              <button
                type="button"
                onClick={() => setEvidenceGateFilter('unverified')}
                className={`px-2.5 py-1 rounded-md text-[11px] transition cursor-pointer flex items-center gap-1 ${
                  evidenceGateFilter === 'unverified'
                    ? 'bg-amber-500 text-white shadow-xs'
                    : 'text-slate-600 hover:text-amber-700'
                }`}
              >
                <Clock className="w-3 h-3" />
                <span>Not Verified ({totalEvidenceUploaded - verifiedEvidenceCount})</span>
              </button>
            </div>

            <button
              onClick={() => onNavigate('6')}
              className="text-xs font-semibold text-blue-700 hover:text-blue-900 bg-blue-50 hover:bg-blue-100 border border-blue-200 px-3 py-1.5 rounded-lg flex items-center gap-1 cursor-pointer transition"
            >
              <span>Manage Evidence Locker</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-100 text-slate-700 font-bold border-b border-slate-200 text-[11px] uppercase tracking-wider">
                <th className="p-3 w-12 text-center">#</th>
                <th className="p-3 min-w-[240px]">Document & Description</th>
                <th className="p-3">Category</th>
                <th className="p-3">Reference No.</th>
                <th className="p-3 min-w-[180px]">Corroborating URL</th>
                <th className="p-3 text-center min-w-[160px]">Verification Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {evidenceList
                .filter((item) => {
                  if (evidenceGateFilter === 'verified') return item.status === 'Verified';
                  if (evidenceGateFilter === 'unverified') return item.status !== 'Verified';
                  return true;
                })
                .map((doc, idx) => {
                  const isVerified = doc.status === 'Verified';
                  const isRejected = doc.status === 'Rejected';

                  return (
                    <tr key={doc.id} className="hover:bg-slate-50/70 transition align-top">
                      <td className="p-3 text-center text-slate-400 font-medium">
                        {idx + 1}
                      </td>
                      <td className="p-3">
                        <div className="flex items-center gap-2 font-semibold text-slate-900">
                          <FileText className="w-4 h-4 text-blue-600 shrink-0" />
                          <span>{doc.name}</span>
                        </div>
                        {/* Optional Description Section (Requirement 3) */}
                        {doc.description && (
                          <p className="text-[11px] text-slate-600 mt-1 bg-slate-50 border border-slate-200 rounded px-2.5 py-1 leading-relaxed">
                            {doc.description}
                          </p>
                        )}
                        <span className="text-[10px] text-slate-400 block mt-1">
                          {doc.size} • Uploaded {doc.date}
                        </span>
                      </td>
                      <td className="p-3">
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-blue-50 text-blue-800 border border-blue-200 font-semibold text-[11px]">
                          <Tag className="w-3 h-3 text-blue-500" />
                          <span>{doc.type}</span>
                        </span>
                      </td>
                      <td className="p-3 font-mono text-slate-700 font-semibold">
                        {doc.refNo}
                      </td>
                      <td className="p-3">
                        {doc.url ? (
                          <a
                            href={doc.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-blue-600 hover:text-blue-800 font-medium underline text-[11px] max-w-[200px] truncate"
                            title={doc.url}
                          >
                            <ExternalLink className="w-3 h-3 shrink-0" />
                            <span className="truncate">{doc.url}</span>
                          </a>
                        ) : (
                          <span className="text-[11px] text-slate-400 italic">
                            No external link
                          </span>
                        )}
                      </td>
                      <td className="p-3 text-center">
                        {isVerified ? (
                          <div className="space-y-1">
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-300">
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                              <span>Verified</span>
                            </span>
                            <div className="text-[10px] text-slate-500">
                              {doc.verifiedBy || 'HoD / Officer'} {doc.verificationDate ? `• ${doc.verificationDate}` : ''}
                            </div>
                          </div>
                        ) : isRejected ? (
                          <div className="space-y-1">
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-rose-100 text-rose-800 border border-rose-300">
                              <XCircle className="w-3.5 h-3.5 text-rose-600" />
                              <span>Not Verified (Rejected)</span>
                            </span>
                            {doc.verificationRemarks && (
                              <div className="text-[10px] text-rose-600 truncate max-w-[180px]">
                                {doc.verificationRemarks}
                              </div>
                            )}
                          </div>
                        ) : (
                          <div className="space-y-1">
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-amber-100 text-amber-800 border border-amber-300">
                              <Clock className="w-3.5 h-3.5 text-amber-600" />
                              <span>Not Verified (Pending)</span>
                            </span>
                            <div className="text-[10px] text-amber-700">
                              Awaiting Officer Review
                            </div>
                          </div>
                        )}
                      </td>
                    </tr>
                  );
                })}
              {evidenceList.length === 0 && (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-slate-400 text-xs">
                    No evidence documents uploaded yet. Upload proofs in the Evidence Locker.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* INSTITUTIONAL DEADLINES & STATUTORY CUT-OFFS (Placed below KPI Attainment) */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-blue-700" />
            <h3 className="text-sm font-bold text-slate-900">
              Institutional Deadlines & Timelines
            </h3>
          </div>
          {(isHod || isAdmin || isReviewer) ? (
            <button
              type="button"
              onClick={() => onNavigate('dept-performance')}
              className="text-xs font-bold text-blue-700 hover:text-blue-900 flex items-center gap-1 cursor-pointer"
            >
              <span>Manage / Set Deadlines</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          ) : (
            <span className="text-[11px] font-semibold text-slate-500">
              Department of Artificial Intelligence & Data Science
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {(deadlines && deadlines.length > 0 ? deadlines : [
            {
              id: 'dl-1',
              title: 'Self-Appraisal Form Submission (AY 2024-25)',
              category: 'Self-Appraisal',
              dueDate: '2026-11-20',
              daysRemaining: 18,
              description: 'All faculty must complete Tables A1 through G and sign Section V.'
            },
            {
              id: 'dl-2',
              title: 'Evidence Locker Upload Cut-off',
              category: 'Evidence Lock',
              dueDate: '2026-11-25',
              daysRemaining: 23,
              description: 'Mandatory upload cutoff for ERP attendance, feedback, and publication DOI proofs.'
            },
            {
              id: 'dl-3',
              title: 'HoD Verification & Endorsement',
              category: 'HoD Verification',
              dueDate: '2026-12-05',
              daysRemaining: 33,
              description: 'Completion of evidence audit and Stage 2 score confirmation.'
            },
            {
              id: 'dl-4',
              title: 'Reviewing Officer Final Sign-off',
              category: 'Reviewing Officer Sign-off',
              dueDate: '2026-12-15',
              daysRemaining: 43,
              description: 'Consensus grading and forwarding to HR archive.'
            }
          ]).map((dl) => (
            <div
              key={dl.id}
              className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/70 flex flex-col justify-between space-y-2"
            >
              <div>
                <div className="flex items-center justify-between text-[10px]">
                  <span className="font-bold px-2 py-0.5 rounded bg-blue-100 text-blue-900">
                    {dl.category}
                  </span>
                  <span className="text-[10px] font-extrabold text-amber-700 flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {dl.daysRemaining ? `${dl.daysRemaining} days left` : 'Active'}
                  </span>
                </div>
                <h4 className="text-xs font-bold text-slate-900 mt-2 line-clamp-1">{dl.title}</h4>
                <p className="text-[11px] text-slate-500 line-clamp-2 mt-0.5">{dl.description}</p>
              </div>
              <div className="pt-2 border-t border-slate-200/80 text-[10px] text-slate-500 font-medium">
                Due: <strong className="text-slate-800">{dl.dueDate}</strong>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 6. QUICK ACCESS NAVIGATION */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
        <h3 className="font-bold text-slate-800 text-sm mb-4 pb-2 border-b border-slate-100 flex items-center justify-between">
          <span className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-blue-600" />
            <span>Quick Navigation</span>
          </span>
          <span className="text-[11px] text-slate-400 font-medium">
            Academic Regulations • D.Y. Patil COE Pratishthan
          </span>
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <button
            onClick={() => onNavigate('5')}
            className="flex items-center justify-between p-3.5 rounded-lg bg-blue-50/50 hover:bg-blue-100/60 border border-blue-200 text-xs font-semibold text-blue-900 transition cursor-pointer"
          >
            <span className="flex items-center gap-2">
              <FileSpreadsheet className="w-4 h-4 text-blue-600" />
              <span>View Appraisal Form (Enclosure-I)</span>
            </span>
            <ChevronRight className="w-4 h-4 text-blue-600" />
          </button>

          <button
            onClick={() => onNavigate('9')}
            className="flex items-center justify-between p-3.5 rounded-lg bg-indigo-50/50 hover:bg-indigo-100/60 border border-indigo-200 text-xs font-semibold text-indigo-900 transition cursor-pointer"
          >
            <span className="flex items-center gap-2">
              <LayoutDashboard className="w-4 h-4 text-indigo-600" />
              <span>Performance Dashboard</span>
            </span>
            <ChevronRight className="w-4 h-4 text-indigo-600" />
          </button>

          <button
            onClick={() => onNavigate('6')}
            className="flex items-center justify-between p-3.5 rounded-lg bg-slate-50 hover:bg-slate-100 border border-slate-200 text-xs font-semibold text-slate-800 transition cursor-pointer"
          >
            <span className="flex items-center gap-2">
              <Upload className="w-4 h-4 text-slate-600" />
              <span>Evidence Management & URLs</span>
            </span>
            <ChevronRight className="w-4 h-4 text-slate-400" />
          </button>
        </div>
      </div>
    </div>
  );
};
