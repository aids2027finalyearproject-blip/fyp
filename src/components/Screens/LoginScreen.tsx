import React, { useState } from 'react';
import {
  ArrowRight,
  UserPlus,
  Lock,
  Mail,
  CheckCircle2,
  Eye,
  EyeOff,
} from 'lucide-react';
import { UserRole, UserProfile } from '../../types';
import { DypatilLogo } from '../Common/DypatilLogo';

interface LoginScreenProps {
  onLoginSuccess: (role: UserRole, user?: UserProfile) => void;
  currentUserRole: UserRole;
  systemUsers?: UserProfile[];
  onShowToast: (msg: string) => void;
  onNavigateToRegister?: () => void;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({
  onLoginSuccess,
  currentUserRole,
  systemUsers = [],
  onShowToast,
  onNavigateToRegister,
}) => {
  // Default to Dr. Manasi Karajgar (Assistant Professor - AP)
  const [email, setEmail] = useState('m.karajgar@dypatil.edu');
  const [password, setPassword] = useState('dypatil@123');
  const [showPassword, setShowPassword] = useState(false);
  const [selectedRole, setSelectedRole] = useState<UserRole>(currentUserRole);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Check if email matches a system user
    const matchedUser = systemUsers.find(
      (u) =>
        u.email.toLowerCase() === email.trim().toLowerCase() ||
        u.officialEmail?.toLowerCase() === email.trim().toLowerCase()
    );

    if (matchedUser) {
      if (
        matchedUser.password &&
        password !== matchedUser.password
      ) {
        onShowToast('Invalid password. Please enter the correct password.');
        return;
      }
      onLoginSuccess(matchedUser.role, matchedUser);
      onShowToast(`Welcome back, ${matchedUser.name}!`);
    } else {
      onShowToast('Invalid email address. Account not found.');
      return;
    }
  };

  return (
    <div className="flex-1 min-h-[calc(100vh-30px)] flex items-center justify-center p-4 sm:p-6 lg:p-8 relative overflow-hidden bg-blue-900">
      {/* 1. UPLOADED CANVA BLUE GRADIENT TEXTURE BACKGROUND (No watermark logo) */}
      <img
        src="/assets/aistudio/canva-blue-gradient-background-texture-MAG8KC9nK-0_c26659bd.webp"
        alt="Blue Gradient Background Texture"
        className="absolute inset-0 w-full h-full object-cover object-center select-none z-0"
      />

      {/* 2. TRANSLUCENT LOGIN CARD CONTAINER */}
      <div className="w-full max-w-4xl bg-white/85 backdrop-blur-xl rounded-3xl shadow-[0_20px_60px_rgba(0,25,80,0.35)] overflow-hidden grid md:grid-cols-12 border border-white/60 relative z-10">
        
        {/* LEFT COLUMN: Academic Branding Hero (Translucent Navy Glass) */}
        <div className="md:col-span-5 bg-gradient-to-b from-[#091E36]/90 via-[#0C2442]/85 to-[#07172B]/90 backdrop-blur-md text-white p-7 sm:p-9 flex flex-col justify-between border-b md:border-b-0 md:border-r border-white/15 relative overflow-hidden">
          <div className="relative z-10 space-y-6">
            {/* Dr. D. Y. Patil College of Engineering Emblem & Institution Name */}
            <div className="flex items-center gap-3">
              <div className="p-1.5 bg-white/15 rounded-xl backdrop-blur-md border border-white/25 shadow-md">
                <DypatilLogo className="w-12 h-12" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-white leading-tight">
                  Dr. D. Y. Patil Pratishthan
                </h3>
                <p className="text-[11px] text-blue-200 mt-0.5">
                  Dr. D. Y. Patil College of Engineering, Akurdi
                </p>
              </div>
            </div>

            <div>
              <h1 className="text-xl sm:text-2xl font-black tracking-tight leading-snug text-white drop-shadow-xs">
                Faculty Performance Evaluation &<br />
                Appraisal System
              </h1>
              <p className="mt-2 text-xs text-blue-200 font-medium">
                Department of Artificial Intelligence and Data Science
              </p>
            </div>

            {/* Feature Bullets (Cleaned of removed sections) */}
            <div className="space-y-2.5 text-xs text-slate-200">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Real-Time Department Intelligence & Analytics</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Audited Proof & Evidence Verification Locker</span>
              </div>
            </div>
          </div>

          <div className="relative z-10 pt-6 mt-6 border-t border-white/15">
            <p className="text-[11px] text-blue-200 mb-2 font-semibold">New Faculty Member?</p>
            {onNavigateToRegister && (
              <button
                type="button"
                onClick={onNavigateToRegister}
                className="w-full py-2.5 px-3.5 bg-blue-600/90 hover:bg-blue-500 text-white rounded-xl text-xs font-bold transition flex items-center justify-center gap-2 border border-blue-300/40 shadow-sm cursor-pointer"
              >
                <UserPlus className="w-4 h-4" />
                <span>Register New Faculty Account</span>
              </button>
            )}
          </div>
        </div>

        {/* RIGHT COLUMN: Sign-in Form (Translucent Frosted Glass) */}
        <div className="md:col-span-7 p-7 sm:p-10 flex flex-col justify-center bg-white/90 backdrop-blur-xl text-slate-900">
          <div>
            <h2 className="text-2xl font-black text-slate-900 tracking-tight">
              Welcome, Please Sign In
            </h2>
            <p className="text-xs text-slate-600 mt-1">
              Enter your institutional credentials to access your appraisal forms and KPI metrics
            </p>
          </div>

          <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Official Institutional Email (User ID)
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@dypatil.edu"
                  className="w-full pl-9 pr-3.5 py-2.5 text-xs rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition font-medium text-slate-900 shadow-2xs"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Password
                </label>
                <button
                  type="button"
                  onClick={() =>
                    onShowToast(
                      'Please contact Department HoD or College IT administrator to reset your password.'
                    )
                  }
                  className="text-xs text-blue-700 hover:text-blue-900 font-semibold cursor-pointer"
                >
                  Forgot password?
                </button>
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your security password"
                  className="w-full pl-9 pr-10 py-2.5 text-xs rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition font-medium text-slate-900 shadow-2xs"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-700 cursor-pointer"
                  title={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 px-4 bg-[#0F2744] hover:bg-blue-800 text-white font-bold rounded-lg shadow-md hover:shadow-lg transition flex items-center justify-center gap-2 text-xs mt-3 cursor-pointer"
            >
              <span>Sign In</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            {onNavigateToRegister && (
              <div className="pt-2 text-center">
                <button
                  type="button"
                  onClick={onNavigateToRegister}
                  className="text-xs font-bold text-blue-700 hover:text-blue-900 flex items-center justify-center gap-1.5 mx-auto cursor-pointer"
                >
                  <UserPlus className="w-3.5 h-3.5" />
                  <span>New Faculty? Create an Account</span>
                </button>
              </div>
            )}
          </form>

          {/* Secure Institutional Access Notice */}
          <div className="mt-6 pt-4 border-t border-slate-200 text-center">
            <p className="text-[11px] text-slate-500">
              Institutional security protocol: Unauthorized access is strictly prohibited and audited.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};
