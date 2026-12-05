import React, { useState } from 'react';
import {
  ArrowLeft,
  UserPlus,
  Upload,
  Calendar,
  Mail,
  Building2,
  Briefcase,
  Award,
  CheckCircle2,
  Camera,
  BookOpen,
  Lock,
  Eye,
  EyeOff,
  Info,
  AlertCircle,
} from 'lucide-react';
import { UserProfile, FacultyCadre } from '../../types';
import { DypatilLogo } from '../Common/DypatilLogo';

interface RegisterScreenProps {
  onRegisterSuccess: (newUser: UserProfile) => void;
  onBackToLogin: () => void;
  onShowToast: (msg: string) => void;
}

export const RegisterScreen: React.FC<RegisterScreenProps> = ({
  onRegisterSuccess,
  onBackToLogin,
  onShowToast,
}) => {
  // a. Name of the Faculty
  const [facultyName, setFacultyName] = useState('');

  // b. Current Designation
  const [designation, setDesignation] = useState<{
    cadre: FacultyCadre;
    title: string;
  }>({
    cadre: 'AP',
    title: 'Assistant Professor',
  });

  // c. Gender
  const [gender, setGender] = useState<'Male' | 'Female' | 'Other'>('Female');

  // d. Profile picture upload option
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);

  // e. Personal mail and Official mail
  const [personalEmail, setPersonalEmail] = useState('');
  const [officialEmail, setOfficialEmail] = useState('');

  // Password and confirmation state
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // f. Department
  const [department, setDepartment] = useState(
    'Artificial Intelligence and Data Science'
  );

  // g. Date of Birth (dd/mm/yyyy)
  const [dob, setDob] = useState('');

  // h. Date of Joining current Institute (dd/mm/yyyy)
  const [doj, setDoj] = useState('');

  // i. Teaching/Industry Exp (In years)
  const [expDypec, setExpDypec] = useState<string>('3.0');
  const [expOutside, setExpOutside] = useState<string>('2.0');
  const [expIndustry, setExpIndustry] = useState<string>('1.0');

  // j. Academic Qualification(s)
  const [qualifications, setQualifications] = useState('');

  // k. Specialization(s)
  const [specializations, setSpecializations] = useState('');

  const designationsList: { cadre: FacultyCadre; label: string }[] = [
    { cadre: 'P', label: 'Professor' },
    { cadre: 'AssoP', label: 'Associate Professor' },
    { cadre: 'AP', label: 'Assistant Professor' },
    { cadre: 'Sr Lec', label: 'Senior Lecturer' },
    { cadre: 'Lec', label: 'Lecturer' },
  ];

  const totalExperience = (
    parseFloat(expDypec || '0') +
    parseFloat(expOutside || '0') +
    parseFloat(expIndustry || '0')
  ).toFixed(1);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 3 * 1024 * 1024) {
        onShowToast('Profile photo must be less than 3MB');
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatarPreview(reader.result as string);
        onShowToast('Profile photo preview updated');
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!facultyName.trim()) {
      onShowToast('Please enter faculty full name');
      return;
    }
    if (!officialEmail.trim()) {
      onShowToast('Please enter your institutional email (User ID)');
      return;
    }
    if (!password.trim()) {
      onShowToast('Please enter a secure password for your account');
      return;
    }
    if (password.length < 6) {
      onShowToast('Password must be at least 6 characters long');
      return;
    }
    if (password !== confirmPassword) {
      onShowToast('Passwords do not match! Both passwords must be identical to proceed.');
      return;
    }

    // Compute initials
    const parts = facultyName.trim().split(' ');
    const initials =
      parts.length > 1
        ? `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase()
        : facultyName.slice(0, 2).toUpperCase();

    const newUser: UserProfile = {
      id: `fac_reg_${Date.now()}`,
      name: facultyName.trim(),
      email: officialEmail.trim(),
      officialEmail: officialEmail.trim(),
      personalEmail: personalEmail.trim() || undefined,
      role: 'Faculty',
      title: designation.title,
      cadre: designation.cadre,
      gender,
      department,
      avatarInitials: initials,
      avatarUrl: avatarPreview || undefined,
      dob: dob || '01/01/1990',
      doj: doj || '01/08/2022',
      experience: {
        inDypec: parseFloat(expDypec) || 0,
        outside: parseFloat(expOutside) || 0,
        industry: parseFloat(expIndustry) || 0,
        total: parseFloat(totalExperience) || 0,
      },
      qualifications: qualifications.trim() || 'M.Tech / M.E.',
      specializations: specializations.trim() || 'Computer Science & Engineering',
    };

    onRegisterSuccess(newUser);
    onShowToast(`Registration successful! Welcome Dr./Prof. ${newUser.name}`);
  };

  return (
    <div className="min-h-[calc(100vh-42px)] bg-gradient-to-br from-slate-100 via-blue-50/50 to-slate-200 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
        {/* Header Banner */}
        <div className="bg-[#0F2744] text-white p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-blue-950">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={onBackToLogin}
              className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition cursor-pointer"
              title="Return to Login"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div className="p-1.5 bg-white/10 rounded-xl border border-white/20">
              <DypatilLogo className="w-10 h-10" />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="px-2.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-blue-500/30 text-blue-200 border border-blue-400/30">
                  New Faculty Portal
                </span>
              </div>
              <h1 className="text-xl sm:text-2xl font-bold tracking-tight">
                Faculty Self-Registration & Onboarding
              </h1>
              <p className="text-xs sm:text-sm text-blue-200 mt-0.5">
                Dr. D. Y. Patil College of Engineering, Akurdi, Pune
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onBackToLogin}
            className="text-xs text-blue-300 hover:text-white underline self-start sm:self-auto cursor-pointer"
          >
            Already have an account? Sign In
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-8 text-xs">
          {/* Section: Profile Photo & Basic Identity */}
          <div>
            <h2 className="text-sm font-bold text-slate-900 border-b border-slate-200 pb-2 mb-4 flex items-center gap-2">
              <Camera className="w-4 h-4 text-blue-600" />
              <span>Section 1: Profile Photo & Identity</span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-center">
              {/* Profile Photo Upload */}
              <div className="flex flex-col items-center justify-center space-y-2 p-4 bg-slate-50 rounded-xl border border-dashed border-slate-300">
                <div className="relative group">
                  {avatarPreview ? (
                    <img
                      src={avatarPreview}
                      alt="Avatar Preview"
                      className="w-24 h-24 rounded-full object-cover ring-4 ring-blue-500/20 shadow-md"
                    />
                  ) : (
                    <div className="w-24 h-24 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-xl ring-4 ring-slate-200">
                      {facultyName ? facultyName.slice(0, 2).toUpperCase() : 'Photo'}
                    </div>
                  )}
                  <label
                    htmlFor="avatar-upload"
                    className="absolute bottom-0 right-0 p-2 bg-blue-600 text-white rounded-full shadow-lg hover:bg-blue-700 cursor-pointer transition"
                    title="Upload Photograph"
                  >
                    <Upload className="w-3.5 h-3.5" />
                  </label>
                  <input
                    id="avatar-upload"
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="hidden"
                  />
                </div>
                <span className="text-[11px] font-medium text-slate-500 text-center">
                  Click camera icon to upload (PNG/JPG &lt; 3MB)
                </span>
              </div>

              {/* Name & Gender */}
              <div className="md:col-span-3 space-y-4">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    a. Full Name of the Faculty <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Dr. Rajesh M. Joshi or Ms. Snehal D. Kulkarni"
                    value={facultyName}
                    onChange={(e) => setFacultyName(e.target.value)}
                    className="w-full px-3.5 py-2 text-xs rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">
                      c. Gender <span className="text-rose-500">*</span>
                    </label>
                    <div className="flex items-center gap-4 py-2">
                      {(['Male', 'Female', 'Other'] as const).map((g) => (
                        <label
                          key={g}
                          className="flex items-center gap-2 cursor-pointer font-medium text-slate-700"
                        >
                          <input
                            type="radio"
                            name="gender"
                            checked={gender === g}
                            onChange={() => setGender(g)}
                            className="text-blue-600 focus:ring-blue-500"
                          />
                          <span>{g}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">
                      f. Department <span className="text-rose-500">*</span>
                    </label>
                    <select
                      value={department}
                      onChange={(e) => setDepartment(e.target.value)}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 font-medium"
                    >
                      <option value="Artificial Intelligence and Data Science">
                        Artificial Intelligence and Data Science
                      </option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Section: b. Current Designation (✔ the relevant) */}
          <div>
            <h2 className="text-sm font-bold text-slate-900 border-b border-slate-200 pb-2 mb-3 flex items-center gap-2">
              <Award className="w-4 h-4 text-blue-600" />
              <span>b. Current Designation (✔ the relevant cadre)</span>
            </h2>
            <p className="text-[11px] text-slate-500 mb-3">
              Mark your current substantive position in accordance with the 6th/7th CPC & CAS guidelines.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {designationsList.map((item) => {
                const isSelected = designation.cadre === item.cadre;
                return (
                  <label
                    key={item.cadre}
                    onClick={() =>
                      setDesignation({ cadre: item.cadre, title: item.label })
                    }
                    className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer transition ${
                      isSelected
                        ? 'bg-blue-50/80 border-blue-500 ring-2 ring-blue-500/20 text-blue-900 font-bold'
                        : 'bg-white border-slate-200 hover:bg-slate-50 text-slate-700 font-medium'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                          isSelected
                            ? 'border-blue-600 bg-blue-600 text-white'
                            : 'border-slate-400 bg-white'
                        }`}
                      >
                        {isSelected && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                      </div>
                      <div>
                        <span className="block text-xs">{item.label}</span>
                        <span className="text-[10px] text-slate-400 uppercase">
                          Cadre: {item.cadre}
                        </span>
                      </div>
                    </div>
                    {isSelected && (
                      <CheckCircle2 className="w-4 h-4 text-blue-600" />
                    )}
                  </label>
                );
              })}
            </div>
          </div>

          {/* Section: e. Emails, Dates (g, h) */}
          <div>
            <h2 className="text-sm font-bold text-slate-900 border-b border-slate-200 pb-2 mb-4 flex items-center gap-2">
              <Mail className="w-4 h-4 text-blue-600" />
              <span>e. Contact & Important Dates</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Official Institutional Email <span className="text-rose-500">*</span>
                </label>
                <input
                  type="email"
                  required
                  placeholder="e.g. yourname@dypatil.edu"
                  value={officialEmail}
                  onChange={(e) => setOfficialEmail(e.target.value)}
                  className="w-full px-3.5 py-2 text-xs rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
                />
                {/* User ID Note per Requirement */}
                <div className="mt-2 p-2.5 rounded-lg bg-blue-50 border border-blue-200 text-blue-900 flex items-start gap-2 text-[11px] leading-relaxed">
                  <Info className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold">Important Note:</span> This official institutional email address will be your permanent <strong>User ID</strong> to log into the CAS Appraisal Portal.
                  </div>
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Personal Email Address
                </label>
                <input
                  type="email"
                  placeholder="e.g. personal.email@gmail.com"
                  value={personalEmail}
                  onChange={(e) => setPersonalEmail(e.target.value)}
                  className="w-full px-3.5 py-2 text-xs rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
                />
                <span className="text-[10px] text-slate-500 mt-1 block">
                  Used for secondary password recovery and circulars
                </span>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  g. Date of Birth (dd/mm/yyyy)
                </label>
                <input
                  type="text"
                  placeholder="e.g. 15/08/1988"
                  value={dob}
                  onChange={(e) => setDob(e.target.value)}
                  className="w-full px-3.5 py-2 text-xs rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  h. Date of Joining Current Institute (dd/mm/yyyy)
                </label>
                <input
                  type="text"
                  placeholder="e.g. 15/06/2019"
                  value={doj}
                  onChange={(e) => setDoj(e.target.value)}
                  className="w-full px-3.5 py-2 text-xs rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
                />
              </div>
            </div>
          </div>

          {/* Section: Account Security & Password Creation */}
          <div>
            <h2 className="text-sm font-bold text-slate-900 border-b border-slate-200 pb-2 mb-3 flex items-center justify-between">
              <span className="flex items-center gap-2">
                <Lock className="w-4 h-4 text-blue-600" />
                <span>Account Security & Password</span>
              </span>
              <span className="text-[11px] font-medium text-slate-500">
                User ID: <strong className="text-blue-700">{officialEmail || '(Enter institutional email above)'}</strong>
              </span>
            </h2>
            <p className="text-[11px] text-slate-500 mb-3">
              Set your login password. Both password entries must be identical to complete registration.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Enter Password <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    placeholder="Create a strong password (min 6 characters)"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-3.5 pr-10 py-2 text-xs rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                    title={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Confirm Password <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    required
                    placeholder="Re-enter password identically"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className={`w-full pl-3.5 pr-10 py-2 text-xs rounded-lg border focus:outline-none focus:ring-2 ${
                      confirmPassword && password !== confirmPassword
                        ? 'border-rose-300 bg-rose-50/30 focus:border-rose-500 focus:ring-rose-500/20'
                        : confirmPassword && password === confirmPassword
                        ? 'border-emerald-400 bg-emerald-50/30 focus:border-emerald-500 focus:ring-emerald-500/20'
                        : 'border-slate-300 focus:border-blue-600 focus:ring-blue-600/20'
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                    title={showConfirmPassword ? 'Hide password' : 'Show password'}
                  >
                    {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            </div>

            {/* Password Match Status Pill */}
            {password && confirmPassword && (
              <div className="mt-2.5">
                {password === confirmPassword ? (
                  <div className="p-2 rounded-md bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] font-semibold flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>Passwords match perfectly. You can proceed with registration.</span>
                  </div>
                ) : (
                  <div className="p-2 rounded-md bg-rose-50 border border-rose-200 text-rose-800 text-[11px] font-semibold flex items-center gap-1.5">
                    <AlertCircle className="w-4 h-4 text-rose-600" />
                    <span>Passwords do not match. Both passwords must be identical to proceed.</span>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Section: i. Experience Breakdown */}
          <div>
            <h2 className="text-sm font-bold text-slate-900 border-b border-slate-200 pb-2 mb-4 flex items-center justify-between">
              <span className="flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-blue-600" />
                <span>i. Teaching & Industry Experience (in Years)</span>
              </span>
              <span className="text-xs font-bold px-2.5 py-1 rounded-md bg-blue-50 text-blue-700 border border-blue-200">
                Total Calculated: {totalExperience} Years
              </span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  In DYPEC (Years)
                </label>
                <input
                  type="number"
                  step="0.1"
                  min="0"
                  value={expDypec}
                  onChange={(e) => setExpDypec(e.target.value)}
                  className="w-full px-3.5 py-2 text-xs rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 font-semibold"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Outside DYPEC (Years)
                </label>
                <input
                  type="number"
                  step="0.1"
                  min="0"
                  value={expOutside}
                  onChange={(e) => setExpOutside(e.target.value)}
                  className="w-full px-3.5 py-2 text-xs rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 font-semibold"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Industry Exp (Years)
                </label>
                <input
                  type="number"
                  step="0.1"
                  min="0"
                  value={expIndustry}
                  onChange={(e) => setExpIndustry(e.target.value)}
                  className="w-full px-3.5 py-2 text-xs rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 font-semibold"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Total Experience
                </label>
                <div className="w-full px-3.5 py-2 text-xs rounded-lg border border-slate-200 bg-slate-100 text-slate-800 font-bold">
                  {totalExperience} Years
                </div>
              </div>
            </div>
          </div>

          {/* Section: j & k. Qualifications & Specializations */}
          <div>
            <h2 className="text-sm font-bold text-slate-900 border-b border-slate-200 pb-2 mb-4 flex items-center gap-2">
              <Award className="w-4 h-4 text-blue-600" />
              <span>j & k. Academic Qualifications & Specializations</span>
            </h2>

            <div className="space-y-4">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  j. Academic Qualification(s) (Degree, University, Year)
                </label>
                <input
                  type="text"
                  placeholder="e.g. Ph.D. (Computer Engg), M.Tech (CSE), B.E. (Computer)"
                  value={qualifications}
                  onChange={(e) => setQualifications(e.target.value)}
                  className="w-full px-3.5 py-2 text-xs rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  k. Specialization(s) / Research Interests
                </label>
                <input
                  type="text"
                  placeholder="e.g. Deep Learning, Cloud Architecture, NLP, Edge Computing"
                  value={specializations}
                  onChange={(e) => setSpecializations(e.target.value)}
                  className="w-full px-3.5 py-2 text-xs rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
                />
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            <button
              type="button"
              onClick={onBackToLogin}
              className="w-full sm:w-auto px-5 py-2.5 rounded-lg border border-slate-300 text-slate-700 font-semibold hover:bg-slate-50 transition cursor-pointer"
            >
              Cancel & Return to Login
            </button>

            <button
              type="submit"
              className="w-full sm:w-auto px-6 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-bold shadow-md hover:shadow-lg transition flex items-center justify-center gap-2 cursor-pointer"
            >
              <UserPlus className="w-4 h-4" />
              <span>Complete Faculty Registration</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
