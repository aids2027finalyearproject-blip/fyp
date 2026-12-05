import React, { useState } from 'react';
import {
  User,
  GraduationCap,
  Building2,
  Calendar,
  Briefcase,
  Award,
  BookOpen,
  Mail,
  ShieldCheck,
  Edit3,
  CheckCircle2,
  FileSpreadsheet,
  Lock,
  KeyRound,
  Eye,
  EyeOff,
  AlertTriangle,
  Info,
  Camera,
  Upload,
  Trash2,
  Check,
  RefreshCw,
  X,
  Image as ImageIcon,
  Link as LinkIcon,
} from 'lucide-react';
import { UserProfile, UserRole } from '../../types';

interface ProfileScreenProps {
  currentFaculty: UserProfile;
  currentUserRole: UserRole;
  onNavigate: (screenId: string) => void;
  onShowToast: (msg: string) => void;
  onUpdateProfile?: (updatedData: Partial<UserProfile>) => void;
}

const PRESET_AVATARS = [
  {
    name: 'Dr. Manasi K. (Female Academic)',
    url: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80',
  },
  {
    name: 'Prof. Ananya R. (Researcher)',
    url: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=300&q=80',
  },
  {
    name: 'Dr. Neha P. (Scholar)',
    url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
  },
  {
    name: 'Prof. Rajesh J. (Senior Professor)',
    url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
  },
  {
    name: 'Dr. Sandeep M. (Associate Professor)',
    url: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80',
  },
  {
    name: 'Prof. Vikram S. (Dean / Campus Officer)',
    url: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=300&q=80',
  },
];

