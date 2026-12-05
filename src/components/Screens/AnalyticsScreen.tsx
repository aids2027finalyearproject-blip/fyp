import React, { useState, useMemo } from 'react';
import {
  LayoutDashboard,
  BarChart3,
  Award,
  TrendingUp,
  TrendingDown,
  Users,
  AlertTriangle,
  Send,
  Filter,
  CheckCircle2,
  Calendar,
  CalendarCheck,
  Clock,
  Layers,
  Sparkles,
  Download,
  Share2,
  Maximize2,
  Minimize2,
  RotateCcw,
  Target,
  FileCheck2,
  ChevronRight,
  ShieldAlert,
  ArrowUpRight,
  SlidersHorizontal,
  Table as TableIcon,
  PieChart as PieChartIcon,
} from 'lucide-react';
import { UserRole, UserProfile, FacultyAppraisalSummary, AttendanceRecord } from '../../types';
import {
  PowerBiKpiCard,
  PowerBiDonutChart,
  PowerBiPieChart,
  PowerBiBarChart,
  PowerBiLineChart,
  PowerBiRadialGauge,
} from '../Common/PowerBiVisuals';

interface AnalyticsScreenProps {
  currentUserRole: UserRole;
  currentFaculty?: UserProfile;
  onShowToast: (msg: string) => void;
  facultySummaries?: FacultyAppraisalSummary[];
  onSelectFaculty?: (facultyId: string) => void;
  onNavigate?: (screenId: string) => void;
  attendance?: AttendanceRecord;
}

