import React from 'react';
import {
  Home,
  LayoutDashboard,
  User,
  FileSpreadsheet,
  FileCheck2,
  Award,
  Layers,
  BarChart3,
  Users,
  FileText,
  MessageSquareQuote,
  LogOut,
  X,
  Inbox,
  ShieldCheck,
  ChevronLeft,
  ChevronRight,
  TrendingUp,
  ClipboardList,
} from 'lucide-react';
import { UserProfile, UserRole } from '../../types';
import { DypatilLogo } from '../Common/DypatilLogo';

interface SidebarProps {
  currentScreen: string;
  onSelectScreen: (screenId: string) => void;
  currentUser: UserProfile;
  currentUserRole: UserRole;
  onLogout: () => void;
  onShowToast: (msg: string) => void;
  isMobileOpen?: boolean;
  onCloseMobile?: () => void;
  isCollapsed?: boolean;
  onToggleCollapse?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentScreen,
  onSelectScreen,
  currentUser,
  currentUserRole,
  onLogout,
  onShowToast,
  isMobileOpen,
  onCloseMobile,
  isCollapsed = false,
  onToggleCollapse,
}) => {
  const isFaculty = currentUserRole === 'Faculty';
  const isOfficer =
    currentUserRole === 'Reporting Officer' ||
    currentUserRole === 'Reviewing Officer';

  // Navigation Items
  const navItems = [
    { id: '2', label: 'Home', icon: Home },
    { id: '4', label: 'Profile', icon: User },
    { id: '9', label: 'Dashboard', icon: LayoutDashboard },
    ...(!isFaculty
      ? [
          {
            id: 'dept-performance',
            label: 'Department Performance',
            icon: TrendingUp,
          },
        ]
      : []),
    { id: 'kra-kpi-form', label: 'KRA / KPI Form', icon: ClipboardList },
    { id: '5', label: 'Appraisal Form', icon: FileSpreadsheet },
    { id: '6', label: 'Evidence Management', icon: FileCheck2 },
    { id: 'remarks-summary', label: 'Officer Remarks', icon: MessageSquareQuote },
    { id: '7', label: 'Scoring Summary', icon: Award },
    { id: '8', label: 'Appraisal Workflow', icon: Layers },
    ...(!isFaculty
      ? [{ id: '10', label: 'KPI Comparison', icon: Users }]
      : []),
    { id: '11', label: 'Individual Report', icon: FileText },
  ];

  const handleNavClick = (screenId: string) => {
    onSelectScreen(screenId);
    if (onCloseMobile) onCloseMobile();
  };

  const getRoleBadgeClasses = (role: UserRole) => {
    switch (role) {
      case 'Admin':
        return 'bg-rose-900/60 text-rose-300 border border-rose-700/50';
      case 'Reporting Officer':
        return 'bg-amber-900/60 text-amber-300 border border-amber-700/50';
      case 'Reviewing Officer':
        return 'bg-indigo-900/60 text-indigo-300 border border-indigo-700/50';
      case 'Faculty':
      default:
        return 'bg-blue-900/60 text-blue-300 border border-blue-700/50';
    }
  };

  const content = (
    <div
      className={`flex flex-col h-full justify-between bg-[#0F2744] text-slate-300 transition-all duration-300 ${
        isCollapsed ? 'w-16' : 'w-64'
      }`}
    >
      <div className="flex-1 overflow-y-auto">
        {/* Brand Header with Dr. D. Y. Patil College of Engineering Crest */}
        <div
          className={`border-b border-slate-800/80 sticky top-0 bg-[#0F2744] z-10 transition-all ${
            isCollapsed
              ? 'p-2 flex items-center justify-center'
              : 'p-3 flex items-center justify-between'
          }`}
        >
          {isCollapsed ? (
            /* Collapsed State: Crisp Centered Emblem, Completely Visible with No Clipping */
            <div
              className="flex items-center justify-center w-full py-1"
              title="Dr. D. Y. Patil College of Engineering, Akurdi"
            >
              <DypatilLogo className="w-9 h-9" />
            </div>
          ) : (
            /* Expanded State: Emblem with Institution Typography */
            <div className="flex items-center gap-2.5 overflow-hidden">
              <DypatilLogo className="w-9 h-9 shrink-0" />
              <div className="overflow-hidden">
                <div className="font-bold text-white text-xs tracking-tight leading-snug">
                  Dr. D. Y. Patil COE Akurdi
                </div>
              </div>
            </div>
          )}

          {onCloseMobile && !isCollapsed && (
            <button
              onClick={onCloseMobile}
              className="md:hidden text-slate-400 hover:text-white p-1 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Role Access Scope Badge */}
        {!isCollapsed && (
          <div className="px-3 pt-3">
            <div className="px-3 py-1.5 rounded-lg bg-slate-900/60 border border-slate-800 flex items-center justify-between text-[11px]">
              <span className="text-slate-400">Access Role:</span>
              <span
                className={`font-bold px-2 py-0.5 rounded text-[10px] ${getRoleBadgeClasses(
                  currentUserRole
                )}`}
              >
                {currentUserRole === 'Reporting Officer'
                  ? 'HoD / Reporting'
                  : currentUserRole}
              </span>
            </div>
          </div>
        )}

        {/* Navigation List */}
        <nav className="p-2 space-y-1 text-xs">
          {/* Officer Queue Link */}
          {isOfficer && (
            <button
              onClick={() => handleNavClick('queue')}
              title="Review Queue"
              className={`w-full flex items-center ${
                isCollapsed ? 'justify-center p-2.5' : 'justify-between px-3 py-2'
              } rounded-lg font-semibold transition cursor-pointer ${
                currentScreen === 'queue'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Inbox className="w-4 h-4 text-indigo-400 shrink-0" />
                {!isCollapsed && (
                  <span>
                    {currentUserRole === 'Reporting Officer'
                      ? 'HoD Review Queue'
                      : 'Reviewer Queue'}
                  </span>
                )}
              </div>
              {!isCollapsed && (
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-blue-500/30 text-blue-200">
                  Active
                </span>
              )}
            </button>
          )}

          {/* Admin Governance */}
          {currentUserRole === 'Admin' && (
            <button
              onClick={() => handleNavClick('admin')}
              title="Admin Governance"
              className={`w-full flex items-center ${
                isCollapsed ? 'justify-center p-2.5' : 'justify-between px-3 py-2'
              } rounded-lg font-semibold transition cursor-pointer ${
                currentScreen === 'admin'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="w-4 h-4 text-rose-400 shrink-0" />
                {!isCollapsed && <span>Admin Governance</span>}
              </div>
              {!isCollapsed && (
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-rose-500/30 text-rose-200">
                  Admin
                </span>
              )}
            </button>
          )}

          {/* Standard Navigation Items */}
          {navItems.map((item) => {
            const IconComponent = item.icon;
            const isActive = currentScreen === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                title={item.label}
                className={`w-full flex items-center ${
                  isCollapsed ? 'justify-center p-2.5' : 'gap-3 px-3 py-2.5'
                } rounded-lg font-medium transition cursor-pointer ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-sm font-semibold'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <IconComponent className="w-4 h-4 shrink-0" />
                {!isCollapsed && <span>{item.label}</span>}
              </button>
            );
          })}

          {/* Logout Button placed directly at the end of all navigation sections */}
          <div className="pt-2 mt-2 border-t border-slate-800">
            <button
              onClick={onLogout}
              title="Logout"
              className={`w-full flex items-center ${
                isCollapsed ? 'justify-center p-2.5' : 'gap-3 px-3 py-2.5'
              } rounded-lg font-semibold transition cursor-pointer text-rose-300/90 hover:bg-rose-950/40 hover:text-rose-200 border border-transparent hover:border-rose-900/40`}
            >
              <LogOut className="w-4 h-4 shrink-0 text-rose-400" />
              {!isCollapsed && <span>Logout</span>}
            </button>
          </div>
        </nav>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar (Fixed to screen, full height) */}
      <aside
        className={`hidden md:flex flex-col shrink-0 h-full z-30 shadow-lg no-print transition-all duration-300 ${
          isCollapsed ? 'w-16' : 'w-64'
        }`}
      >
        {content}
      </aside>

      {/* Mobile Drawer Overlay */}
      {isMobileOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden no-print">
          <div
            className="fixed inset-0 bg-slate-900/70 backdrop-blur-xs transition-opacity"
            onClick={onCloseMobile}
          />
          <div className="relative flex-1 flex flex-col max-w-xs w-full bg-[#0F2744] shadow-2xl">
            {content}
          </div>
        </div>
      )}
    </>
  );
};
