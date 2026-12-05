/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  SYSTEM_USERS,
  FACULTY_SUMMARIES,
  INITIAL_KPIS,
  INITIAL_TEACHING_RECORDS,
  INITIAL_EVIDENCE,
  SCORING_CRITERIA,
  WORKFLOW_STAGES,
  FACULTY_COMPARISON_DATA,
  AUDIT_REMARKS,
  INITIAL_ANNOUNCEMENTS,
  INITIAL_DEADLINES,
} from './data/initialData';
import {
  UserProfile,
  UserRole,
  KpiItem,
  AppraisalRecord,
  EvidenceItem,
  ScoringCriterion,
  WorkflowStage,
  AuditRemark,
  FacultyAppraisalSummary,
  BulletinAnnouncement,
  InstitutionalDeadline,
  AttendanceRecord,
} from './types';

// Components
import { Sidebar } from './components/Navigation/Sidebar';
import { TopBar } from './components/Navigation/TopBar';
import { Toast } from './components/Common/Toast';

// Modals
import { KpiModal } from './components/Modals/KpiModal';
import { UploadEvidenceModal } from './components/Modals/UploadEvidenceModal';
import { RemarksModal } from './components/Modals/RemarksModal';
import { BulletinBoardModal } from './components/Modals/BulletinBoardModal';

// Screens
import { LoginScreen } from './components/Screens/LoginScreen';
import { RegisterScreen } from './components/Screens/RegisterScreen';
import { DashboardScreen } from './components/Screens/DashboardScreen';
import { ProfileScreen } from './components/Screens/ProfileScreen';
import { KpiTrackingScreen } from './components/Screens/KpiTrackingScreen';
import { KraKpiFormScreen } from './components/Screens/KraKpiFormScreen';
import { AppraisalFormScreen } from './components/Screens/AppraisalFormScreen';
import { ArrowLeft } from 'lucide-react';
import { EvidenceScreen } from './components/Screens/EvidenceScreen';
import { RemarksSummaryScreen } from './components/Screens/RemarksSummaryScreen';
import { ScoringSummaryScreen } from './components/Screens/ScoringSummaryScreen';
import { WorkflowScreen } from './components/Screens/WorkflowScreen';
import { AnalyticsScreen } from './components/Screens/AnalyticsScreen';
import { ComparisonScreen } from './components/Screens/ComparisonScreen';
import { PdfReportScreen } from './components/Screens/PdfReportScreen';
import { ReviewerQueueScreen } from './components/Screens/ReviewerQueueScreen';
import { AdminManagementScreen } from './components/Screens/AdminManagementScreen';
import { DepartmentPerformanceScreen } from './components/Screens/DepartmentPerformanceScreen';