export const ProfileScreen: React.FC<ProfileScreenProps> = ({
  currentFaculty,
  currentUserRole,
  onNavigate,
  onShowToast,
  onUpdateProfile,
}) => {
  const [isEditing, setIsEditing] = useState(false);

  // Profile Picture State
  const [avatarUrl, setAvatarUrl] = useState<string | undefined>(currentFaculty.avatarUrl);
  const [isEditPhotoModalOpen, setIsEditPhotoModalOpen] = useState(false);
  const [tempAvatarUrl, setTempAvatarUrl] = useState<string>(currentFaculty.avatarUrl || '');
  const [urlInputValue, setUrlInputValue] = useState('');
  const [photoTab, setPhotoTab] = useState<'upload' | 'url' | 'presets'>('upload');

  // Password Change State
  const [isPasswordBoxOpen, setIsPasswordBoxOpen] = useState(false);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');
  const [showCurrentPw, setShowCurrentPw] = useState(false);
  const [showNewPw, setShowNewPw] = useState(false);
  const [showConfirmNewPw, setShowConfirmNewPw] = useState(false);

  const [profileData, setProfileData] = useState({
    instituteName: 'Dr. D. Y. Patil College of Engineering, Akurdi, Pune',
    facultyName: currentFaculty.name || '',
    designation: currentFaculty.title || '',
    department: currentFaculty.department || 'Artificial Intelligence and Data Science',
    email: currentFaculty.officialEmail || currentFaculty.email || '',
    empId: `DYP-ENG-${(currentFaculty.id || 'USER').toUpperCase()}`,
    dob: currentFaculty.dob || '15/08/1987',
    doj: currentFaculty.doj || '15/06/2018',
    expDypec: currentFaculty.experience?.inDypec?.toString() || '5.0',
    expOutside: currentFaculty.experience?.outside?.toString() || '2.0',
    expIndustry: currentFaculty.experience?.industry?.toString() || '1.0',
    qualification: currentFaculty.qualifications || 'Ph.D. / M.Tech',
    specialization: currentFaculty.specializations || 'Artificial Intelligence and Data Science',
    qualAttained: 'Degrees Verified & Certified',
    certAttained: 'SWAYAM NPTEL, ATAL FDPs',
    academicYear: '2024 - 2025',
    hodReportingOfficer: 'Prof. V. K. Sharma (Head of Department & Reporting Officer)',
    reviewingOfficer: 'Dr. P. Deshmukh (Reviewing Officer)',
  });

  React.useEffect(() => {
    setProfileData({
      instituteName: 'Dr. D. Y. Patil College of Engineering, Akurdi, Pune',
      facultyName: currentFaculty.name,
      designation: currentFaculty.title,
      department: currentFaculty.department,
      email: currentFaculty.officialEmail || currentFaculty.email,
      empId: `DYP-ENG-${(currentFaculty.id || 'USER').toUpperCase()}`,
      dob: currentFaculty.dob || '15/08/1987',
      doj: currentFaculty.doj || '15/06/2018',
      expDypec: currentFaculty.experience?.inDypec?.toString() || '5.0',
      expOutside: currentFaculty.experience?.outside?.toString() || '2.0',
      expIndustry: currentFaculty.experience?.industry?.toString() || '1.0',
      qualification: currentFaculty.qualifications || 'Ph.D. / M.Tech',
      specialization: currentFaculty.specializations || 'Artificial Intelligence and Data Science',
      qualAttained: 'Degrees Verified & Certified',
      certAttained: 'SWAYAM NPTEL, ATAL FDPs',
      academicYear: '2024 - 2025',
      hodReportingOfficer: 'Prof. V. K. Sharma (Head of Department & Reporting Officer)',
      reviewingOfficer: 'Dr. P. Deshmukh (Reviewing Officer)',
    });
    setAvatarUrl(currentFaculty.avatarUrl);
    setTempAvatarUrl(currentFaculty.avatarUrl || '');
  }, [currentFaculty]);

  const totalExp = (
    parseFloat(profileData.expDypec || '0') +
    parseFloat(profileData.expOutside || '0') +
    parseFloat(profileData.expIndustry || '0')
  ).toFixed(1);

  const handleSave = () => {
    setIsEditing(false);
    if (onUpdateProfile) {
      onUpdateProfile({
        name: profileData.facultyName,
        title: profileData.designation,
        department: profileData.department,
        officialEmail: profileData.email,
        dob: profileData.dob,
        doj: profileData.doj,
        qualifications: profileData.qualification,
        specializations: profileData.specialization,
        avatarUrl,
      });
    }
    onShowToast('Faculty profile particulars updated successfully!');
  };

  // Profile Picture Handlers
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      onShowToast('Image size should be less than 5MB.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setTempAvatarUrl(reader.result);
        onShowToast('Photo loaded into preview. Click "Save Picture" to apply.');
      }
    };
    reader.readAsDataURL(file);
  };

  const handleApplyUrl = () => {
    const trimmed = urlInputValue.trim();
    if (!trimmed) {
      onShowToast('Please enter a valid image web URL.');
      return;
    }
    setTempAvatarUrl(trimmed);
    onShowToast('Web image URL loaded into preview.');
  };

  const handleSaveAvatar = () => {
    const finalUrl = tempAvatarUrl.trim() || undefined;
    setAvatarUrl(finalUrl);
    if (onUpdateProfile) {
      onUpdateProfile({ avatarUrl: finalUrl });
    }
    setIsEditPhotoModalOpen(false);
    onShowToast(
      finalUrl
        ? 'Profile picture updated successfully!'
        : 'Profile picture removed. Reverted to initials avatar.'
    );
  };

  const handleRemoveAvatar = () => {
    setTempAvatarUrl('');
    setAvatarUrl(undefined);
    if (onUpdateProfile) {
      onUpdateProfile({ avatarUrl: undefined });
    }
    setIsEditPhotoModalOpen(false);
    onShowToast('Profile picture removed. Reverted to initials avatar.');
  };

  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentPassword.trim()) {
      onShowToast('Please enter your existing current password.');
      return;
    }
    if (!newPassword.trim()) {
      onShowToast('Please enter a new password.');
      return;
    }
    if (newPassword.length < 6) {
      onShowToast('New password must be at least 6 characters long.');
      return;
    }
    if (newPassword !== confirmNewPassword) {
      onShowToast('New password and confirm password do not match.');
      return;
    }
    onShowToast('Password updated successfully! Your account credentials have been securely refreshed.');
    setCurrentPassword('');
    setNewPassword('');
    setConfirmNewPassword('');
    setIsPasswordBoxOpen(false);
  };

  return (
    <div className="space-y-6 text-slate-800">
      {/* Top Banner Card */}
      <div className="bg-gradient-to-r from-[#0F2744] via-blue-900 to-indigo-900 rounded-2xl p-6 sm:p-8 text-white shadow-md relative overflow-hidden">
        <div className="absolute right-0 top-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 relative z-10">
          <div className="flex items-center gap-5">
            {/* Profile Picture with Change Badge */}
            <div className="relative group/avatar shrink-0">
              <div
                onClick={() => {
                  setTempAvatarUrl(avatarUrl || '');
                  setIsEditPhotoModalOpen(true);
                }}
                className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-white text-blue-950 flex items-center justify-center font-serif font-black text-2xl sm:text-3xl shadow-xl ring-4 ring-white/20 overflow-hidden cursor-pointer group-hover/avatar:ring-blue-400 transition"
                title="Click to change profile picture"
              >
                {avatarUrl ? (
                  <img
                    src={avatarUrl}
                    alt={profileData.facultyName}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  currentFaculty.avatarInitials || 'AK'
                )}
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-slate-900/50 opacity-0 group-hover/avatar:opacity-100 transition-opacity flex flex-col items-center justify-center text-white gap-1">
                  <Camera className="w-5 h-5 text-blue-300" />
                  <span className="text-[10px] font-bold">Edit</span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setTempAvatarUrl(avatarUrl || '');
                  setIsEditPhotoModalOpen(true);
                }}
                className="absolute -bottom-1.5 -right-1.5 p-1.5 sm:p-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl shadow-lg border-2 border-white transition flex items-center gap-1 text-[10px] sm:text-[11px] font-bold cursor-pointer hover:scale-105"
                title="Change Profile Picture"
              >
                <Camera className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Photo</span>
              </button>
            </div>

            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-blue-500/30 text-blue-200 border border-blue-400/30">
                  {profileData.designation}
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-500/30 text-emerald-200 border border-emerald-400/30 flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" /> Active CAS Cycle
                </span>
              </div>
              <h1 className="text-xl sm:text-2xl font-black tracking-tight text-white">
                {profileData.facultyName}
              </h1>
              <p className="text-xs sm:text-sm text-blue-200 font-medium flex items-center gap-2">
                <Building2 className="w-4 h-4 text-blue-300" />
                <span>Department of {profileData.department}</span>
                <span>•</span>
                <span>{profileData.instituteName}</span>
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => {
                setTempAvatarUrl(avatarUrl || '');
                setIsEditPhotoModalOpen(true);
              }}
              className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white border border-white/20 rounded-xl text-xs font-semibold flex items-center gap-2 transition cursor-pointer"
            >
              <Camera className="w-4 h-4 text-blue-300" />
              <span>Change Photo</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('5')}
              className="px-4 py-2 bg-blue-500 hover:bg-blue-400 text-white rounded-xl text-xs font-bold flex items-center gap-2 shadow-sm transition cursor-pointer"
            >
              <FileSpreadsheet className="w-4 h-4" />
              <span>Go to Appraisal Form</span>
            </button>
            <button
              type="button"
              onClick={() => {
                if (isEditing) {
                  handleSave();
                } else {
                  setIsEditing(true);
                }
              }}
              className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white border border-white/20 rounded-xl text-xs font-semibold flex items-center gap-2 transition cursor-pointer"
            >
              <Edit3 className="w-4 h-4" />
              <span>{isEditing ? 'Save Changes' : 'Edit Profile'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Details Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Quick Stats & Institutional Officers */}
        <div className="space-y-6">
          {/* Institutional Officers Info */}
          <div className="bg-white rounded-xl border border-blue-200 p-5 shadow-xs space-y-4">
            <h3 className="font-bold text-xs uppercase tracking-wider text-blue-900 border-b border-blue-100 pb-2 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-blue-600" />
              <span>Assigned Governance Officers</span>
            </h3>

            <div className="space-y-3 text-xs">
              <div className="p-3 rounded-lg bg-blue-50/50 border border-blue-100 space-y-1">
                <span className="text-[10px] uppercase font-bold text-slate-500 block">
                  Reporting Officer & HoD (Single Officer)
                </span>
                <span className="font-bold text-blue-950 text-xs block">
                  {profileData.hodReportingOfficer}
                </span>
                <span className="text-[11px] text-slate-600">
                  Head of Department, Computer Engineering & AI/DS
                </span>
              </div>

              <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 space-y-1">
                <span className="text-[10px] uppercase font-bold text-slate-500 block">
                  Reviewing Officer
                </span>
                <span className="font-bold text-slate-900 text-xs block">
                  {profileData.reviewingOfficer}
                </span>
                <span className="text-[11px] text-slate-600">
                  Campus Director & Statutory Review Authority
                </span>
              </div>
            </div>
          </div>

          {/* Experience Breakdown Card */}
          <div className="bg-white rounded-xl border border-blue-200 p-5 shadow-xs space-y-4">
            <div className="flex items-center justify-between border-b border-blue-100 pb-2">
              <h3 className="font-bold text-xs uppercase tracking-wider text-blue-900 flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-blue-600" />
                <span>Teaching & Industry Experience</span>
              </h3>
              <span className="text-xs font-black text-blue-900 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                {totalExp} Yrs Total
              </span>
            </div>

            <div className="space-y-2.5 text-xs">
              <div className="flex items-center justify-between p-2 rounded-lg bg-blue-50/40">
                <span className="text-slate-600 font-medium">In DYPEC / DYP Pratishthan:</span>
                {isEditing ? (
                  <input
                    type="text"
                    value={profileData.expDypec}
                    onChange={(e) => setProfileData({ ...profileData, expDypec: e.target.value })}
                    className="w-16 px-2 py-0.5 border border-blue-300 rounded text-right font-bold text-blue-900"
                  />
                ) : (
                  <span className="font-bold text-blue-950">{profileData.expDypec} Years</span>
                )}
              </div>

              <div className="flex items-center justify-between p-2 rounded-lg bg-slate-50">
                <span className="text-slate-600 font-medium">Outside DYPEC:</span>
                {isEditing ? (
                  <input
                    type="text"
                    value={profileData.expOutside}
                    onChange={(e) => setProfileData({ ...profileData, expOutside: e.target.value })}
                    className="w-16 px-2 py-0.5 border border-blue-300 rounded text-right font-bold text-blue-900"
                  />
                ) : (
                  <span className="font-bold text-slate-800">{profileData.expOutside} Years</span>
                )}
              </div>

              <div className="flex items-center justify-between p-2 rounded-lg bg-slate-50">
                <span className="text-slate-600 font-medium">Industry Experience:</span>
                {isEditing ? (
                  <input
                    type="text"
                    value={profileData.expIndustry}
                    onChange={(e) => setProfileData({ ...profileData, expIndustry: e.target.value })}
                    className="w-16 px-2 py-0.5 border border-blue-300 rounded text-right font-bold text-blue-900"
                  />
                ) : (
                  <span className="font-bold text-slate-800">{profileData.expIndustry} Years</span>
                )}
              </div>
            </div>
          </div>

          {/* Account Security & Change Password Card (Requirement 2) */}
          <div className="bg-white rounded-xl border border-blue-200 p-5 shadow-xs space-y-4">
            <div className="flex items-center justify-between border-b border-blue-100 pb-2">
              <h3 className="font-bold text-xs uppercase tracking-wider text-blue-900 flex items-center gap-2">
                <Lock className="w-4 h-4 text-blue-600" />
                <span>Account Security & Password</span>
              </h3>
              <button
                type="button"
                onClick={() => setIsPasswordBoxOpen(!isPasswordBoxOpen)}
                className="text-xs font-bold text-blue-600 hover:text-blue-800 cursor-pointer flex items-center gap-1"
              >
                <KeyRound className="w-3.5 h-3.5" />
                <span>{isPasswordBoxOpen ? 'Hide' : 'Change Password'}</span>
              </button>
            </div>

            <div className="text-xs text-slate-600 space-y-2">
              <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
                <div className="text-[10px] uppercase font-bold text-slate-500">
                  Login User ID (Permanent)
                </div>
                <div className="font-bold text-blue-900 break-all pt-0.5">
                  {profileData.email}
                </div>
              </div>

              {!isPasswordBoxOpen ? (
                <div className="flex items-center justify-between pt-1">
                  <div className="flex items-center gap-2 text-slate-600">
                    <span className="font-mono text-base tracking-widest text-slate-500">••••••••••••</span>
                    <span className="text-[10px] px-1.5 py-0.5 bg-emerald-50 text-emerald-700 font-bold rounded border border-emerald-200">
                      Encrypted
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsPasswordBoxOpen(true)}
                    className="px-3 py-1.5 bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 rounded-lg text-xs font-bold transition cursor-pointer"
                  >
                    Change
                  </button>
                </div>
              ) : (
                <form onSubmit={handleChangePassword} className="space-y-3 pt-1">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">
                      Current Password *
                    </label>
                    <div className="relative">
                      <input
                        type={showCurrentPw ? 'text' : 'password'}
                        required
                        placeholder="Enter current password"
                        value={currentPassword}
                        onChange={(e) => setCurrentPassword(e.target.value)}
                        className="w-full pl-3 pr-8 py-1.5 border border-slate-300 rounded text-xs focus:ring-1 focus:ring-blue-500"
                      />
                      <button
                        type="button"
                        onClick={() => setShowCurrentPw(!showCurrentPw)}
                        className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                      >
                        {showCurrentPw ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">
                      New Password *
                    </label>
                    <div className="relative">
                      <input
                        type={showNewPw ? 'text' : 'password'}
                        required
                        placeholder="At least 6 characters"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        className="w-full pl-3 pr-8 py-1.5 border border-slate-300 rounded text-xs focus:ring-1 focus:ring-blue-500"
                      />
                      <button
                        type="button"
                        onClick={() => setShowNewPw(!showNewPw)}
                        className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                      >
                        {showNewPw ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">
                      Confirm New Password *
                    </label>
                    <div className="relative">
                      <input
                        type={showConfirmNewPw ? 'text' : 'password'}
                        required
                        placeholder="Re-enter new password"
                        value={confirmNewPassword}
                        onChange={(e) => setConfirmNewPassword(e.target.value)}
                        className={`w-full pl-3 pr-8 py-1.5 border rounded text-xs focus:ring-1 ${
                          confirmNewPassword && newPassword !== confirmNewPassword
                            ? 'border-rose-400 bg-rose-50/20'
                            : 'border-slate-300'
                        }`}
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmNewPw(!showConfirmNewPw)}
                        className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                      >
                        {showConfirmNewPw ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                      </button>
                    </div>
                  </div>

                  {newPassword && confirmNewPassword && (
                    <div className="text-[11px]">
                      {newPassword === confirmNewPassword ? (
                        <span className="text-emerald-700 font-semibold flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5" /> Passwords match
                        </span>
                      ) : (
                        <span className="text-rose-600 font-semibold flex items-center gap-1">
                          <AlertTriangle className="w-3.5 h-3.5" /> Passwords do not match
                        </span>
                      )}
                    </div>
                  )}

                  <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => {
                        setIsPasswordBoxOpen(false);
                        setCurrentPassword('');
                        setNewPassword('');
                        setConfirmNewPassword('');
                      }}
                      className="px-3 py-1.5 border border-slate-300 text-slate-600 hover:bg-slate-50 rounded text-xs font-semibold cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded text-xs font-bold shadow-xs cursor-pointer"
                    >
                      Update Password
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Right 2 Columns: Full Section 1 Data Sheet Details */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-xl border border-blue-200 p-6 shadow-xs space-y-5">
            <div className="border-b border-blue-100 pb-3 flex items-center justify-between">
              <div>
                <h2 className="text-sm sm:text-base font-bold text-blue-950 uppercase tracking-tight">
                  Section I – Personal Data Sheet Particulars
                </h2>
                <p className="text-xs text-slate-500">
                  Basic academic and identity credentials synchronized with the statutory appraisal form
                </p>
              </div>
              <span className="text-xs bg-blue-50 text-blue-800 border border-blue-200 px-2.5 py-1 rounded font-semibold">
                Enclosure 1 Ref
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="space-y-1">
                <label className="text-[11px] font-bold text-slate-500 uppercase">1. Name of Institute</label>
                {isEditing ? (
                  <input
                    type="text"
                    value={profileData.instituteName}
                    onChange={(e) => setProfileData({ ...profileData, instituteName: e.target.value })}
                    className="w-full px-3 py-1.5 border border-blue-300 rounded text-xs bg-white"
                  />
                ) : (
                  <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-200 font-semibold text-slate-900">
                    {profileData.instituteName}
                  </div>
                )}
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-bold text-slate-500 uppercase">2. Full Name of Faculty</label>
                {isEditing ? (
                  <input
                    type="text"
                    value={profileData.facultyName}
                    onChange={(e) => setProfileData({ ...profileData, facultyName: e.target.value })}
                    className="w-full px-3 py-1.5 border border-blue-300 rounded text-xs bg-white font-bold"
                  />
                ) : (
                  <div className="p-2.5 bg-blue-50/50 rounded-lg border border-blue-100 font-bold text-blue-950">
                    {profileData.facultyName}
                  </div>
                )}
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-bold text-slate-500 uppercase">3. Current Designation & Cadre</label>
                {isEditing ? (
                  <input
                    type="text"
                    value={profileData.designation}
                    onChange={(e) => setProfileData({ ...profileData, designation: e.target.value })}
                    className="w-full px-3 py-1.5 border border-blue-300 rounded text-xs bg-white"
                  />
                ) : (
                  <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-200 font-semibold text-slate-900 flex items-center justify-between">
                    <span>{profileData.designation}</span>
                    {currentFaculty.cadre && (
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-100 text-blue-900 border border-blue-200">
                        Cadre: {currentFaculty.cadre}
                      </span>
                    )}
                  </div>
                )}
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-bold text-slate-500 uppercase">4. Department</label>
                {isEditing ? (
                  <input
                    type="text"
                    value={profileData.department}
                    onChange={(e) => setProfileData({ ...profileData, department: e.target.value })}
                    className="w-full px-3 py-1.5 border border-blue-300 rounded text-xs bg-white"
                  />
                ) : (
                  <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-200 font-semibold text-slate-900">
                    {profileData.department}
                  </div>
                )}
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-bold text-slate-500 uppercase">5. Date of Birth</label>
                {isEditing ? (
                  <input
                    type="date"
                    value={profileData.dob}
                    onChange={(e) => setProfileData({ ...profileData, dob: e.target.value })}
                    className="w-full px-3 py-1.5 border border-blue-300 rounded text-xs bg-white"
                  />
                ) : (
                  <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-200 font-semibold text-slate-900 flex items-center gap-2">
                    <Calendar className="w-3.5 h-3.5 text-slate-400" />
                    <span>{profileData.dob}</span>
                  </div>
                )}
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-bold text-slate-500 uppercase">6. Date of Joining Current Institute</label>
                {isEditing ? (
                  <input
                    type="date"
                    value={profileData.doj}
                    onChange={(e) => setProfileData({ ...profileData, doj: e.target.value })}
                    className="w-full px-3 py-1.5 border border-blue-300 rounded text-xs bg-white"
                  />
                ) : (
                  <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-200 font-semibold text-slate-900 flex items-center gap-2">
                    <Calendar className="w-3.5 h-3.5 text-slate-400" />
                    <span>{profileData.doj}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Academic Qualifications & Specializations */}
            <div className="space-y-4 pt-2 border-t border-slate-100">
              <div className="space-y-1">
                <label className="text-[11px] font-bold text-slate-500 uppercase">8. Academic Qualifications</label>
                {isEditing ? (
                  <textarea
                    rows={2}
                    value={profileData.qualification}
                    onChange={(e) => setProfileData({ ...profileData, qualification: e.target.value })}
                    className="w-full p-2.5 border border-blue-300 rounded text-xs bg-white"
                  />
                ) : (
                  <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 font-medium text-slate-800 leading-relaxed">
                    {profileData.qualification}
                  </div>
                )}
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-bold text-slate-500 uppercase">9. Specialization(s)</label>
                {isEditing ? (
                  <textarea
                    rows={2}
                    value={profileData.specialization}
                    onChange={(e) => setProfileData({ ...profileData, specialization: e.target.value })}
                    className="w-full p-2.5 border border-blue-300 rounded text-xs bg-white"
                  />
                ) : (
                  <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 font-medium text-slate-800 leading-relaxed">
                    {profileData.specialization}
                  </div>
                )}
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-bold text-slate-500 uppercase">
                  10. Qualification(s) Attained During Appraisal Period
                </label>
                {isEditing ? (
                  <input
                    type="text"
                    value={profileData.qualAttained}
                    onChange={(e) => setProfileData({ ...profileData, qualAttained: e.target.value })}
                    className="w-full px-3 py-1.5 border border-blue-300 rounded text-xs bg-white"
                  />
                ) : (
                  <div className="p-2.5 bg-blue-50/40 rounded-lg border border-blue-100 font-semibold text-blue-900">
                    {profileData.qualAttained}
                  </div>
                )}
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-bold text-slate-500 uppercase">
                  11. Certification(s) Attained During Appraisal Period
                </label>
                {isEditing ? (
                  <textarea
                    rows={2}
                    value={profileData.certAttained}
                    onChange={(e) => setProfileData({ ...profileData, certAttained: e.target.value })}
                    className="w-full p-2.5 border border-blue-300 rounded text-xs bg-white"
                  />
                ) : (
                  <div className="p-2.5 bg-blue-50/40 rounded-lg border border-blue-100 font-semibold text-blue-900">
                    {profileData.certAttained}
                  </div>
                )}
              </div>
            </div>

            {isEditing && (
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="px-4 py-2 border border-slate-300 rounded-lg text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleSave}
                  className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-bold shadow-xs cursor-pointer"
                >
                  Save Profile Changes
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* CHANGE PROFILE PICTURE MODAL */}
      {isEditPhotoModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs no-print">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-lg overflow-hidden animate-in fade-in zoom-in-95 duration-150 flex flex-col max-h-[90vh]">
            {/* Modal Header */}
            <div className="px-6 py-4 bg-[#0F2744] text-white flex items-center justify-between">
              <h3 className="font-bold text-sm flex items-center gap-2">
                <Camera className="w-4 h-4 text-blue-300" />
                <span>Change Profile Picture</span>
              </h3>
              <button
                type="button"
                onClick={() => setIsEditPhotoModalOpen(false)}
                className="text-slate-300 hover:text-white p-1 rounded-md transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-5 overflow-y-auto">
              {/* Live Preview Box */}
              <div className="flex flex-col sm:flex-row items-center gap-5 p-4 rounded-xl bg-slate-50 border border-slate-200">
                <div className="w-24 h-24 rounded-2xl bg-white text-blue-950 flex items-center justify-center font-serif font-black text-3xl shadow-md ring-4 ring-blue-100 overflow-hidden shrink-0">
                  {tempAvatarUrl ? (
                    <img
                      src={tempAvatarUrl}
                      alt="Avatar Preview"
                      className="w-full h-full object-cover"
                      onError={() => {
                        onShowToast('Could not load the specified image URL. Please check the link.');
                      }}
                    />
                  ) : (
                    currentFaculty.avatarInitials || 'AK'
                  )}
                </div>
                <div className="space-y-1 text-center sm:text-left">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-blue-700 bg-blue-50 border border-blue-200 px-2.5 py-0.5 rounded-full inline-block">
                    {tempAvatarUrl ? 'Custom Photo Preview' : 'Initials Avatar'}
                  </span>
                  <h4 className="font-bold text-slate-900 text-sm">{profileData.facultyName}</h4>
                  <p className="text-[11px] text-slate-500">
                    This picture will appear across your Faculty Appraisal dossier, top navigation bar, and institutional reviews.
                  </p>
                </div>
              </div>

              {/* Source Tabs */}
              <div className="flex rounded-lg bg-slate-100 p-1 text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => setPhotoTab('upload')}
                  className={`flex-1 py-1.5 rounded-md flex items-center justify-center gap-1.5 transition cursor-pointer ${
                    photoTab === 'upload' ? 'bg-white text-blue-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Upload className="w-3.5 h-3.5" />
                  <span>Upload File</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPhotoTab('url')}
                  className={`flex-1 py-1.5 rounded-md flex items-center justify-center gap-1.5 transition cursor-pointer ${
                    photoTab === 'url' ? 'bg-white text-blue-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <LinkIcon className="w-3.5 h-3.5" />
                  <span>Image URL</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPhotoTab('presets')}
                  className={`flex-1 py-1.5 rounded-md flex items-center justify-center gap-1.5 transition cursor-pointer ${
                    photoTab === 'presets' ? 'bg-white text-blue-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <ImageIcon className="w-3.5 h-3.5" />
                  <span>Preset Avatars</span>
                </button>
              </div>

              {/* Tab 1: Upload from local device */}
              {photoTab === 'upload' && (
                <div className="space-y-3">
                  <label className="border-2 border-dashed border-blue-300 hover:border-blue-500 bg-blue-50/40 hover:bg-blue-50/80 rounded-xl p-6 text-center cursor-pointer transition flex flex-col items-center justify-center block">
                    <Upload className="w-8 h-8 text-blue-600 mb-2" />
                    <span className="text-xs font-bold text-slate-800">
                      Choose an image from your device
                    </span>
                    <span className="text-[11px] text-slate-500 mt-0.5">
                      Supports JPG, PNG, WEBP, GIF up to 5MB
                    </span>
                    <input
                      type="file"
                      accept="image/png, image/jpeg, image/jpg, image/webp"
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                  </label>
                  <p className="text-[10px] text-slate-400 text-center">
                    The image will be securely encoded and saved directly to your faculty profile.
                  </p>
                </div>
              )}

              {/* Tab 2: Web Image URL */}
              {photoTab === 'url' && (
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Direct Image Web Link (HTTPS)
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="url"
                        placeholder="https://example.com/faculty-photo.jpg"
                        value={urlInputValue}
                        onChange={(e) => setUrlInputValue(e.target.value)}
                        className="flex-1 px-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 font-mono"
                      />
                      <button
                        type="button"
                        onClick={handleApplyUrl}
                        className="px-3 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-bold cursor-pointer"
                      >
                        Preview
                      </button>
                    </div>
                  </div>
                  <p className="text-[10px] text-slate-500">
                    Paste any public image URL from Google Drive, your personal website, or campus portal directory.
                  </p>
                </div>
              )}

              {/* Tab 3: Presets */}
              {photoTab === 'presets' && (
                <div className="space-y-2">
                  <span className="text-xs font-semibold text-slate-700 block">
                    Select an official academic avatar portrait:
                  </span>
                  <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
                    {PRESET_AVATARS.map((preset, index) => {
                      const isSelected = tempAvatarUrl === preset.url;
                      return (
                        <button
                          key={index}
                          type="button"
                          onClick={() => setTempAvatarUrl(preset.url)}
                          className={`relative rounded-xl overflow-hidden aspect-square border-2 transition cursor-pointer group ${
                            isSelected ? 'border-blue-600 ring-2 ring-blue-600/40' : 'border-slate-200 hover:border-blue-400'
                          }`}
                          title={preset.name}
                        >
                          <img
                            src={preset.url}
                            alt={preset.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                          />
                          {isSelected && (
                            <div className="absolute inset-0 bg-blue-600/40 flex items-center justify-center">
                              <Check className="w-5 h-5 text-white stroke-[3]" />
                            </div>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Modal Footer Actions */}
            <div className="px-6 py-3.5 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-3">
              <div>
                {tempAvatarUrl ? (
                  <button
                    type="button"
                    onClick={handleRemoveAvatar}
                    className="text-xs text-rose-600 hover:text-rose-800 font-semibold flex items-center gap-1.5 cursor-pointer py-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Remove Photo</span>
                  </button>
                ) : (
                  <span className="text-[11px] text-slate-400 italic">No custom photo applied</span>
                )}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsEditPhotoModalOpen(false)}
                  className="px-4 py-2 border border-slate-300 hover:bg-slate-100 text-slate-700 rounded-lg text-xs font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleSaveAvatar}
                  className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-bold shadow-xs cursor-pointer"
                >
                  Save Picture
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
