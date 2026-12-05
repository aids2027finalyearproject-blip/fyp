export type UserRole =
  | 'Faculty'
  | 'Reporting Officer'
  | 'Reviewing Officer'
  | 'Admin';

export type FacultyCadre = 'P' | 'AssoP' | 'AP' | 'Sr Lec' | 'Lec';

export interface BulletinAnnouncement {
  id: string;
  title: string;
  content: string;
  category:
    | 'Urgent'
    | 'Academic'
    | 'Appraisal Guidelines'
    | 'Research & Grants'
    | 'Meeting'
    | 'General';
  priority: 'Urgent' | 'High' | 'Normal';
  targetAudience:
    | 'All Faculty'
    | 'Assistant Professors'
    | 'Associate & Professors'
    | 'HoDs & Officers';
  postedBy: string;
  authorRole: string;
  date: string;
  isPinned?: boolean;
  attachmentName?: string;
}

export interface AppSettings {
  academicYear: string;
  currentSemester: string;
  instituteName: string;
  department: string;
  appraisalDeadline: string;
  evidenceLockDate: string;
  maxScore: number;
  mandatoryEvidenceRule: boolean;
  emailNotifications: boolean;
  hodDailyDigest: boolean;
  lowScoreAlertThreshold: number;
  tableDensity: 'compact' | 'comfortable';
  powerBiTheme: 'classic' | 'modern' | 'high-contrast';
  sessionTimeoutMinutes: number;
  twoFactorAuth: boolean;
}

export interface UserExperience {
  inDypec: number;
  outside: number;
  industry: number;
  total: number;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  personalEmail?: string;
  officialEmail?: string;
  password?: string;
  role: UserRole;
  title: string;
  cadre?: FacultyCadre;
  gender?: 'Male' | 'Female' | 'Other';
  department: string;
  avatarInitials: string;
  avatarUrl?: string;
  dob?: string; // dd/mm/yyyy
  doj?: string; // dd/mm/yyyy
  experience?: UserExperience;
  qualifications?: string;
  specializations?: string;
  certifications?: string;
  reviewStage?: number; // e.g., Stage 2 for HoD / Reporting Officer, Stage 4 for Dean / Reviewing Officer
  assignedDepartment?: string;
}

export type KpiStatus =
  | 'Completed'
  | 'On Track'
  | 'In Progress'
  | 'Incomplete'
  | 'Not Started';

export interface KpiItem {
  id: number;
  facultyId: string;
  kra: string;
  indicator: string;
  target: number;
  achieved: number;
  status: KpiStatus;
  remarks?: string;
  evidenceRef?: string;
  isEvidenceVerified?: boolean;
}

export interface AppraisalRecord {
  id: number;
  facultyId: string;
  sectionCode: string;
  activity: string;
  details: string;
  maxMarks: number;
  claimed: number;
  approved?: number;
}

export type EvidenceStatus = 'Verified' | 'Pending' | 'Rejected';

export interface EvidenceItem {
  id: number;
  facultyId: string;
  name: string;
  type: string;
  refNo: string;
  size: string;
  status: EvidenceStatus;
  date: string;
  url?: string;
  description?: string;
  verifiedBy?: string;
  verificationDate?: string;
  verificationRemarks?: string;
}

export interface ScoringCriterion {
  code: string;
  name: string;
  max: number;
  claimed: number;
  ro: number;
  rev: number;
}

export interface FacultyAppraisalSummary {
  facultyId: string;
  facultyName: string;
  department: string;
  designation: string;
  currentStage: number;
  status: 'Draft' | 'Submitted' | 'Under Review' | 'Endorsed' | 'Approved';
  totalClaimed: number;
  totalRoAssessed: number;
  totalReviewingOfficer: number;
  maxPossible: number;
  grade: string;
  lastUpdated: string;
}

export interface WorkflowStage {
  step: number;
  title: string;
  sub: string;
  status: 'Completed' | 'Pending' | 'In Progress';
  color: 'emerald' | 'amber' | 'slate';
  officer?: string;
  timestamp?: string;
  canActionBy?: UserRole[];
}

export interface FacultyComparisonItem {
  facultyId: string;
  name: string;
  department: string;
  kra: string;
  target: number;
  actual: number;
  status: KpiStatus;
}

export interface AuditRemark {
  id: number;
  facultyId: string;
  author: string;
  role: string;
  date: string;
  comment: string;
  stage: number;
  sectionOrTable?: string;
  rating?: string;
}

export interface LectureScheduleSlot {
  id: string;
  day: 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday';
  timeSlot: string; // e.g. "09:00 - 10:00 AM"
  courseName: string;
  courseCode: string;
  classDiv: string; // e.g. "TE AI&DS - Div A"
  semester: string; // e.g. "Sem VI"
  type: 'Theory' | 'Practical' | 'Tutorial';
  venue: string; // e.g. "Room 304" or "Lab 402"
  scheduledHoursPerWeek: number;
  conductedHours: number;
  syllabusCompletion: number; // percentage e.g. 78
}

export interface InstitutionalDeadline {
  id: string;
  title: string;
  category: 'Self-Appraisal' | 'Evidence Lock' | 'HoD Verification' | 'Reviewing Officer Sign-off' | 'Appeals & CAS';
  dueDate: string;
  targetAudience: 'All Faculty' | 'Assistant Professors' | 'HoDs & Officers' | 'Entire Institution';
  status: 'Active' | 'Upcoming' | 'Closed';
  createdBy: string;
  createdRole: string;
  description: string;
  daysRemaining?: number;
}

export interface CheckInLogEntry {
  id: string;
  date: string;
  time: string;
  status: 'On-Time' | 'Late';
  mode: 'Biometric RFID' | 'Campus Wi-Fi' | 'Portal Web';
}

export interface AttendanceRecord {
  isCheckedInToday: boolean;
  checkInTime: string | null;
  checkInDate: string | null;
  totalWorkingDays: number;
  presentDays: number;
  checkInHistory: CheckInLogEntry[];
}



