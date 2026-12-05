import React, { useState } from 'react';
import {
  TrendingUp,
  BarChart3,
  Users,
  Target,
  FileSpreadsheet,
  FileCheck2,
  Send,
  Calendar,
  Clock,
  Plus,
  CheckCircle2,
  AlertCircle,
  X,
  Bell,
  Sparkles,
  ShieldAlert,
} from 'lucide-react';
import {
  UserProfile,
  UserRole,
  FacultyAppraisalSummary,
  InstitutionalDeadline,
} from '../../types';

interface DepartmentPerformanceScreenProps {
  currentUser: UserProfile;
  currentUserRole: UserRole;
  facultySummaries: FacultyAppraisalSummary[];
  onSelectFaculty: (facId: string) => void;
  onNavigate: (screenId: string) => void;
  onShowToast: (msg: string) => void;
  deadlines: InstitutionalDeadline[];
  onAddDeadline: (deadline: Omit<InstitutionalDeadline, 'id'>) => void;
  onSendFacultyReminder: (facultyId: string, facultyName: string, message: string) => void;
}

export const DepartmentPerformanceScreen: React.FC<DepartmentPerformanceScreenProps> = ({
  currentUser,
  currentUserRole,
  facultySummaries,
  onSelectFaculty,
  onNavigate,
  onShowToast,
  deadlines,
  onAddDeadline,
  onSendFacultyReminder,
}) => {
  // Access control guard: strictly non-faculty
  const isFaculty = currentUserRole === 'Faculty';
  if (isFaculty) {
    return (
      <div className="bg-white p-8 rounded-2xl border border-rose-200 text-center space-y-3 shadow-sm">
        <ShieldAlert className="w-10 h-10 text-rose-600 mx-auto" />
        <h3 className="text-base font-bold text-slate-900">Access Restricted</h3>
        <p className="text-xs text-slate-600 max-w-md mx-auto">
          Department Performance & Target Feasibility Forecast is reserved for Head of Department (Reporting Officer), Reviewing Officer, and Administration.
        </p>
      </div>
    );
  }

  const [inspectedFacultyId, setInspectedFacultyId] = useState<string>('fac_ap');
  const [isReminderModalOpen, setIsReminderModalOpen] = useState(false);
  const [reminderFaculty, setReminderFaculty] = useState<FacultyAppraisalSummary | null>(null);
  const [reminderMessage, setReminderMessage] = useState('');
  const [isAddDeadlineOpen, setIsAddDeadlineOpen] = useState(false);
  const [newDeadline, setNewDeadline] = useState({
    title: '',
    category: 'Self-Appraisal' as InstitutionalDeadline['category'],
    dueDate: '',
    targetAudience: 'All Faculty' as InstitutionalDeadline['targetAudience'],
    description: '',
  });

  const activeInspected =
    facultySummaries.find((f) => f.facultyId === inspectedFacultyId) ||
    facultySummaries[0] || {
      facultyId: 'fac_ap',
      facultyName: 'Dr. Manasi Karajgar',
      department: 'Artificial Intelligence and Data Science',
      designation: 'Assistant Professor (AP)',
      currentStage: 2,
      status: 'Submitted',
      totalClaimed: 420,
      totalRoAssessed: 405,
      totalReviewingOfficer: 395,
      maxPossible: 500,
      grade: 'Grade A',
      lastUpdated: '15 Nov 2025',
    };

  const handleOpenReminder = (faculty: FacultyAppraisalSummary) => {
    setReminderFaculty(faculty);
    setReminderMessage(
      `Official Reminder from HoD: Please verify your pending Section claims and complete evidence uploads before the upcoming assessment cutoff date.`
    );
    setIsReminderModalOpen(true);
  };

  const handleSendReminderSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reminderFaculty) return;
    onSendFacultyReminder(reminderFaculty.facultyId, reminderFaculty.facultyName, reminderMessage);
    onShowToast(`Reminder notice successfully sent to ${reminderFaculty.facultyName}.`);
    setIsReminderModalOpen(false);
  };

  const handleCreateDeadlineSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDeadline.title || !newDeadline.dueDate) {
      onShowToast('Please provide a title and due date.');
      return;
    }
    onAddDeadline({
      title: newDeadline.title,
      category: newDeadline.category,
      dueDate: newDeadline.dueDate,
      targetAudience: newDeadline.targetAudience,
      status: 'Active',
      createdBy: currentUser.name,
      createdRole: currentUser.title || currentUserRole,
      description: newDeadline.description,
      daysRemaining: Math.max(
        1,
        Math.ceil(
          (new Date(newDeadline.dueDate).getTime() - new Date().getTime()) /
            (1000 * 60 * 60 * 24)
        )
      ),
    });
    onShowToast(`Institutional deadline "${newDeadline.title}" successfully published.`);
    setIsAddDeadlineOpen(false);
    setNewDeadline({
      title: '',
      category: 'Self-Appraisal',
      dueDate: '',
      targetAudience: 'All Faculty',
      description: '',
    });
  };

  return (
    <div className="space-y-6">
      {/* 1. HEADER BANNER */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <div className="p-2 bg-blue-100 text-blue-800 rounded-xl">
              <TrendingUp className="w-5 h-5 text-blue-700" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900">
                Department Performance & Target Feasibility Forecast
              </h2>
              <p className="text-xs text-slate-500">
                Department of Artificial Intelligence & Data Science • Administrative Oversight & Deadlines
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setIsAddDeadlineOpen(true)}
            className="px-3.5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-xs transition cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Set New Deadline</span>
          </button>
        </div>
      </div>

      {/* 2. STATUTORY INSTITUTIONAL DEADLINES */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-blue-700" />
            <h3 className="text-sm font-bold text-slate-900">
              Institutional Deadlines & Assessment Timelines
            </h3>
          </div>
          <span className="text-[11px] font-semibold text-slate-500">
            Visible to all departmental faculties
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
          {deadlines.map((dl) => (
            <div
              key={dl.id}
              className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/70 hover:bg-white hover:border-blue-300 transition-all flex flex-col justify-between space-y-2.5"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-100 text-blue-900">
                    {dl.category}
                  </span>
                  <span className="text-[10px] font-extrabold text-amber-700 flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {dl.daysRemaining ? `${dl.daysRemaining}d left` : 'Active'}
                  </span>
                </div>
                <h4 className="text-xs font-bold text-slate-900 mt-2 line-clamp-1">
                  {dl.title}
                </h4>
                <p className="text-[11px] text-slate-600 line-clamp-2 mt-1">
                  {dl.description}
                </p>
              </div>

              <div className="pt-2 border-t border-slate-200/80 flex items-center justify-between text-[10px] text-slate-500 font-medium">
                <span>Due: <strong className="text-slate-800">{dl.dueDate}</strong></span>
                <span className="truncate max-w-[110px]">By {dl.createdBy}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 3. FOUR INTERACTIVE SVG CHARTS */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Chart 1: Monthly Score Attainment Velocity */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-emerald-600" />
              <h4 className="font-bold text-xs text-slate-800 uppercase tracking-wide">
                1. Monthly Score Attainment Velocity
              </h4>
            </div>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800">
              Avg: 418 / 500 (+12%)
            </span>
          </div>

          <div className="h-44 w-full pt-2">
            <svg viewBox="0 0 450 140" className="w-full h-full overflow-visible">
              <line x1="40" y1="20" x2="430" y2="20" stroke="#f1f5f9" strokeWidth="1" strokeDasharray="3 3" />
              <line x1="40" y1="60" x2="430" y2="60" stroke="#f1f5f9" strokeWidth="1" strokeDasharray="3 3" />
              <line x1="40" y1="100" x2="430" y2="100" stroke="#f1f5f9" strokeWidth="1" strokeDasharray="3 3" />
              
              <text x="32" y="24" fontSize="9" fill="#94a3b8" textAnchor="end">500</text>
              <text x="32" y="64" fontSize="9" fill="#94a3b8" textAnchor="end">350</text>
              <text x="32" y="104" fontSize="9" fill="#94a3b8" textAnchor="end">200</text>

              <path
                d="M 60 105 L 130 92 L 205 78 L 280 54 L 355 38 L 420 28 L 420 120 L 60 120 Z"
                fill="url(#gradBlue)"
                opacity="0.15"
              />
              <path
                d="M 60 105 L 130 92 L 205 78 L 280 54 L 355 38 L 420 28"
                fill="none"
                stroke="#2563eb"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <defs>
                <linearGradient id="gradBlue" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#2563eb" />
                  <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
                </linearGradient>
              </defs>

              {[
                { x: 60, y: 105, val: '210', label: 'Jul' },
                { x: 130, y: 92, val: '260', label: 'Sep' },
                { x: 205, y: 78, val: '310', label: 'Nov' },
                { x: 280, y: 54, val: '375', label: 'Jan' },
                { x: 355, y: 38, val: '410', label: 'Mar' },
                { x: 420, y: 28, val: '445', label: 'May' },
              ].map((pt, idx) => (
                <g key={idx}>
                  <circle cx={pt.x} cy={pt.y} r="4" fill="#ffffff" stroke="#2563eb" strokeWidth="2.5" />
                  <text x={pt.x} y={pt.y - 8} fontSize="9" fontWeight="bold" fill="#1e3a8a" textAnchor="middle">{pt.val}</text>
                  <text x={pt.x} y="132" fontSize="9" fill="#64748b" textAnchor="middle">{pt.label}</text>
                </g>
              ))}
            </svg>
          </div>
        </div>

        {/* Chart 2: Attainment Across Evaluation Dimensions A-G */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-blue-600" />
              <h4 className="font-bold text-xs text-slate-800 uppercase tracking-wide">
                2. Average Attainment per Dimension (Parts A – G)
              </h4>
            </div>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-100 text-blue-900">
              Department Avg: 86.8%
            </span>
          </div>

          <div className="space-y-2 pt-1 text-xs">
            {[
              { code: 'A', name: 'Teaching Process & Feedback', pct: 94.2, color: 'bg-blue-600' },
              { code: 'B', name: 'Research, Patents & MoUs', pct: 88.5, color: 'bg-indigo-600' },
              { code: 'C', name: 'Professional Development (FDPs)', pct: 92.0, color: 'bg-emerald-600' },
              { code: 'D', name: 'Domain Activities & Guardian', pct: 86.0, color: 'bg-purple-600' },
              { code: 'E', name: 'Campus Admin Responsibilities', pct: 80.0, color: 'bg-amber-600' },
              { code: 'F', name: 'Extension & Outreach', pct: 75.0, color: 'bg-cyan-600' },
              { code: 'G', name: 'Personal Attributes', pct: 98.0, color: 'bg-rose-600' },
            ].map((d) => (
              <div key={d.code} className="space-y-1">
                <div className="flex justify-between items-center text-[11px]">
                  <span className="font-bold text-slate-700">
                    <strong className="text-blue-950 font-black">{d.code}.</strong> {d.name}
                  </span>
                  <span className="font-extrabold text-slate-800">{d.pct}%</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div className={`h-full rounded-full ${d.color}`} style={{ width: `${d.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 4. FACULTY PERFORMANCE & PROGRESS INSPECTOR */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-200 gap-3">
          <div>
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-blue-700" />
              <h3 className="text-base font-bold text-slate-900">
                Department Faculty Progress Inspector
              </h3>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Select any faculty member to review their appraisal progress, send direct reminders, or evaluate their form.
            </p>
          </div>
          <span className="text-xs font-semibold px-2.5 py-1 bg-blue-50 text-blue-800 rounded-md border border-blue-200">
            Department of AI & DS
          </span>
        </div>

        {/* Faculty Selection Grid (5 Profiles) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {[
            { id: 'fac_p', name: 'Dr. Rajesh M. Joshi', title: 'Professor', cadre: 'P', score: 452, grade: 'Grade A+', status: 'Endorsed', color: 'emerald', completion: 90.4 },
            { id: 'fac_assop', name: 'Dr. Priya S. Patil', title: 'Associate Professor', cadre: 'AssoP', score: 420, grade: 'Grade A+', status: 'Submitted', color: 'blue', completion: 84.0 },
            { id: 'fac_ap', name: 'Dr. Manasi Karajgar', title: 'Assistant Professor', cadre: 'AP', score: 405, grade: 'Grade A', status: 'Submitted', color: 'blue', completion: 81.0 },
            { id: 'fac_srlec', name: 'Mr. Amit K. Verma', title: 'Senior Lecturer', cadre: 'Sr Lec', score: 380, grade: 'Grade A', status: 'Submitted', color: 'amber', completion: 76.0 },
            { id: 'fac_lec', name: 'Ms. Snehal D. Kulkarni', title: 'Lecturer', cadre: 'Lec', score: 248, grade: 'Grade B', status: 'Draft', color: 'rose', completion: 49.6 },
          ].map((faculty) => {
            const isSelected = inspectedFacultyId === faculty.id;
            return (
              <div
                key={faculty.id}
                onClick={() => {
                  setInspectedFacultyId(faculty.id);
                  onSelectFaculty(faculty.id);
                }}
                className={`p-3.5 rounded-xl border transition-all cursor-pointer shadow-2xs flex flex-col justify-between ${
                  isSelected
                    ? 'bg-blue-50/90 border-blue-600 ring-2 ring-blue-500/30 shadow-md'
                    : 'bg-white border-slate-200 hover:border-blue-300 hover:bg-slate-50/60'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div className="w-9 h-9 rounded-full bg-blue-700 text-white font-bold text-xs flex items-center justify-center shadow-xs">
                      {faculty.name.split(' ').map((n) => n[0]).slice(0, 2).join('')}
                    </div>
                    <span
                      className={`text-[10px] px-2 py-0.5 rounded font-bold ${
                        faculty.color === 'emerald'
                          ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                          : faculty.color === 'blue'
                          ? 'bg-blue-100 text-blue-800 border border-blue-200'
                          : faculty.color === 'amber'
                          ? 'bg-amber-100 text-amber-800 border border-amber-200'
                          : 'bg-rose-100 text-rose-800 border border-rose-200'
                      }`}
                    >
                      {faculty.status}
                    </span>
                  </div>

                  <h5 className="font-bold text-xs text-slate-900 truncate">
                    {faculty.name}
                  </h5>
                  <p className="text-[11px] text-slate-500 truncate">
                    {faculty.title} ({faculty.cadre})
                  </p>
                </div>

                <div className="mt-3 pt-2.5 border-t border-slate-200/70">
                  <div className="flex items-center justify-between text-xs font-bold text-slate-900 mb-1">
                    <span>{faculty.score} / 500</span>
                    <span className="text-[10px] text-blue-700 font-extrabold">
                      {faculty.completion}%
                    </span>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-1.5 overflow-hidden">
                    <div
                      className="bg-blue-600 h-1.5 rounded-full"
                      style={{ width: `${faculty.completion}%` }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Selected Faculty Deep Performance Breakdown Panel */}
        <div className="bg-gradient-to-r from-blue-50/70 via-indigo-50/40 to-slate-50 border border-blue-200 rounded-2xl p-5 space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-blue-200/70 pb-3">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-blue-700 text-white font-black text-sm flex items-center justify-center shadow-md">
                {activeInspected.facultyName.split(' ').map((n) => n[0]).slice(0, 2).join('')}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="font-extrabold text-slate-900 text-sm sm:text-base">
                    {activeInspected.facultyName}
                  </h4>
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-100 text-blue-900 border border-blue-200">
                    {activeInspected.designation}
                  </span>
                </div>
                <p className="text-xs text-slate-600">
                  Department of Artificial Intelligence and Data Science • CAS AY 2024–25
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  onSelectFaculty(activeInspected.facultyId);
                  onNavigate('5');
                }}
                className="px-3.5 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-bold shadow-xs transition flex items-center gap-1.5 cursor-pointer"
              >
                <FileSpreadsheet className="w-3.5 h-3.5" />
                <span>Review Appraisal Form</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  onSelectFaculty(activeInspected.facultyId);
                  onNavigate('6');
                }}
                className="px-3.5 py-1.5 bg-white hover:bg-purple-50 text-purple-800 border border-purple-200 rounded-lg text-xs font-bold shadow-2xs transition flex items-center gap-1.5 cursor-pointer"
              >
                <FileCheck2 className="w-3.5 h-3.5 text-purple-600" />
                <span>Check Evidence Locker</span>
              </button>

              <button
                type="button"
                onClick={() => handleOpenReminder(activeInspected)}
                className="px-3.5 py-1.5 bg-white hover:bg-rose-50 text-rose-700 border border-rose-200 rounded-lg text-xs font-bold shadow-2xs transition flex items-center gap-1.5 cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Send Reminder</span>
              </button>
            </div>
          </div>

          {/* 4 Summary Metric Columns for Selected Faculty */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3 bg-white rounded-xl border border-blue-200/80 shadow-2xs">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block">
                Assessed CAS Score
              </span>
              <span className="text-lg font-black text-slate-900 block mt-0.5">
                {activeInspected.totalRoAssessed} <span className="text-xs font-normal text-slate-500">/ 500</span>
              </span>
              <span className="text-[10px] font-semibold text-emerald-700 mt-1 block">
                {activeInspected.grade || 'Grade A (Recommended)'}
              </span>
            </div>

            <div className="p-3 bg-white rounded-xl border border-blue-200/80 shadow-2xs">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block">
                KRA / KPI Completion
              </span>
              <span className="text-lg font-black text-blue-700 block mt-0.5">
                8 / 10 <span className="text-xs font-normal text-slate-500">Targets</span>
              </span>
              <span className="text-[10px] font-semibold text-blue-800 mt-1 block">
                80% Attainment Rate
              </span>
            </div>

            <div className="p-3 bg-white rounded-xl border border-blue-200/80 shadow-2xs">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block">
                Evidence Verification
              </span>
              <span className="text-lg font-black text-emerald-700 block mt-0.5">
                5 / 6 <span className="text-xs font-normal text-slate-500">Verified</span>
              </span>
              <span className="text-[10px] font-semibold text-emerald-800 mt-1 block">
                1 Pending HoD Audit
              </span>
            </div>

            <div className="p-3 bg-white rounded-xl border border-blue-200/80 shadow-2xs">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block">
                Current Approval Stage
              </span>
              <span className="text-lg font-black text-indigo-700 block mt-0.5">
                Stage {activeInspected.currentStage}
              </span>
              <span className="text-[10px] font-semibold text-indigo-900 mt-1 block">
                HoD Verification
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 5. REMINDER MODAL */}
      {isReminderModalOpen && reminderFaculty && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <Bell className="w-5 h-5 text-blue-700" />
                <h4 className="text-sm font-bold text-slate-900">
                  Send Reminder to {reminderFaculty.facultyName}
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setIsReminderModalOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-700 rounded-lg cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSendReminderSubmit} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Recipient Faculty:
                </label>
                <p className="text-xs font-semibold text-blue-900 bg-blue-50 px-3 py-2 rounded-lg border border-blue-200">
                  {reminderFaculty.facultyName} ({reminderFaculty.designation})
                </p>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  Reminder Message / Directive:
                </label>
                <textarea
                  value={reminderMessage}
                  onChange={(e) => setReminderMessage(e.target.value)}
                  rows={4}
                  required
                  className="w-full text-xs p-3 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter notice text..."
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsReminderModalOpen(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-lg cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-lg shadow-xs flex items-center gap-1.5 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send Official Reminder</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 6. CREATE DEADLINE MODAL */}
      {isAddDeadlineOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-blue-700" />
                <h4 className="text-sm font-bold text-slate-900">
                  Create Institutional Appraisal Deadline
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setIsAddDeadlineOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-700 rounded-lg cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateDeadlineSubmit} className="space-y-3.5 text-xs">
              <div>
                <label className="font-bold text-slate-700 block mb-1">
                  Deadline Title:
                </label>
                <input
                  type="text"
                  required
                  value={newDeadline.title}
                  onChange={(e) => setNewDeadline({ ...newDeadline, title: e.target.value })}
                  placeholder="e.g., Final Evidence Upload Cut-off"
                  className="w-full p-2.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-1 focus:ring-blue-500 font-medium"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">
                    Category:
                  </label>
                  <select
                    value={newDeadline.category}
                    onChange={(e) =>
                      setNewDeadline({
                        ...newDeadline,
                        category: e.target.value as InstitutionalDeadline['category'],
                      })
                    }
                    className="w-full p-2.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white"
                  >
                    <option value="Self-Appraisal">Self-Appraisal</option>
                    <option value="Evidence Lock">Evidence Lock</option>
                    <option value="HoD Verification">HoD Verification</option>
                    <option value="Reviewing Officer Sign-off">Reviewing Officer Sign-off</option>
                    <option value="Appeals & CAS">Appeals & CAS</option>
                  </select>
                </div>

                <div>
                  <label className="font-bold text-slate-700 block mb-1">
                    Due Date:
                  </label>
                  <input
                    type="date"
                    required
                    value={newDeadline.dueDate}
                    onChange={(e) => setNewDeadline({ ...newDeadline, dueDate: e.target.value })}
                    className="w-full p-2.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white font-medium"
                  />
                </div>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">
                  Target Audience:
                </label>
                <select
                  value={newDeadline.targetAudience}
                  onChange={(e) =>
                    setNewDeadline({
                      ...newDeadline,
                      targetAudience: e.target.value as InstitutionalDeadline['targetAudience'],
                    })
                  }
                  className="w-full p-2.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-1 focus:ring-blue-500 bg-white"
                >
                  <option value="All Faculty">All Faculty</option>
                  <option value="Assistant Professors">Assistant Professors</option>
                  <option value="HoDs & Officers">HoDs & Officers</option>
                  <option value="Entire Institution">Entire Institution</option>
                </select>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">
                  Description & Mandatory Directives:
                </label>
                <textarea
                  rows={3}
                  value={newDeadline.description}
                  onChange={(e) => setNewDeadline({ ...newDeadline, description: e.target.value })}
                  placeholder="Instructions for faculty and officers..."
                  className="w-full p-2.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsAddDeadlineOpen(false)}
                  className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg shadow-xs flex items-center gap-1.5 cursor-pointer"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Publish Deadline</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
