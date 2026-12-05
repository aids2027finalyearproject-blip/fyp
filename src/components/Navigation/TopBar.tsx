import React from 'react';
import { Menu, Bell, ChevronDown, Megaphone } from 'lucide-react';
import { UserProfile, UserRole } from '../../types';

interface TopBarProps {
  onToggleNavigation: () => void;
  currentUser: UserProfile;
  currentUserRole: UserRole;
  systemUsers: UserProfile[];
  onSwitchUser: (userId: string) => void;
  onShowToast: (msg: string) => void;
  searchTerm: string;
  onSearchChange: (value: string) => void;
  onOpenBulletinBoard: () => void;
  onOpenProfile?: () => void;
  onNavigate?: (screenId: string) => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  onToggleNavigation,
  currentUser,
  currentUserRole,
  systemUsers,
  onSwitchUser,
  onShowToast,
  onOpenBulletinBoard,
  onOpenProfile,
  onNavigate,
}) => {
  return (
    <header className="bg-white border-b border-slate-200 px-4 sm:px-6 py-2.5 flex items-center justify-between sticky top-0 z-20 shadow-xs no-print shrink-0">
      <div className="flex items-center gap-2.5">
        {/* Prominent 3-lines menu option to collapse/expand navigation */}
        <button
          onClick={onToggleNavigation}
          className="p-2 rounded-lg bg-slate-100 hover:bg-blue-50 text-slate-700 hover:text-blue-900 border border-slate-300 hover:border-blue-300 shadow-xs flex items-center justify-center transition cursor-pointer"
          title="Toggle / Collapse Navigation (Menu)"
          aria-label="Toggle navigation menu"
        >
          <Menu className="w-5 h-5 text-slate-800 hover:text-blue-900" />
        </button>

        {/* Quick Faculty & Cadre Dossier Switcher */}
        {systemUsers && systemUsers.length > 0 && (
          <div className="hidden sm:flex items-center gap-1.5 bg-slate-50 border border-slate-200 hover:border-blue-300 rounded-lg px-2.5 py-1 text-xs transition">
            <span className="font-semibold text-slate-500 text-[11px] whitespace-nowrap">Active Dossier:</span>
            <select
              value={currentUser.id}
              onChange={(e) => onSwitchUser(e.target.value)}
              className="bg-transparent font-bold text-blue-950 focus:outline-none cursor-pointer text-xs"
              title="Switch active faculty dossier or role"
            >
              <optgroup label="Faculty Cadres">
                {systemUsers
                  .filter((u) => u.role === 'Faculty')
                  .map((u) => (
                    <option key={u.id} value={u.id}>
                      [{u.cadre || 'Faculty'}] {u.name} — {u.title}
                    </option>
                  ))}
              </optgroup>
              <optgroup label="Institutional Officers & Admin">
                {systemUsers
                  .filter((u) => u.role !== 'Faculty')
                  .map((u) => (
                    <option key={u.id} value={u.id}>
                      [{u.role}] {u.name}
                    </option>
                  ))}
              </optgroup>
            </select>
          </div>
        )}
      </div>

      <div className="flex items-center gap-3">
        {/* Notification Bell leading directly to Bulletin Board (Requirement 2) */}
        <button
          onClick={onOpenBulletinBoard}
          className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-slate-700 hover:bg-blue-50 border border-slate-200 hover:border-blue-300 relative transition cursor-pointer"
          title="Open Bulletin Board & Academic Circulars"
        >
          <div className="relative">
            <Bell className="w-4 h-4 text-blue-700" />
            <span className="w-2 h-2 rounded-full bg-rose-500 absolute -top-0.5 -right-0.5 border border-white animate-pulse" />
          </div>
          <span className="text-xs font-bold text-slate-800 hidden sm:inline">
            Bulletin Board
          </span>
        </button>

        {/* Authenticated User Profile Pill (Clickable to open profile section, enlarged avatar) */}
        <div
          role="button"
          tabIndex={0}
          onClick={() => {
            if (onOpenProfile) {
              onOpenProfile();
            } else if (onNavigate) {
              onNavigate('4');
            }
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              if (onOpenProfile) {
                onOpenProfile();
              } else if (onNavigate) {
                onNavigate('4');
              }
            }
          }}
          title="Click to view and edit Faculty Profile"
          className="flex items-center gap-2.5 bg-slate-50 hover:bg-blue-50/80 border border-slate-200 hover:border-blue-300 rounded-full py-1 pl-1 pr-3.5 shadow-2xs hover:shadow-xs transition-all duration-150 cursor-pointer group focus:outline-none focus:ring-2 focus:ring-blue-500/40"
        >
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-gradient-to-br from-blue-900 to-indigo-800 text-white flex items-center justify-center text-xs sm:text-sm font-black shadow-xs ring-2 ring-white group-hover:ring-blue-400 group-hover:scale-105 transition-all overflow-hidden shrink-0">
            {currentUser.avatarUrl ? (
              <img
                src={currentUser.avatarUrl}
                alt={currentUser.name}
                className="w-full h-full object-cover rounded-full"
              />
            ) : (
              <span>{currentUser.avatarInitials}</span>
            )}
          </div>
          <div className="text-left text-xs leading-tight">
            <span className="font-bold text-slate-800 group-hover:text-blue-900 block text-[12px] sm:text-[13px] transition-colors">
              {currentUser.name}
            </span>
            <span className="text-[10px] text-slate-500 block">
              {currentUserRole === 'Reporting Officer'
                ? 'HoD / Reporting Officer'
                : currentUserRole === 'Reviewing Officer'
                ? 'Reviewing Officer'
                : currentUser.title || currentUserRole}
            </span>
          </div>
        </div>
      </div>
    </header>
  );
};