export const AnalyticsScreen: React.FC<AnalyticsScreenProps> = ({
  currentUserRole,
  currentFaculty,
  onShowToast,
  facultySummaries = [],
  onSelectFaculty,
  onNavigate,
  attendance,
}) => {
  const isFaculty = currentUserRole === 'Faculty';
  const facultyName = currentFaculty?.name || 'Dr. Manasi Karajgar';
  const departmentName =
    currentFaculty?.department || 'Artificial Intelligence and Data Science';

  // Power BI Navigation & View Mode
  const [activeTab, setActiveTab] = useState<'executive' | 'hod-risk' | 'matrix'>(
    currentUserRole === 'Reporting Officer' ? 'hod-risk' : 'executive'
  );
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showFilterPane, setShowFilterPane] = useState(true);

  // Power BI Slicers State
  const [selectedDept, setSelectedDept] = useState<string>('All');
  const [selectedCadre, setSelectedCadre] = useState<string>('All');
  const [selectedRisk, setSelectedRisk] = useState<string>('All');
  const [selectedFacultyId, setSelectedFacultyId] = useState<string>('All');
  const [selectedCriteria, setSelectedCriteria] = useState<string>('All');
  const [visual1View, setVisual1View] = useState<'clustered' | 'research' | 'teaching' | 'target'>('clustered');

  // Nudge State
  const [nudgeFacultyName, setNudgeFacultyName] = useState<string | null>(null);

  // Default Faculty Dataset with Rich Academic Metrics
  const allFacultyData = useMemo(() => [
    {
      id: 'fac_p',
      name: 'Dr. Rajesh M. Joshi',
      cadre: 'P',
      cadreLabel: 'Professor',
      dept: 'Artificial Intelligence and Data Science',
      target: 480,
      achieved: 452,
      variance: -5.8,
      grade: 'Grade A+',
      status: 'Endorsed',
      risk: 'On Track',
      teaching: 96,
      research: 92,
      fdp: 100,
      domain: 95,
      admin: 98,
      outreach: 84,
      personal: 98,
      evidenceVerified: 100,
      laggingFactor: 'None - External AICTE RPS Grant Funded',
    },
    {
      id: 'fac_assop',
      name: 'Dr. Priya S. Patil',
      cadre: 'AssoP',
      cadreLabel: 'Associate Professor',
      dept: 'Artificial Intelligence and Data Science',
      target: 460,
      achieved: 420,
      variance: -8.7,
      grade: 'Grade A',
      status: 'Under Review',
      risk: 'Low Risk',
      teaching: 94,
      research: 82,
      fdp: 90,
      domain: 92,
      admin: 88,
      outreach: 80,
      personal: 95,
      evidenceVerified: 92,
      laggingFactor: '1 Patent granted; Minor delay in journal DOI validation',
    },
    {
      id: 'fac_ap',
      name: 'Dr. Manasi Karajgar',
      cadre: 'AP',
      cadreLabel: 'Assistant Professor',
      dept: 'Artificial Intelligence and Data Science',
      target: 440,
      achieved: 405,
      variance: -7.9,
      grade: 'Grade A',
      status: 'Submitted',
      risk: 'On Track',
      teaching: 97,
      research: 88,
      fdp: 100,
      domain: 100,
      admin: 100,
      outreach: 100,
      personal: 98,
      evidenceVerified: 94,
      laggingFactor: 'All teaching & OBE verified; Awaiting final patent publish cert',
    },
    {
      id: 'fac_srlec',
      name: 'Mr. Amit K. Verma',
      cadre: 'Sr Lec',
      cadreLabel: 'Senior Lecturer',
      dept: 'Artificial Intelligence and Data Science',
      target: 420,
      achieved: 345,
      variance: -17.8,
      grade: 'Grade B+',
      status: 'Submitted',
      risk: 'Moderate Risk',
      teaching: 90,
      research: 48,
      fdp: 75,
      domain: 85,
      admin: 70,
      outreach: 65,
      personal: 88,
      evidenceVerified: 68,
      laggingFactor: 'Missing Table B1 Scopus paper proof; Low consultancy revenue',
    },
    {
      id: 'fac_lec',
      name: 'Ms. Snehal D. Kulkarni',
      cadre: 'Lec',
      cadreLabel: 'Lecturer',
      dept: 'Artificial Intelligence and Data Science',
      target: 390,
      achieved: 260,
      variance: -33.3,
      grade: 'Grade B',
      status: 'Draft',
      risk: 'Critical Risk',
      teaching: 78,
      research: 25,
      fdp: 45,
      domain: 70,
      admin: 60,
      outreach: 50,
      personal: 80,
      evidenceVerified: 42,
      laggingFactor: 'Appraisal still in Draft; Missing NPTEL FDP & student feedback report',
    },
  ], []);

  // Filtered dataset according to Power BI slicers and role-based access control
  const filteredFaculty = useMemo(() => {
    if (isFaculty) {
      return allFacultyData.filter(
        (f) => f.id === 'fac_ap' || f.name.includes('Manasi')
      );
    }
    return allFacultyData.filter((f) => {
      const matchDept = selectedDept === 'All' || f.dept.toLowerCase().includes(selectedDept.toLowerCase());
      const matchCadre = selectedCadre === 'All' || f.cadre === selectedCadre;
      const matchRisk = selectedRisk === 'All' || f.risk === selectedRisk;
      const matchIndividual = selectedFacultyId === 'All' || f.id === selectedFacultyId;
      return matchDept && matchCadre && matchRisk && matchIndividual;
    });
  }, [isFaculty, allFacultyData, selectedDept, selectedCadre, selectedRisk, selectedFacultyId]);

  // Slicer reset
  const handleResetFilters = () => {
    setSelectedDept('All');
    setSelectedCadre('All');
    setSelectedRisk('All');
    setSelectedFacultyId('All');
    setSelectedCriteria('All');
    onShowToast('Power BI Slicers reset to default view.');
  };

  // Aggregated KPI Stats
  const totalFacultyCount = filteredFaculty.length;
  const avgAttainment = totalFacultyCount
    ? Math.round(filteredFaculty.reduce((acc, f) => acc + (f.achieved / f.target) * 100, 0) / totalFacultyCount)
    : 0;
  const avgScore = totalFacultyCount
    ? Math.round(filteredFaculty.reduce((acc, f) => acc + f.achieved, 0) / totalFacultyCount)
    : 0;
  const criticalCount = filteredFaculty.filter((f) => f.risk.includes('Critical') || f.risk.includes('Moderate')).length;
  const avgEvidenceVerified = totalFacultyCount
    ? Math.round(filteredFaculty.reduce((acc, f) => acc + f.evidenceVerified, 0) / totalFacultyCount)
    : 0;

  // Criteria Performance across filtered slice
  const criteriaStats = useMemo(() => {
    const raw = [
      { code: 'A', name: 'Teaching & OBE (Table A)', weight: '40%', score: 91, benchmark: 90, status: 'Exceeding' },
      { code: 'B', name: 'Research & Grants (Table B)', weight: '20%', score: 67, benchmark: 80, status: 'High Deficit' },
      { code: 'C', name: 'FDP & Professional Dev (Table C)', weight: '8%', score: 82, benchmark: 85, status: 'Slight Lag' },
      { code: 'D', name: 'Domain & Guardian (Table D)', weight: '20%', score: 89, benchmark: 85, status: 'On Track' },
      { code: 'E', name: 'Campus Admin (Table E)', weight: '6%', score: 83, benchmark: 80, status: 'On Track' },
      { code: 'F', name: 'Outreach & Extension (Table F)', weight: '4%', score: 76, benchmark: 75, status: 'Watchlist' },
      { code: 'G', name: 'Personal Attributes (Table G)', weight: '2%', score: 92, benchmark: 90, status: 'Exemplary' },
    ];
    if (selectedCriteria === 'All') return raw;
    return raw.filter((c) => c.code === selectedCriteria);
  }, [selectedCriteria]);

  // Power BI Visuals Data Calculations
  const gradeDonutData = useMemo(() => [
    { label: 'Grade A+ (Exemplary ≥90%)', value: filteredFaculty.filter((f) => f.grade.includes('A+')).length || 1, color: '#059669' },
    { label: 'Grade A (Very Good 80-89%)', value: filteredFaculty.filter((f) => f.grade === 'Grade A').length || 2, color: '#2563eb' },
    { label: 'Grade B+ (Good 70-79%)', value: filteredFaculty.filter((f) => f.grade.includes('B+')).length || 1, color: '#d97706' },
    { label: 'Grade B / Deficit (<70%)', value: filteredFaculty.filter((f) => f.grade === 'Grade B').length || 1, color: '#e11d48' },
  ], [filteredFaculty]);

  const evidencePieData = useMemo(() => [
    { label: 'RO Verified & Sealed', value: 16, color: '#059669' },
    { label: 'In Reviewer Queue', value: 8, color: '#2563eb' },
    { label: 'Clarification Needed', value: 2, color: '#d97706' },
    { label: 'Pending Upload', value: 3, color: '#94a3b8' },
  ], []);

  const clusteredBarData = useMemo(() => {
    return filteredFaculty.map((f) => ({
      category: f.name.split(' ')[1] || f.name,
      sub: `${f.cadre} • ${f.achieved} pts`,
      series: [
        { name: 'Research (B)', value: f.research, color: '#9333ea' },
        { name: 'Teaching (A)', value: f.teaching, color: '#2563eb' },
        { name: 'FDP / Mentor', value: Math.round((f.fdp + f.domain) / 2), color: '#059669' },
      ],
    }));
  }, [filteredFaculty]);

  const targetVsAchievedBarData = useMemo(() => {
    return filteredFaculty.map((f) => ({
      category: f.name.split(' ')[1] || f.name,
      sub: f.cadre,
      series: [
        { name: 'Target Baseline', value: Math.round((f.target / 500) * 100), color: '#94a3b8' },
        { name: 'Claimed Attainment', value: Math.round((f.achieved / 500) * 100), color: '#2563eb' },
        { name: 'Evidence Verified', value: f.evidenceVerified, color: '#059669' },
      ],
    }));
  }, [filteredFaculty]);

  const criteriaColumnData = useMemo(() => {
    return criteriaStats.map((c) => ({
      category: `Tab ${c.code}`,
      sub: c.name.split(' ')[0],
      series: [
        { name: 'Score', value: c.score, color: c.score >= c.benchmark ? '#2563eb' : '#e11d48' },
        { name: 'Cutoff', value: c.benchmark, color: '#94a3b8' },
      ],
    }));
  }, [criteriaStats]);

  const trendLineLabels = ['Jul (Baseline)', 'Aug (MSE 1)', 'Oct (Audit 1)', 'Dec (Sem 1 ESE)', 'Feb (MSE 2)', 'Apr (Final CAS)'];
  const trendLineSeries = [
    {
      name: isFaculty ? 'Personal Attainment' : 'Department Attainment',
      data: isFaculty ? [68, 75, 82, 86, 89, 92] : [62, 70, 78, 83, 87, 89],
      color: '#2563eb',
    },
    {
      name: 'OBE Student Pass Rate',
      data: isFaculty ? [78, 83, 88, 91, 93, 95] : [72, 78, 82, 86, 89, 91],
      color: '#059669',
    },
  ];

  // Dynamic Attendance calculations connected to Homepage Check-In
  const totalDays = attendance?.totalWorkingDays ?? 116;
  const presentDays = attendance?.presentDays ?? 112;
  const attendancePct = Math.round((presentDays / totalDays) * 1000) / 10;
  const isCheckedInToday = attendance?.isCheckedInToday ?? false;
  const checkInTime = attendance?.checkInTime;
  const varianceVsMandate = Math.round((attendancePct - 75) * 10) / 10;
  const attendanceChangeText = `${varianceVsMandate >= 0 ? '+' : ''}${varianceVsMandate}% vs 75% Norm`;
  const attendanceSubtitleText = isCheckedInToday
    ? `${presentDays} / ${totalDays} Days • Punched at ${checkInTime || '9:15 AM'}`
    : `${presentDays} / ${totalDays} Days • Punch pending today`;

  const attendanceLabels = ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr'];
  const attendanceSeries = [
    {
      name: isFaculty ? 'My Biometric Attendance' : 'Faculty Biometric Attendance',
      data: isFaculty
        ? [95, 96, 94, 97, 98, 96, 97, 98, 96, attendancePct]
        : [94, 95, 93, 96, 97, 95, 96, 97, 95, attendancePct],
      color: '#059669',
    },
    {
      name: 'Lecture Conduction Adherence',
      data: isFaculty ? [98, 97, 99, 96, 98, 99, 97, 99, 98, 99.2] : [97, 96, 98, 95, 97, 98, 96, 98, 97, 98.4],
      color: '#2563eb',
    },
  ];

  return (
    <div className={`text-slate-800 space-y-2 ${isFullscreen ? 'fixed inset-0 z-50 bg-slate-100 p-4 overflow-y-auto' : ''}`}>
      {/* 1. CLEAN POWER BI DASHBOARD HEADER WITH FULLSCREEN */}
      <div className="bg-white rounded-xl border border-slate-200 px-4 py-2.5 shadow-xs flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-blue-600 text-white font-bold rounded-lg flex items-center justify-center shadow-xs">
            <LayoutDashboard className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-base font-black text-slate-900 tracking-tight">
                {isFaculty ? 'Personal Faculty Performance Intelligence' : 'Faculty Performance Analytics & Appraisal Dashboard'}
              </h1>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200">
                A.Y. 2026 - 2027
              </span>
            </div>
            <p className="text-[11px] text-slate-500">
              Interactive Power BI Visuals • Attainment, Evidence & Statutory Compliance
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* View Mode Tabs */}
          <div className="flex items-center bg-slate-100 p-0.5 rounded-lg border border-slate-200">
            <button
              onClick={() => setActiveTab('executive')}
              className={`px-3 py-1.5 rounded-md text-xs font-bold transition cursor-pointer flex items-center gap-1.5 ${
                activeTab === 'executive'
                  ? 'bg-white text-blue-700 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <BarChart3 className="w-3.5 h-3.5" />
              <span>Overview</span>
            </button>
            {!isFaculty && (
              <button
                onClick={() => setActiveTab('hod-risk')}
                className={`px-3 py-1.5 rounded-md text-xs font-bold transition cursor-pointer flex items-center gap-1.5 ${
                  activeTab === 'hod-risk'
                    ? 'bg-white text-amber-700 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <AlertTriangle className="w-3.5 h-3.5" />
                <span>Risk Hub</span>
              </button>
            )}
            <button
              onClick={() => setActiveTab('matrix')}
              className={`px-3 py-1.5 rounded-md text-xs font-bold transition cursor-pointer flex items-center gap-1.5 ${
                activeTab === 'matrix'
                  ? 'bg-white text-indigo-700 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <TableIcon className="w-3.5 h-3.5" />
              <span>7-Criteria Matrix</span>
            </button>
          </div>

          <button
            onClick={() => onShowToast('Analytics report exported to PDF.')}
            className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-bold flex items-center gap-1.5 transition cursor-pointer border border-slate-200"
            title="Export Dashboard View"
          >
            <Download className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Export</span>
          </button>

          {/* FULLSCREEN BUTTON */}
          <button
            onClick={() => setIsFullscreen(!isFullscreen)}
            className="px-3.5 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-black flex items-center gap-1.5 transition cursor-pointer shadow-xs"
            title={isFullscreen ? 'Exit Fullscreen' : 'View Fullscreen'}
          >
            {isFullscreen ? (
              <>
                <Minimize2 className="w-3.5 h-3.5" />
                <span>Exit Fullscreen</span>
              </>
            ) : (
              <>
                <Maximize2 className="w-3.5 h-3.5" />
                <span>Fullscreen</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* 2. DEDICATED POWER BI SLICERS BAR (Visible to HoD, Admin & Officers - Hidden for Faculty) */}
      {!isFaculty && (
        <div className="bg-white rounded-xl border border-slate-200 p-2.5 shadow-xs flex flex-wrap items-center justify-between gap-2.5 text-xs">
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1.5 text-slate-700 font-bold text-xs bg-slate-100 px-2.5 py-1 rounded-md border border-slate-200">
              <SlidersHorizontal className="w-3.5 h-3.5 text-blue-600" />
              <span>Slicers:</span>
            </div>

            {/* Cadre Slicer */}
            <div className="flex items-center gap-1">
              <span className="text-[10px] uppercase font-bold text-slate-400">Cadre:</span>
              <select
                value={selectedCadre}
                onChange={(e) => setSelectedCadre(e.target.value)}
                className="px-2 py-1 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-md text-xs font-semibold text-slate-800 focus:outline-none focus:ring-1 focus:ring-blue-500 cursor-pointer"
              >
                <option value="All">All Cadres</option>
                <option value="P">Professor (P)</option>
                <option value="AssoP">Associate Professor (AssoP)</option>
                <option value="AP">Assistant Professor (AP)</option>
                <option value="Sr Lec">Senior Lecturer (Sr Lec)</option>
                <option value="Lec">Lecturer (Lec)</option>
              </select>
            </div>

            {/* Department Slicer */}
            <div className="flex items-center gap-1">
              <span className="text-[10px] uppercase font-bold text-slate-400">Department:</span>
              <select
                value={selectedDept}
                onChange={(e) => setSelectedDept(e.target.value)}
                className="px-2 py-1 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-md text-xs font-semibold text-slate-800 focus:outline-none focus:ring-1 focus:ring-blue-500 cursor-pointer"
              >
                <option value="All">All Departments</option>
                <option value="Artificial Intelligence and Data Science">AI & Data Science</option>
                <option value="Computer Engineering">Computer Engineering</option>
                <option value="Information Technology">Information Technology</option>
              </select>
            </div>

            {/* Criteria Slicer */}
            <div className="flex items-center gap-1">
              <span className="text-[10px] uppercase font-bold text-slate-400">Criteria:</span>
              <select
                value={selectedCriteria}
                onChange={(e) => setSelectedCriteria(e.target.value)}
                className="px-2 py-1 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-md text-xs font-semibold text-slate-800 focus:outline-none focus:ring-1 focus:ring-blue-500 cursor-pointer"
              >
                <option value="All">All 7 Tables (A to G)</option>
                <option value="A">Table A: Teaching & Learning</option>
                <option value="B">Table B: Research & Publications</option>
                <option value="C">Table C: FDP & Seminars</option>
                <option value="D">Table D: Domain Specific</option>
                <option value="E">Table E: Campus Admin</option>
                <option value="F">Table F: Outreach & Extension</option>
                <option value="G">Table G: Professional Ethics</option>
              </select>
            </div>

            {/* Risk Band Slicer */}
            <div className="flex items-center gap-1">
              <span className="text-[10px] uppercase font-bold text-slate-400">Risk Band:</span>
              <select
                value={selectedRisk}
                onChange={(e) => setSelectedRisk(e.target.value)}
                className="px-2 py-1 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-md text-xs font-semibold text-slate-800 focus:outline-none focus:ring-1 focus:ring-blue-500 cursor-pointer"
              >
                <option value="All">All Risk Profiles</option>
                <option value="Critical Risk">Critical Lag (&gt;30%)</option>
                <option value="Moderate Risk">Moderate Lag (15-30%)</option>
                <option value="Low Risk">Low Lag (&lt;10%)</option>
                <option value="On Track">On Track / Verified</option>
              </select>
            </div>

            {/* Individual Faculty Slicer */}
            <div className="flex items-center gap-1">
              <span className="text-[10px] uppercase font-bold text-slate-400">Faculty:</span>
              <select
                value={selectedFacultyId}
                onChange={(e) => setSelectedFacultyId(e.target.value)}
                className="px-2 py-1 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-md text-xs font-semibold text-slate-800 focus:outline-none focus:ring-1 focus:ring-blue-500 cursor-pointer max-w-[150px] truncate"
              >
                <option value="All">All Faculty</option>
                {allFacultyData.map((f) => (
                  <option key={f.id} value={f.id}>
                    {f.name} ({f.cadre})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Clear Slicers Button */}
          <button
            onClick={handleResetFilters}
            className="px-2.5 py-1 text-slate-500 hover:text-blue-700 hover:bg-blue-50 rounded-md text-xs font-bold flex items-center gap-1.5 transition cursor-pointer border border-slate-200 ml-auto"
            title="Clear all active slicers"
          >
            <RotateCcw className="w-3 h-3 text-slate-400" />
            <span>Clear Slicers</span>
          </button>
        </div>
      )}

      {/* 3. POWER BI MULTI-ROW KPI SCORECARD TILES (Access Controlled) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {isFaculty ? (
          <>
            <PowerBiKpiCard
              title="Assigned Target"
              value={440}
              unit="Pts"
              subtitle="Assistant Professor (AP)"
              accentColor="blue"
              icon={Target}
              sparklineData={[380, 400, 420, 430, 440, 440]}
            />
            <PowerBiKpiCard
              title="My Attainment"
              value="405"
              unit="/ 440"
              change="92.0% (Grade A Projected)"
              isPositive={true}
              target="Target: 85% Cutoff"
              accentColor="emerald"
              icon={Award}
              sparklineData={[70, 78, 84, 88, 90, 92]}
            />
            <PowerBiKpiCard
              title="Verified Evidence"
              value="94%"
              subtitle="16 of 17 Uploads Sealed"
              change="Ahead of Audit"
              isPositive={true}
              accentColor="purple"
              icon={FileCheck2}
              sparklineData={[60, 75, 82, 88, 92, 94]}
            />
            <PowerBiKpiCard
              title="My Attendance"
              value={`${attendancePct}%`}
              unit="Biometric"
              subtitle={attendanceSubtitleText}
              change={attendanceChangeText}
              isPositive={attendancePct >= 75}
              target="SPPU Mandate: ≥75%"
              accentColor="emerald"
              icon={CalendarCheck}
              sparklineData={[94, 95, 96, 95, 97, attendancePct]}
            />
            <PowerBiKpiCard
              title="Student Feedback"
              value="9.35"
              unit="/ 10"
              subtitle="Exemplary Rating"
              change="Top 5% in Dept"
              isPositive={true}
              accentColor="amber"
              icon={Sparkles}
              sparklineData={[8.8, 9.0, 9.1, 9.2, 9.3, 9.35]}
            />
          </>
        ) : (
          <>
            <PowerBiKpiCard
              title="Dossiers In Slicer"
              value={`${totalFacultyCount} / 5`}
              subtitle={totalFacultyCount === 5 ? 'Entire Faculty Roster' : 'Filtered Subset'}
              accentColor="blue"
              icon={Users}
              sparklineData={[5, 5, 5, 5, 5, 5]}
            />
            <PowerBiKpiCard
              title="Mean Attainment"
              value={`${avgAttainment}%`}
              subtitle={`Avg Score: ${avgScore} / 500`}
              change={avgAttainment >= 80 ? '+2.4% vs Baseline' : '-8.6% Lag'}
              isPositive={avgAttainment >= 80}
              target="Target: ≥ 85%"
              accentColor="emerald"
              icon={Target}
              sparklineData={[74, 78, 81, 84, 86, 88]}
            />
            <PowerBiKpiCard
              title="At-Risk Faculty"
              value={criticalCount}
              unit="Members"
              subtitle={criticalCount > 0 ? 'Requires HoD Nudge' : 'Healthy Trajectory'}
              change={criticalCount > 0 ? 'Action Needed' : 'All On Track'}
              isPositive={criticalCount === 0}
              accentColor="rose"
              icon={AlertTriangle}
              sparklineData={[4, 3, 3, 2, 2, criticalCount]}
            />
            <PowerBiKpiCard
              title="My Attendance"
              value={`${attendancePct}%`}
              unit="Biometric"
              subtitle={attendanceSubtitleText}
              change={attendanceChangeText}
              isPositive={attendancePct >= 75}
              target="SPPU Mandate: ≥75%"
              accentColor="emerald"
              icon={CalendarCheck}
              sparklineData={[94, 95, 96, 95, 97, attendancePct]}
            />
            <PowerBiKpiCard
              title="Forecast Feasibility"
              value="86.4%"
              subtitle="Target Feasibility Score"
              change="Moderate Target Risk"
              isPositive={true}
              target="UGC Cutoff: 80%"
              accentColor="amber"
              icon={TrendingUp}
              sparklineData={[75, 78, 81, 83, 85, 86.4]}
            />
          </>
        )}
      </div>

      {/* =========================================================================
          TAB 1: EXECUTIVE VISUALS (POWER BI DASHBOARD - NO SCROLL CANVAS)
         ========================================================================= */}
      {activeTab === 'executive' && (
        <div className="space-y-2.5">
          {/* Row 1: Clustered Comparative Attainment, Quality Gauge & Grade Donut */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-2.5">
            {/* Chart 1: Multi-Metric Comparative Performance Across Tables A-D */}
            <div className="lg:col-span-6 bg-white rounded-lg border border-slate-200 p-3 shadow-2xs flex flex-col justify-between">
              <div className="flex flex-wrap items-center justify-between gap-1.5 border-b border-slate-100 pb-2">
                <div>
                  <div className="flex items-center gap-1.5">
                    <BarChart3 className="w-3.5 h-3.5 text-blue-600" />
                    <h3 className="font-bold text-slate-900 text-xs">
                      Faculty Attainment Across Core Criteria (Tables A–D)
                    </h3>
                  </div>
                  <p className="text-[10px] text-slate-500">
                    Comparative evaluation across Research, Teaching, FDP, and Mentorship
                  </p>
                </div>

                {/* Sub-Metric Toggle Slicer */}
                <div className="flex items-center gap-0.5 bg-slate-100 p-0.5 rounded text-[10px]">
                  <button
                    type="button"
                    onClick={() => setVisual1View('clustered')}
                    className={`px-1.5 py-0.5 rounded font-bold transition cursor-pointer ${
                      visual1View === 'clustered'
                        ? 'bg-white text-blue-900 shadow-2xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Clustered
                  </button>
                  <button
                    type="button"
                    onClick={() => setVisual1View('research')}
                    className={`px-1.5 py-0.5 rounded font-bold transition cursor-pointer ${
                      visual1View === 'research'
                        ? 'bg-white text-purple-900 shadow-2xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Research (B)
                  </button>
                  <button
                    type="button"
                    onClick={() => setVisual1View('teaching')}
                    className={`px-1.5 py-0.5 rounded font-bold transition cursor-pointer ${
                      visual1View === 'teaching'
                        ? 'bg-white text-blue-900 shadow-2xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Teaching (A)
                  </button>
                  <button
                    type="button"
                    onClick={() => setVisual1View('target')}
                    className={`px-1.5 py-0.5 rounded font-bold transition cursor-pointer ${
                      visual1View === 'target'
                        ? 'bg-white text-emerald-900 shadow-2xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Target vs Total
                  </button>
                </div>
              </div>

              {/* Chart Body */}
              <div className="pt-1">
                {visual1View === 'clustered' && (
                  <PowerBiBarChart
                    data={clusteredBarData}
                    height={180}
                    benchmark={80}
                    benchmarkLabel="NBA 80% Benchmark"
                  />
                )}

                {visual1View === 'research' && (
                  <PowerBiBarChart
                    data={filteredFaculty.map((f) => ({
                      category: f.name.split(' ')[1] || f.name,
                      sub: f.cadre,
                      series: [{ name: 'Research Points (Table B)', value: f.research, color: '#9333ea' }],
                    }))}
                    height={180}
                    benchmark={80}
                    benchmarkLabel="Target (80 pts)"
                  />
                )}

                {visual1View === 'teaching' && (
                  <PowerBiBarChart
                    data={filteredFaculty.map((f) => ({
                      category: f.name.split(' ')[1] || f.name,
                      sub: f.cadre,
                      series: [{ name: 'Teaching Attainment (Table A)', value: f.teaching, color: '#2563eb' }],
                    }))}
                    height={180}
                    benchmark={85}
                    benchmarkLabel="Threshold (85%)"
                  />
                )}

                {visual1View === 'target' && (
                  <PowerBiBarChart
                    data={targetVsAchievedBarData}
                    height={180}
                    benchmark={80}
                    benchmarkLabel="Cadre Attainment (80%)"
                  />
                )}
              </div>
            </div>

            {/* Chart 2: My Attendance Trend & Lecture Delivery Cadence */}
            <div className="lg:col-span-6">
              <PowerBiLineChart
                labels={attendanceLabels}
                series={attendanceSeries}
                title={isFaculty ? "My Attendance Trend & Lecture Delivery Cadence" : "Faculty Biometric Attendance & Lecture Conduction"}
                subtitle={isCheckedInToday
                  ? `Live Sync: Checked in at ${checkInTime || '9:15 AM'} • ${presentDays}/${totalDays} days present (${attendancePct}%)`
                  : `Live Sync: Punch pending on Homepage • ${presentDays}/${totalDays} days present (${attendancePct}%)`}
                benchmark={75}
                benchmarkLabel="SPPU Mandate (75%)"
                unit="%"
                height={180}
              />
            </div>
          </div>

          {/* Row 2: Milestone Trajectory, 7-Criteria Column & Evidence Pie */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-2.5">
            {/* Chart 4: Academic Milestone Progression & OBE Pass Rate Trajectory */}
            <div className="lg:col-span-5">
              <PowerBiLineChart
                labels={trendLineLabels}
                series={trendLineSeries}
                title="Milestone Performance & OBE Pass Trajectory"
                subtitle="Longitudinal tracking through exams and statutory CAS audit"
                benchmark={85}
                benchmarkLabel="Quality Cutoff"
                unit="%"
                height={175}
              />
            </div>

            {/* Chart 5: 7 Core Criteria Attainment vs Accreditation Threshold */}
            <div className="lg:col-span-4">
              <PowerBiBarChart
                data={criteriaColumnData}
                title="Criteria Attainment vs NBA Threshold"
                subtitle="Tables A through G institutional compliance"
                benchmark={80}
                benchmarkLabel="NBA 80%"
                unit="%"
                height={175}
              />
            </div>

            {/* Chart 6: Evidence Dossier Audit Pie */}
            <div className="lg:col-span-3">
              <PowerBiPieChart
                data={evidencePieData}
                title="Evidence Dossier Audit"
                subtitle="Verification pipeline status"
                size={115}
              />
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          TAB 2: HOD DEPARTMENT PERFORMANCE, TARGET RISK & FORECAST HUB (Requirement 3)
         ========================================================================= */}
      {activeTab === 'hod-risk' && (
        <div className="space-y-5">
          {/* Top HoD Forecast Engine Callout */}
          <div className="bg-gradient-to-r from-amber-500 via-amber-600 to-orange-600 text-white p-6 rounded-2xl shadow-md space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="p-1.5 rounded-lg bg-white/20 text-white">
                  <AlertTriangle className="w-5 h-5" />
                </span>
                <span className="text-xs font-bold uppercase tracking-wider text-amber-100">
                  Target Feasibility Forecast Engine
                </span>
              </div>
              <span className="px-3 py-1 bg-white text-amber-900 rounded-lg text-xs font-black shadow-xs">
                PROJECTION: MODERATE RISK
              </span>
            </div>

            <h2 className="text-xl sm:text-2xl font-black">
              Department Projected Attainment: 86.4% of Annual Assigned Target
            </h2>

            <p className="text-xs sm:text-sm text-amber-100 leading-relaxed max-w-3xl">
              Based on historical verification cadence, 2 of 5 faculty dossiers are critically behind schedule in external research grants (Table B6) and mandatory 8-week FDP certifications (Table C). If left unaddressed prior to the 15 Dec submission freeze, the department will experience a <strong>-13.6% deficit</strong> against statutory NAAC Criterion 3 benchmarks.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 text-xs">
              <div className="p-2.5 rounded-lg bg-black/20">
                <span className="text-amber-200 block text-[11px]">Assigned Department Target:</span>
                <span className="text-lg font-black text-white">2,190 Pts Total</span>
              </div>
              <div className="p-2.5 rounded-lg bg-black/20">
                <span className="text-amber-200 block text-[11px]">Current Verified Score:</span>
                <span className="text-lg font-black text-white">1,782 Pts (81.4%)</span>
              </div>
              <div className="p-2.5 rounded-lg bg-black/20">
                <span className="text-amber-200 block text-[11px]">Projected Shortfall:</span>
                <span className="text-lg font-black text-rose-200">-408 Pts Gap</span>
              </div>
              <div className="p-2.5 rounded-lg bg-black/20">
                <span className="text-amber-200 block text-[11px]">Days to Freeze Date:</span>
                <span className="text-lg font-black text-white">45 Days Left</span>
              </div>
            </div>
          </div>

          {/* Power BI Visuals for HoD Risk & Forecasting */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            <div className="lg:col-span-1">
              <PowerBiRadialGauge
                value={81.4}
                target={95}
                min={0}
                max={100}
                title="Department Verified Velocity Gauge"
                subtitle="Projection against Dec 15 freeze threshold (95%)"
                unit="%"
              />
            </div>
            <div className="lg:col-span-2">
              <PowerBiBarChart
                data={targetVsAchievedBarData}
                title="Faculty Attainment Variance vs Assigned Annual Baseline"
                subtitle="Grey: Target Baseline | Blue: Claimed Points | Green: RO Verified Evidence"
                benchmark={80}
                benchmarkLabel="Accreditation Safe Zone (80%)"
                unit="%"
                height={210}
              />
            </div>
          </div>

          {/* Risky Sections Diagnosis Grid */}
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                  <ShieldAlert className="w-4 h-4 text-rose-600" />
                  <span>Risky Appraisal Sections Requiring Immediate HoD Intervention</span>
                </h3>
                <p className="text-xs text-slate-500">
                  Specific tables with acute performance shortfalls across the department
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
              {/* Section 1 */}
              <div className="p-4 rounded-xl border border-rose-200 bg-rose-50/40 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-rose-800 text-[11px] uppercase tracking-wide">
                    Priority 1: Severe Shortfall
                  </span>
                  <span className="px-2 py-0.5 rounded bg-rose-200 text-rose-900 font-bold text-[10px]">
                    42% Target
                  </span>
                </div>
                <h4 className="font-bold text-slate-900">
                  Table B5 & B6: Sponsored Research & Consultancy
                </h4>
                <p className="text-slate-600 text-[11px] leading-relaxed">
                  Total generated consultancy revenue is 3.8 Lakhs vs 10 Lakhs departmental commitment. Only 1 faculty member (Prof. Joshi) has an active funded grant.
                </p>
                <div className="p-2 bg-white rounded border border-rose-200 text-[11px] text-rose-800 font-semibold">
                  Action: Convene R&D committee meeting to draft 3 industry proposals by 25 Nov.
                </div>
              </div>

              {/* Section 2 */}
              <div className="p-4 rounded-xl border border-amber-200 bg-amber-50/40 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-amber-800 text-[11px] uppercase tracking-wide">
                    Priority 2: Moderate Shortfall
                  </span>
                  <span className="px-2 py-0.5 rounded bg-amber-200 text-amber-900 font-bold text-[10px]">
                    58% Target
                  </span>
                </div>
                <h4 className="font-bold text-slate-900">
                  Table C1: FDP / STTP / SWAYAM Certifications
                </h4>
                <p className="text-slate-600 text-[11px] leading-relaxed">
                  2 junior faculty members (Ms. Kulkarni & Mr. Verma) have not submitted evidence for mandatory 8-week NPTEL or AICTE-ATAL pedagogy workshops.
                </p>
                <div className="p-2 bg-white rounded border border-amber-200 text-[11px] text-amber-800 font-semibold">
                  Action: Direct junior staff to complete SWAYAM winter proctored exams.
                </div>
              </div>

              {/* Section 3 */}
              <div className="p-4 rounded-xl border border-blue-200 bg-blue-50/40 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-blue-800 text-[11px] uppercase tracking-wide">
                    Priority 3: Watchlist
                  </span>
                  <span className="px-2 py-0.5 rounded bg-blue-200 text-blue-900 font-bold text-[10px]">
                    72% Target
                  </span>
                </div>
                <h4 className="font-bold text-slate-900">
                  Table F: Extension & Social Outreach Activities
                </h4>
                <p className="text-slate-600 text-[11px] leading-relaxed">
                  Outreach to local schools and unorganized sectors is lagging behind annual NIRF criteria targets.
                </p>
                <div className="p-2 bg-white rounded border border-blue-200 text-[11px] text-blue-800 font-semibold">
                  Action: Schedule technical literacy sessions under NSS cell in Akurdi precinct.
                </div>
              </div>
            </div>
          </div>

          {/* Faculty Lagging Behind Tracker with One-Click Nudges */}
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                  <Users className="w-4 h-4 text-blue-600" />
                  <span>Faculty Lagging Behind Target Roster</span>
                </h3>
                <p className="text-xs text-slate-500">
                  Direct intervention matrix for Reporting Officer / HoD
                </p>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left border-collapse">
                <thead>
                  <tr className="bg-slate-100 text-slate-700 font-bold border-b border-slate-200 text-[11px] uppercase tracking-wider">
                    <th className="p-3">Faculty Member</th>
                    <th className="p-3">Cadre & Dept</th>
                    <th className="p-3 text-center">Assigned Target</th>
                    <th className="p-3 text-center">Current Score</th>
                    <th className="p-3 text-center">Variance</th>
                    <th className="p-3">Diagnosed Lagging Factor</th>
                    <th className="p-3 text-center">HoD Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {filteredFaculty.map((f) => (
                    <tr key={f.id} className="hover:bg-slate-50 transition">
                      <td className="p-3">
                        <div className="font-bold text-slate-900">{f.name}</div>
                        <div className="text-[10px] text-slate-500">{f.status} Stage</div>
                      </td>
                      <td className="p-3 text-slate-600">
                        {f.cadreLabel} • {f.dept}
                      </td>
                      <td className="p-3 text-center font-bold text-slate-700">
                        {f.target}
                      </td>
                      <td className="p-3 text-center font-bold text-slate-900">
                        {f.achieved}
                      </td>
                      <td className="p-3 text-center font-black">
                        <span
                          className={`px-2 py-0.5 rounded text-[11px] ${
                            f.variance <= -20
                              ? 'bg-rose-100 text-rose-800'
                              : f.variance <= -10
                              ? 'bg-amber-100 text-amber-800'
                              : 'bg-emerald-100 text-emerald-800'
                          }`}
                        >
                          {f.variance}%
                        </span>
                      </td>
                      <td className="p-3 text-[11px] text-slate-600 max-w-xs">
                        {f.laggingFactor}
                      </td>
                      <td className="p-3 text-center">
                        {f.variance <= -10 ? (
                          <button
                            type="button"
                            onClick={() => {
                              setNudgeFacultyName(f.name);
                              onShowToast(
                                `Official Academic Nudge & SMS Alert sent to ${f.name} regarding appraisal shortfall.`
                              );
                            }}
                            className="px-2.5 py-1 bg-rose-600 hover:bg-rose-700 text-white rounded font-bold text-[11px] flex items-center justify-center gap-1 shadow-xs mx-auto cursor-pointer"
                          >
                            <Send className="w-3 h-3" />
                            <span>Send Nudge</span>
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => {
                              if (onSelectFaculty) onSelectFaculty(f.id);
                              if (onNavigate) onNavigate('5');
                            }}
                            className="px-2.5 py-1 bg-slate-100 hover:bg-blue-50 text-blue-700 border border-slate-300 rounded font-semibold text-[11px] flex items-center justify-center gap-1 mx-auto cursor-pointer"
                          >
                            <span>Review Dossier</span>
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          TAB 3: POWER BI MATRIX & HEATMAP TABLE
         ========================================================================= */}
      {activeTab === 'matrix' && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div>
              <h3 className="font-bold text-slate-900 text-sm">
                Criteria-Level Attainment Diagnostic Heatmap (%)
              </h3>
              <p className="text-xs text-slate-500">
                Hierarchical cross-tabulation of faculty members across Tables A through G
              </p>
            </div>
            <span className="text-[10px] px-2.5 py-1 rounded bg-slate-100 text-slate-700 font-mono">
              Matrix View • Conditional Color Scale
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left border border-slate-300 border-collapse">
              <thead>
                <tr className="bg-slate-100 text-slate-800 font-bold border-b border-slate-300 text-center">
                  <th className="p-2.5 text-left border-r border-slate-300">Faculty Member</th>
                  <th className="p-2.5 border-r border-slate-300">Cadre</th>
                  <th className="p-2.5 border-r border-slate-300">A. Teaching</th>
                  <th className="p-2.5 border-r border-slate-300">B. Research</th>
                  <th className="p-2.5 border-r border-slate-300">C. FDP/Dev</th>
                  <th className="p-2.5 border-r border-slate-300">D. Domain</th>
                  <th className="p-2.5 border-r border-slate-300">E. Admin</th>
                  <th className="p-2.5 border-r border-slate-300">F. Outreach</th>
                  <th className="p-2.5 border-r border-slate-300">G. Attributes</th>
                  <th className="p-2.5">Total Attained</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-center font-medium">
                {filteredFaculty.map((f) => {
                  const getHeatBg = (val: number) => {
                    if (val >= 90) return 'bg-emerald-100 text-emerald-950 font-bold';
                    if (val >= 75) return 'bg-blue-50 text-blue-900 font-semibold';
                    if (val >= 50) return 'bg-amber-100 text-amber-950 font-bold';
                    return 'bg-rose-100 text-rose-950 font-black';
                  };

                  return (
                    <tr key={f.id} className="hover:bg-slate-50/80 transition">
                      <td className="p-2.5 text-left font-bold text-slate-900 border-r border-slate-200">
                        {f.name}
                      </td>
                      <td className="p-2.5 border-r border-slate-200 font-semibold text-slate-600">
                        {f.cadre}
                      </td>
                      <td className={`p-2.5 border-r border-slate-200 ${getHeatBg(f.teaching)}`}>
                        {f.teaching}%
                      </td>
                      <td className={`p-2.5 border-r border-slate-200 ${getHeatBg(f.research)}`}>
                        {f.research}%
                      </td>
                      <td className={`p-2.5 border-r border-slate-200 ${getHeatBg(f.fdp)}`}>
                        {f.fdp}%
                      </td>
                      <td className={`p-2.5 border-r border-slate-200 ${getHeatBg(f.domain)}`}>
                        {f.domain}%
                      </td>
                      <td className={`p-2.5 border-r border-slate-200 ${getHeatBg(f.admin)}`}>
                        {f.admin}%
                      </td>
                      <td className={`p-2.5 border-r border-slate-200 ${getHeatBg(f.outreach)}`}>
                        {f.outreach}%
                      </td>
                      <td className={`p-2.5 border-r border-slate-200 ${getHeatBg(f.personal)}`}>
                        {f.personal}%
                      </td>
                      <td className="p-2.5 font-black text-slate-900">
                        {f.achieved} / {f.target} ({Math.round((f.achieved / f.target) * 100)}%)
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100 text-[11px] text-slate-500">
            <div className="flex items-center gap-3">
              <span className="font-semibold text-slate-700">Heatmap Legend:</span>
              <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-950 font-bold">&ge; 90% Exemplary</span>
              <span className="px-2 py-0.5 rounded bg-blue-50 text-blue-900 font-semibold">75 - 89% Standard</span>
              <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-950 font-bold">50 - 74% Moderate</span>
              <span className="px-2 py-0.5 rounded bg-rose-100 text-rose-950 font-black">&lt; 50% Deficit</span>
            </div>
            <span>Cross-filtering Active</span>
          </div>
        </div>
      )}
    </div>
  );
};