export default function App() {
  // User Management State (5 Faculty Cadres + HoD/Reporting + Reviewing Officer + Admin)
  const [systemUsers, setSystemUsers] = useState<UserProfile[]>(SYSTEM_USERS);

  // Navigation & Authentication State
  const [currentScreen, setCurrentScreen] = useState<string>('2');
  const [navigationHistory, setNavigationHistory] = useState<string[]>([]);
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(true);
  const [isMobileNavOpen, setIsMobileNavOpen] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState<string>('');

  // Active User & Active Dossier State
  // Default to Dr. Manasi Karajgar (Assistant Professor - AP)
  const [currentUser, setCurrentUser] = useState<UserProfile>(
    SYSTEM_USERS.find((u) => u.id === 'fac_ap') || SYSTEM_USERS[0]
  );
  const [activeFacultyId, setActiveFacultyId] = useState<string>('fac_ap');
  const [activeAppraisalSection, setActiveAppraisalSection] =
    useState<string>('sec-1');

  // Data States
  const [kpiList, setKpiList] = useState<KpiItem[]>(INITIAL_KPIS);
  const [teachingRecords, setTeachingRecords] = useState<
    Record<string, Record<string, AppraisalRecord[]>>
  >(INITIAL_TEACHING_RECORDS);
  const [evidenceList, setEvidenceList] =
    useState<EvidenceItem[]>(INITIAL_EVIDENCE);
  const [scoringData, setScoringData] = useState<
    Record<string, ScoringCriterion[]>
  >(SCORING_CRITERIA);
  const [workflowStages, setWorkflowStages] = useState<
    Record<string, WorkflowStage[]>
  >(WORKFLOW_STAGES);
  const [facultySummaries, setFacultySummaries] =
    useState<FacultyAppraisalSummary[]>(FACULTY_SUMMARIES);
  const [auditRemarks, setAuditRemarks] =
    useState<AuditRemark[]>(AUDIT_REMARKS);
  const [announcements, setAnnouncements] =
    useState<BulletinAnnouncement[]>(INITIAL_ANNOUNCEMENTS);
  const [deadlines, setDeadlines] =
    useState<InstitutionalDeadline[]>(INITIAL_DEADLINES);
  const [customCategories, setCustomCategories] = useState<string[]>([
    'Student Welfare',
    'Patent / IPR',
    'MoU / Linkage',
    'Awards & Honors',
    'Consultancy',
  ]);
  const [isBulletinOpen, setIsBulletinOpen] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  // Daily Biometric Attendance State
  const [attendance, setAttendance] = useState<AttendanceRecord>(() => {
    try {
      const saved = localStorage.getItem('dypec_faculty_attendance');
      if (saved) return JSON.parse(saved);
    } catch {}
    return {
      isCheckedInToday: false,
      checkInTime: null,
      checkInDate: null,
      totalWorkingDays: 116,
      presentDays: 112,
      checkInHistory: [
        { id: '1', date: '05 Nov 2026', time: '08:58 AM', status: 'On-Time', mode: 'Biometric RFID' },
        { id: '2', date: '04 Nov 2026', time: '09:02 AM', status: 'On-Time', mode: 'Biometric RFID' },
        { id: '3', date: '03 Nov 2026', time: '08:55 AM', status: 'On-Time', mode: 'Biometric RFID' },
        { id: '4', date: '02 Nov 2026', time: '09:12 AM', status: 'Late', mode: 'Campus Wi-Fi' },
        { id: '5', date: '31 Oct 2026', time: '08:50 AM', status: 'On-Time', mode: 'Biometric RFID' },
      ],
    };
  });

  const handleCheckInToday = () => {
    const now = new Date();
    const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true });
    const dateStr = now.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });

    setAttendance((prev) => {
      if (prev.isCheckedInToday) {
        showToast(`Already checked in today at ${prev.checkInTime}.`);
        return prev;
      }
      const updated: AttendanceRecord = {
        ...prev,
        isCheckedInToday: true,
        checkInTime: timeStr,
        checkInDate: dateStr,
        totalWorkingDays: prev.totalWorkingDays + 1,
        presentDays: prev.presentDays + 1,
        checkInHistory: [
          {
            id: Date.now().toString(),
            date: dateStr,
            time: timeStr,
            status: 'On-Time',
            mode: 'Biometric RFID',
          },
          ...prev.checkInHistory,
        ],
      };
      try {
        localStorage.setItem('dypec_faculty_attendance', JSON.stringify(updated));
      } catch {}
      showToast(`✓ Check-In Recorded (${timeStr})! Attendance updated.`);
      return updated;
    });
  };

  const handleToggleCheckIn = () => {
    if (attendance.isCheckedInToday) {
      setAttendance((prev) => {
        const updated: AttendanceRecord = {
          ...prev,
          isCheckedInToday: false,
          checkInTime: null,
          checkInDate: null,
          totalWorkingDays: Math.max(116, prev.totalWorkingDays - 1),
          presentDays: Math.max(112, prev.presentDays - 1),
        };
        try {
          localStorage.setItem('dypec_faculty_attendance', JSON.stringify(updated));
        } catch {}
        return updated;
      });
      showToast('Attendance punch reverted.');
    } else {
      handleCheckInToday();
    }
  };

  // Modals State
  const [isKpiModalOpen, setIsKpiModalOpen] = useState(false);
  const [editingKpi, setEditingKpi] = useState<KpiItem | null>(null);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [isRemarksModalOpen, setIsRemarksModalOpen] = useState(false);

  const showToast = (msg: string) => {
    setToastMessage(msg);
  };

  const navigateTo = (screenId: string) => {
    if (screenId !== currentScreen) {
      setNavigationHistory((prev) => [...prev, currentScreen]);
      setCurrentScreen(screenId);
    }
  };

  const handleGoBack = () => {
    if (navigationHistory.length > 0) {
      const prev = navigationHistory[navigationHistory.length - 1];
      setNavigationHistory((history) => history.slice(0, -1));
      setCurrentScreen(prev);
    } else {
      setCurrentScreen('2');
    }
  };

  // Role Switching Handler
  const handleSwitchUser = (userId: string) => {
    const user = systemUsers.find((u) => u.id === userId);
    if (!user) return;
    setCurrentUser(user);

    if (user.role === 'Faculty') {
      setActiveFacultyId(user.id);
      showToast(
        `Switched to [${user.cadre || 'Faculty'}] ${user.name}. Viewing personal appraisal dossier.`
      );
    } else {
      showToast(
        `Switched to [${user.role}] ${user.name}. ${
          user.role === 'Admin'
            ? 'Institutional administrative privileges enabled.'
            : 'Officer verification and appraisal endorsement privileges enabled.'
        }`
      );
    }
  };

  const handleRoleLogin = (role: UserRole) => {
    const matchedUser =
      systemUsers.find((u) => u.role === role) || systemUsers[0];
    setCurrentUser(matchedUser);
    if (matchedUser.role === 'Faculty') {
      setActiveFacultyId(matchedUser.id);
    }
    setIsLoggedIn(true);
    setCurrentScreen('2');
  };

  // New User Registration Handler
  const handleRegisterNewUser = (newUser: UserProfile) => {
    setSystemUsers((prev) => [...prev, newUser]);
    setCurrentUser(newUser);
    setActiveFacultyId(newUser.id);

    // Create summary entry
    const newSummary: FacultyAppraisalSummary = {
      facultyId: newUser.id,
      facultyName: newUser.name,
      department: newUser.department,
      designation: `${newUser.title} (${newUser.cadre || 'Cadre'})`,
      currentStage: 1,
      status: 'Draft',
      totalClaimed: 0,
      totalRoAssessed: 0,
      totalReviewingOfficer: 0,
      maxPossible: 500,
      grade: 'Pending Review',
      lastUpdated: 'Today',
    };
    setFacultySummaries((prev) => [...prev, newSummary]);

    // Navigate to dashboard
    setCurrentScreen('2');
    showToast(`Account successfully created for ${newUser.name}!`);
  };

  // User Profile Update Handler (including avatarUrl)
  const handleUpdateUserProfile = (updatedData: Partial<UserProfile>) => {
    setCurrentUser((prev) => ({
      ...prev,
      ...updatedData,
    }));
    setSystemUsers((prev) =>
      prev.map((u) => (u.id === currentUser.id ? { ...u, ...updatedData } : u))
    );
  };

  // Active Faculty Profile (currently viewed dossier)
  const activeFacultyUser =
    systemUsers.find((u) => u.id === activeFacultyId) ||
    systemUsers.find((u) => u.role === 'Faculty') ||
    systemUsers[0];

  // Scoped Data for Active Faculty
  const currentFacultyKpis = kpiList.filter(
    (k) => k.facultyId === activeFacultyId
  );
  const currentFacultyRecords =
    teachingRecords[activeFacultyId] || teachingRecords['fac_ap'] || {};
  const currentFacultyEvidence = evidenceList.filter(
    (e) => e.facultyId === activeFacultyId
  );
  const currentFacultyScoring =
    scoringData[activeFacultyId] || scoringData['fac_ap'] || [];
  const currentFacultyWorkflow =
    workflowStages[activeFacultyId] || workflowStages['fac_ap'] || [];
  const currentFacultyRemarks = auditRemarks.filter(
    (r) => r.facultyId === activeFacultyId
  );

  // Announcement Handlers (Requirement 1)
  const handleAddAnnouncement = (
    announcement: Omit<BulletinAnnouncement, 'id' | 'date'>
  ) => {
    const newAnn: BulletinAnnouncement = {
      ...announcement,
      id: `ann-${Date.now()}`,
      date: new Date().toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
    };
    setAnnouncements((prev) => [newAnn, ...prev]);
  };

  const handleDeleteAnnouncement = (id: string) => {
    setAnnouncements((prev) => prev.filter((a) => a.id !== id));
    showToast('Announcement removed from bulletin board.');
  };

  const handleTogglePinAnnouncement = (id: string) => {
    setAnnouncements((prev) =>
      prev.map((a) => (a.id === id ? { ...a, isPinned: !a.isPinned } : a))
    );
  };

  // Institutional Deadline & Reminder Handlers (Requirement 4 & 9)
  const handleAddDeadline = (deadline: Omit<InstitutionalDeadline, 'id'>) => {
    const newDeadline: InstitutionalDeadline = {
      ...deadline,
      id: `dl-${Date.now()}`,
    };
    setDeadlines((prev) => [newDeadline, ...prev]);
    showToast(`Institutional deadline "${deadline.title}" published successfully!`);
  };

  const handleSendFacultyReminder = (facultyId: string, reminderText: string) => {
    const target = systemUsers.find((u) => u.id === facultyId);
    const targetName = target ? target.name : 'Faculty Member';
    showToast(`Appraisal reminder sent to ${targetName}: "${reminderText.substring(0, 40)}..."`);
  };

  // KPI Actions
  const handleOpenAddKpi = () => {
    if (
      currentUser.role === 'Reviewing Officer' ||
      currentUser.role === 'Reporting Officer'
    ) {
      showToast('Reviewers have read-only access to faculty target metrics.');
      return;
    }
    setEditingKpi(null);
    setIsKpiModalOpen(true);
  };

  const handleOpenEditKpi = (kpi: KpiItem) => {
    if (
      currentUser.role === 'Reviewing Officer' ||
      currentUser.role === 'Reporting Officer'
    ) {
      showToast('Reviewers have read-only access to faculty target metrics.');
      return;
    }
    setEditingKpi(kpi);
    setIsKpiModalOpen(true);
  };

  const handleDeleteKpi = (id: number) => {
    if (
      currentUser.role === 'Reviewing Officer' ||
      currentUser.role === 'Reporting Officer'
    ) {
      showToast('Permission Denied: Officers cannot delete faculty target metrics.');
      return;
    }
    setKpiList((prev) => prev.filter((item) => item.id !== id));
    showToast('Target KPI deleted successfully!');
  };

  const handleSaveKpi = (kpiData: Partial<KpiItem>) => {
    if (editingKpi) {
      setKpiList((prev) =>
        prev.map((k) =>
          k.id === editingKpi.id ? ({ ...k, ...kpiData } as KpiItem) : k
        )
      );
      showToast('Target KPI updated successfully!');
    } else {
      const newKpi: KpiItem = {
        id: Date.now(),
        facultyId: activeFacultyId,
        kra: kpiData.kra || 'Academic Delivery',
        indicator: kpiData.indicator || 'New Target',
        target: kpiData.target || 10,
        achieved: kpiData.achieved || 0,
        status: kpiData.status || 'In Progress',
        remarks: kpiData.remarks || '',
        evidenceRef: kpiData.evidenceRef || '',
        isEvidenceVerified: false,
      };
      setKpiList((prev) => [...prev, newKpi]);
      showToast('New target KPI established successfully!');
    }
    setIsKpiModalOpen(false);
  };

  // Evidence Actions
  const handleAddNewCategory = (cat: string) => {
    const trimmed = cat.trim();
    if (!trimmed) return;
    setCustomCategories((prev) => (prev.includes(trimmed) ? prev : [...prev, trimmed]));
    showToast(`New category "${trimmed}" saved.`);
  };

  const handleUpdateEvidenceDescription = (id: number, description: string) => {
    setEvidenceList((prev) =>
      prev.map((e) => (e.id === id ? { ...e, description } : e))
    );
  };

  const handleAddEvidence = (
    item: Omit<EvidenceItem, 'id' | 'facultyId' | 'status' | 'date' | 'size'> & {
      size?: string;
      description?: string;
    }
  ) => {
    const newEvidence: EvidenceItem = {
      id: Date.now(),
      facultyId: activeFacultyId,
      name: item.name,
      type: item.type,
      refNo: item.refNo || `EVD-00${evidenceList.length + 1}`,
      size: item.size || '1.8 MB',
      status: 'Pending',
      date: new Date().toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
      url: item.url,
      description: item.description,
    };
    setEvidenceList((prev) => [newEvidence, ...prev]);
    if (item.type && !customCategories.includes(item.type)) {
      setCustomCategories((prev) => [...prev, item.type]);
    }
    setIsUploadModalOpen(false);
    showToast(`Evidence "${item.name}" registered and awaiting officer audit.`);
  };

  const handleDeleteEvidence = (id: number) => {
    setEvidenceList((prev) => prev.filter((e) => e.id !== id));
    showToast('Evidence document removed from dossier.');
  };

  const handleUpdateEvidenceStatus = (
    id: number,
    status: 'Verified' | 'Pending' | 'Rejected',
    remarks?: string
  ) => {
    setEvidenceList((prev) =>
      prev.map((e) => {
        if (e.id === id) {
          return {
            ...e,
            status,
            verifiedBy: `${currentUser.name} (${currentUser.title})`,
            verificationDate: new Date().toLocaleDateString('en-GB', {
              day: '2-digit',
              month: 'short',
              year: 'numeric',
            }),
            verificationRemarks:
              remarks ||
              (status === 'Verified'
                ? 'Authenticated during statutory officer corroboration audit'
                : 'Insufficient documentation'),
          };
        }
        return e;
      })
    );

    // If verified, also update any matching KPI isEvidenceVerified flag
    if (status === 'Verified') {
      const targetEvidence = evidenceList.find((e) => e.id === id);
      if (targetEvidence) {
        setKpiList((prev) =>
          prev.map((k) =>
            k.evidenceRef === targetEvidence.refNo
              ? { ...k, isEvidenceVerified: true }
              : k
          )
        );
      }
    }

    showToast(`Evidence item marked as ${status} by ${currentUser.name}!`);
  };

  const handleUpdateEvidenceUrl = (id: number, url: string) => {
    setEvidenceList((prev) =>
      prev.map((e) => (e.id === id ? { ...e, url } : e))
    );
    showToast('External verification URL saved successfully!');
  };

  // Appraisal Form Actions
  const handleAddAppraisalRecord = (
    sectionCode: string,
    record: Omit<AppraisalRecord, 'id' | 'facultyId' | 'sectionCode'>
  ) => {
    const newRecord: AppraisalRecord = {
      ...record,
      id: Date.now(),
      facultyId: activeFacultyId,
      sectionCode,
    };

    setTeachingRecords((prev) => {
      const facultyMap = prev[activeFacultyId] || {};
      const sectionRecords = facultyMap[sectionCode] || [];
      return {
        ...prev,
        [activeFacultyId]: {
          ...facultyMap,
          [sectionCode]: [...sectionRecords, newRecord],
        },
      };
    });
    showToast('Appraisal activity record added successfully!');
  };

  const handleDeleteAppraisalRecord = (sectionCode: string, id: number) => {
    setTeachingRecords((prev) => {
      const facultyMap = prev[activeFacultyId] || {};
      const sectionRecords = facultyMap[sectionCode] || [];
      return {
        ...prev,
        [activeFacultyId]: {
          ...facultyMap,
          [sectionCode]: sectionRecords.filter((r) => r.id !== id),
        },
      };
    });
    showToast('Activity entry removed from appraisal form.');
  };

  const handleUpdateApprovedMarks = (
    sectionCode: string,
    id: number,
    marks: number
  ) => {
    setTeachingRecords((prev) => {
      const facultyMap = prev[activeFacultyId] || {};
      const sectionRecords = facultyMap[sectionCode] || [];
      return {
        ...prev,
        [activeFacultyId]: {
          ...facultyMap,
          [sectionCode]: sectionRecords.map((r) =>
            r.id === id ? { ...r, approved: marks } : r
          ),
        },
      };
    });
    showToast('Officer approved marks updated.');
  };

  // Workflow Advancement Action
  const handleAdvanceWorkflowStage = (stepNumber: number) => {
    setWorkflowStages((prev) => {
      const currentList = prev[activeFacultyId] || WORKFLOW_STAGES['fac_ap'] || [];
      const updated = currentList.map((s) => {
        if (s.step === stepNumber) {
          return {
            ...s,
            status: 'Completed' as const,
            color: 'emerald' as const,
            timestamp: new Date().toLocaleDateString('en-GB', {
              day: '2-digit',
              month: 'short',
              year: 'numeric',
            }),
            officer: `${currentUser.name} (${currentUser.title})`,
          };
        }
        if (s.step === stepNumber + 1 && s.status === 'Pending') {
          return {
            ...s,
            status: 'In Progress' as const,
            color: 'amber' as const,
          };
        }
        return s;
      });
      return {
        ...prev,
        [activeFacultyId]: updated,
      };
    });

    // Add Audit Remark
    const newRemark: AuditRemark = {
      id: Date.now(),
      facultyId: activeFacultyId,
      author: currentUser.name,
      role: `${currentUser.role} (${currentUser.title})`,
      date: 'Today',
      comment: `Officially endorsed and approved Stage ${stepNumber} during statutory CAS assessment cycle.`,
      stage: stepNumber,
      rating: 'Approved',
    };
    setAuditRemarks((prev) => [...prev, newRemark]);
  };

  return (
    <div className="h-screen w-screen overflow-hidden bg-slate-100 font-sans text-slate-800 flex flex-col">
      {/* TOAST NOTIFICATIONS */}
      <Toast message={toastMessage} onClose={() => setToastMessage(null)} />

      {/* SCREEN ROUTING */}
      {currentScreen === '1' ? (
        <LoginScreen
          onLoginSuccess={(role, user) => {
            if (user) {
              setCurrentUser(user);
              if (user.role === 'Faculty') {
                setActiveFacultyId(user.id);
              }
              setIsLoggedIn(true);
              setCurrentScreen('2');
            } else {
              handleRoleLogin(role);
            }
          }}
          currentUserRole={currentUser.role}
          systemUsers={systemUsers}
          onShowToast={showToast}
          onNavigateToRegister={() => setCurrentScreen('register')}
        />
      ) : currentScreen === 'register' ? (
        <RegisterScreen
          onRegisterSuccess={handleRegisterNewUser}
          onBackToLogin={() => setCurrentScreen('1')}
          onShowToast={showToast}
        />
      ) : (
        /* MAIN APPLICATION SHELL: Fixed Sidebar & TopBar, Scrollable Content (Requirement 3 & 4) */
        <div className="flex-1 flex h-full overflow-hidden">
          {/* SIDEBAR NAVIGATION - Fixed */}
          <Sidebar
            currentScreen={currentScreen}
            onSelectScreen={(screenId) => {
              if (currentUser.role === 'Faculty' && (screenId === '10' || screenId === 'dept-performance')) {
                showToast(
                  'Access Restricted: Faculty cannot view peer KPI comparisons or department forecast.'
                );
                return;
              }
              navigateTo(screenId);
            }}
            currentUser={currentUser}
            currentUserRole={currentUser.role}
            onLogout={() => {
              setIsLoggedIn(false);
              setCurrentScreen('1');
              setNavigationHistory([]);
              showToast('Logged out of system.');
            }}
            onShowToast={showToast}
            isMobileOpen={isMobileNavOpen}
            onCloseMobile={() => setIsMobileNavOpen(false)}
            isCollapsed={isSidebarCollapsed}
            onToggleCollapse={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
          />

          {/* MAIN VIEWPORT WRAPPER */}
          <div className="flex-1 flex flex-col h-full min-w-0 overflow-hidden">
            {/* TOP BAR - FIXED AT TOP */}
            <TopBar
              onToggleNavigation={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
              currentUser={currentUser}
              currentUserRole={currentUser.role}
              systemUsers={systemUsers}
              onSwitchUser={handleSwitchUser}
              onShowToast={showToast}
              searchTerm={searchTerm}
              onSearchChange={setSearchTerm}
              onOpenBulletinBoard={() => setIsBulletinOpen(true)}
              onOpenProfile={() => navigateTo('4')}
              onNavigate={navigateTo}
            />

            {/* SCROLLABLE PAGE CONTENT CONTAINER - ONLY CONTENT SCROLLS */}
            <main className="flex-1 overflow-y-auto bg-slate-100 p-4 sm:p-6 lg:p-8">
              <div className="space-y-6 max-w-7xl mx-auto w-full">
                {/* REQUIREMENT 4: TOP-LEFT BACK BUTTON */}
                {currentScreen !== '2' && (
                  <div className="flex items-center justify-between no-print mb-1">
                    <button
                      type="button"
                      onClick={handleGoBack}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white hover:bg-slate-50 text-slate-700 hover:text-blue-900 border border-slate-300 rounded-lg shadow-2xs text-xs font-bold transition cursor-pointer"
                      title="Move to previous screen"
                    >
                      <ArrowLeft className="w-3.5 h-3.5 text-blue-700" />
                      <span>Back</span>
                    </button>
                  </div>
                )}

                {currentScreen === '2' && (
                  <DashboardScreen
                    onNavigate={navigateTo}
                    kpis={currentFacultyKpis}
                    evidenceList={currentFacultyEvidence}
                    currentUser={currentUser}
                    currentUserRole={currentUser.role}
                    announcements={announcements}
                    onAddAnnouncement={handleAddAnnouncement}
                    onDeleteAnnouncement={handleDeleteAnnouncement}
                    onTogglePinAnnouncement={handleTogglePinAnnouncement}
                    onShowToast={showToast}
                    facultySummaries={facultySummaries}
                    onOpenBulletinBoard={() => setIsBulletinOpen(true)}
                    deadlines={deadlines}
                    onUpdateEvidenceStatus={handleUpdateEvidenceStatus}
                    onSelectFaculty={(facId) => {
                      setActiveFacultyId(facId);
                      showToast(`Switched active faculty appraisal record.`);
                    }}
                    attendance={attendance}
                    onCheckIn={handleCheckInToday}
                    onToggleCheckIn={handleToggleCheckIn}
                  />
                )}

                {currentScreen === 'dept-performance' && (
                  <DepartmentPerformanceScreen
                    currentUser={currentUser}
                    currentUserRole={currentUser.role}
                    facultySummaries={facultySummaries}
                    deadlines={deadlines}
                    onAddDeadline={handleAddDeadline}
                    onSendFacultyReminder={(facultyId, facultyName, message) => {
                      handleSendFacultyReminder(facultyId, message);
                    }}
                    onSelectFaculty={(facId) => {
                      setActiveFacultyId(facId);
                      showToast(`Selected faculty for appraisal review.`);
                    }}
                    onNavigate={navigateTo}
                    onShowToast={showToast}
                  />
                )}

                {currentScreen === '4' && (
                  <ProfileScreen
                    currentFaculty={currentUser}
                    currentUserRole={currentUser.role}
                    onNavigate={navigateTo}
                    onShowToast={showToast}
                    onUpdateProfile={handleUpdateUserProfile}
                  />
                )}

                {currentScreen === '3' && (
                  <KraKpiFormScreen
                    currentFaculty={activeFacultyUser}
                    currentUserRole={currentUser.role}
                    currentUser={currentUser}
                    onShowToast={showToast}
                  />
                )}

                {currentScreen === 'kra-kpi-form' && (
                  <KraKpiFormScreen
                    currentFaculty={activeFacultyUser}
                    currentUserRole={currentUser.role}
                    currentUser={currentUser}
                    onShowToast={showToast}
                  />
                )}

                {currentScreen === '5' && (
                  <AppraisalFormScreen
                    recordsBySection={currentFacultyRecords}
                    onAddRecord={handleAddAppraisalRecord}
                    onDeleteRecord={handleDeleteAppraisalRecord}
                    onUpdateApprovedMarks={handleUpdateApprovedMarks}
                    onNavigate={navigateTo}
                    onShowToast={showToast}
                    currentUserRole={currentUser.role}
                    currentFaculty={activeFacultyUser}
                    activeSection={activeAppraisalSection}
                    onSelectSection={setActiveAppraisalSection}
                  />
                )}

                {currentScreen === '6' && (
                  <EvidenceScreen
                    evidenceList={currentFacultyEvidence}
                    onOpenUploadModal={() => setIsUploadModalOpen(true)}
                    onDeleteEvidence={handleDeleteEvidence}
                    onUpdateEvidenceStatus={handleUpdateEvidenceStatus}
                    onUpdateEvidenceUrl={handleUpdateEvidenceUrl}
                    onUpdateEvidenceDescription={handleUpdateEvidenceDescription}
                    availableCategories={customCategories}
                    onAddNewCategory={handleAddNewCategory}
                    onShowToast={showToast}
                    currentUserRole={currentUser.role}
                    currentFaculty={activeFacultyUser}
                    searchTerm={searchTerm}
                  />
                )}

                {currentScreen === 'remarks-summary' && (
                  <RemarksSummaryScreen
                    currentFaculty={activeFacultyUser}
                    currentUserRole={currentUser.role}
                    remarksList={auditRemarks}
                    onNavigate={navigateTo}
                    onShowToast={showToast}
                  />
                )}

                {currentScreen === '7' && (
                  <ScoringSummaryScreen
                    scoringCriteria={currentFacultyScoring}
                    onNavigate={navigateTo}
                  />
                )}

                {currentScreen === '8' && (
                  <WorkflowScreen
                    stages={currentFacultyWorkflow}
                    currentFacultyName={activeFacultyUser.name}
                    currentUserRole={currentUser.role}
                    onOpenRemarksModal={() => setIsRemarksModalOpen(true)}
                    onAdvanceStage={handleAdvanceWorkflowStage}
                    onShowToast={showToast}
                  />
                )}

                {currentScreen === '9' && (
                  <AnalyticsScreen
                    currentUserRole={currentUser.role}
                    currentFaculty={activeFacultyUser}
                    onShowToast={showToast}
                    facultySummaries={facultySummaries}
                    onSelectFaculty={(facId) => {
                      setActiveFacultyId(facId);
                      showToast('Switched selected faculty dossier in analytics');
                    }}
                    onNavigate={navigateTo}
                    attendance={attendance}
                  />
                )}

                {currentScreen === '10' && (
                  <ComparisonScreen
                    data={FACULTY_COMPARISON_DATA}
                    currentUserRole={currentUser.role}
                    currentFacultyName={currentUser.name}
                    onShowToast={showToast}
                  />
                )}

                {currentScreen === '11' && (
                  <PdfReportScreen
                    activeFaculty={activeFacultyUser}
                    scoringCriteria={currentFacultyScoring}
                    allFaculties={systemUsers.filter((u) => u.role === 'Faculty')}
                    currentUserRole={currentUser.role}
                    kpis={currentFacultyKpis}
                    evidenceList={currentFacultyEvidence}
                    teachingRecords={currentFacultyRecords}
                    onSelectFaculty={(facId) => {
                      setActiveFacultyId(facId);
                      showToast('Switched individual report view');
                    }}
                  />
                )}

                {currentScreen === 'queue' && (
                  <ReviewerQueueScreen
                    appraisals={facultySummaries}
                    selectedFacultyId={activeFacultyId}
                    onSelectFaculty={(facId) => setActiveFacultyId(facId)}
                    currentUserRole={currentUser.role}
                    onNavigate={navigateTo}
                    onShowToast={showToast}
                  />
                )}

                {currentScreen === 'admin' && (
                  <AdminManagementScreen onShowToast={showToast} />
                )}
              </div>
            </main>
          </div>
        </div>
      )}

      {/* 4. MODALS */}
      <BulletinBoardModal
        isOpen={isBulletinOpen}
        onClose={() => setIsBulletinOpen(false)}
        announcements={announcements}
        currentUser={currentUser}
        currentUserRole={currentUser.role}
        onAddAnnouncement={handleAddAnnouncement}
        onDeleteAnnouncement={handleDeleteAnnouncement}
        onTogglePinAnnouncement={handleTogglePinAnnouncement}
        onShowToast={showToast}
      />

      <KpiModal
        isOpen={isKpiModalOpen}
        onClose={() => setIsKpiModalOpen(false)}
        onSave={handleSaveKpi}
        initialData={editingKpi}
      />

      <UploadEvidenceModal
        isOpen={isUploadModalOpen}
        onClose={() => setIsUploadModalOpen(false)}
        onUpload={handleAddEvidence}
        availableCategories={customCategories}
        onAddNewCategory={handleAddNewCategory}
      />

      <RemarksModal
        isOpen={isRemarksModalOpen}
        onClose={() => setIsRemarksModalOpen(false)}
        remarks={currentFacultyRemarks}
      />
    </div>
  );
}
