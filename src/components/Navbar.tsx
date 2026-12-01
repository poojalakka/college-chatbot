import React, { useState, useEffect } from 'react';
import { Sun, Moon, PhoneCall, Sparkles, LogOut, User } from 'lucide-react';
import { UserProfile } from '../services/supabaseClient';

interface NavbarProps {
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
  onOpenEnquiry: () => void;
  userProfile?: UserProfile | null;
  onSignOut?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  darkMode,
  setDarkMode,
  onOpenEnquiry,
  userProfile,
  onSignOut
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  const timeStr = time.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true });

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? 'glass-panel shadow-sm'
          : 'bg-white/70 dark:bg-[#080D18]/70 backdrop-blur-xl border-b border-slate-200/40 dark:border-slate-800/40'
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 h-[60px] flex items-center justify-between gap-4">

        {/* ── Brand ── */}
        <div className="flex items-center gap-3 select-none flex-shrink-0">
          <div className="relative flex-shrink-0">
            <div className="w-9 h-9 rounded-full overflow-hidden ring-2 ring-slate-100 dark:ring-slate-800 shadow-md shadow-blue-900/15">
              <img src="/jgi-logo.png" alt="JGI" className="w-full h-full object-cover scale-125" />
            </div>
            <span className="absolute -bottom-0.5 -right-0.5 flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-50" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500 ring-[1.5px] ring-white dark:ring-[#080D18]" />
            </span>
          </div>

          <div>
            <h1 className="font-black text-[16px] leading-tight tracking-tight">
              <span className="text-slate-900 dark:text-white">JIT </span>
              <span className="text-blue-600 dark:text-blue-400">Davangere</span>
            </h1>
            <p className="text-[10.5px] font-medium text-slate-400 dark:text-slate-500 leading-none tracking-wide">
              Jain Institute of Technology &bull; JGI Group
            </p>
          </div>
        </div>

        {/* ── Centre Info (desktop) ── */}
        <div className="hidden lg:flex items-center gap-1.5">
          <span className="px-2.5 py-1 rounded-full bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 text-[11px] font-bold border border-blue-100 dark:border-blue-900/60 tracking-wide">
            KCET &nbsp;E211
          </span>
          <span className="text-slate-300 dark:text-slate-700 text-xs">·</span>
          <span className="px-2.5 py-1 rounded-full bg-violet-50 dark:bg-violet-950/40 text-violet-700 dark:text-violet-300 text-[11px] font-bold border border-violet-100 dark:border-violet-900/60 tracking-wide">
            COMEDK &nbsp;E183
          </span>
          <span className="text-slate-300 dark:text-slate-700 text-xs">·</span>
          <span className="px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 text-[11px] font-bold border border-emerald-100 dark:border-emerald-900/60 flex items-center gap-1">
            <Sparkles className="w-2.5 h-2.5" />
            AI Active
          </span>
        </div>

        {/* ── Right Controls ── */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <span className="hidden xl:block text-xs font-mono text-slate-400 dark:text-slate-600 mr-1">
            {timeStr}
          </span>

          {userProfile && (
            <div className="hidden sm:flex items-center gap-2 px-2.5 py-1.5 rounded-xl bg-slate-100/80 dark:bg-slate-800/70 border border-slate-200/70 dark:border-slate-700/60 text-xs font-semibold text-slate-700 dark:text-slate-200">
              <User className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
              <span className="max-w-[110px] truncate">{userProfile.full_name}</span>
            </div>
          )}

          {/* Admissions button */}
          <button
            onClick={onOpenEnquiry}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 active:scale-95 text-white text-xs font-bold shadow-md shadow-blue-600/30 hover:shadow-blue-600/40 transition-all duration-150"
          >
            <PhoneCall className="w-3.5 h-3.5" />
            <span className="hidden sm:inline tracking-wide">Admissions Helpline</span>
          </button>

          {/* Theme toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            className="w-9 h-9 flex items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700/70 hover:bg-slate-100 dark:hover:bg-slate-800/80 text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition-all active:scale-90"
          >
            {darkMode
              ? <Sun className="w-[17px] h-[17px] text-amber-400" />
              : <Moon className="w-[17px] h-[17px]" />
            }
          </button>

          {/* Sign Out */}
          {onSignOut && (
            <button
              onClick={onSignOut}
              title="Sign Out"
              aria-label="Sign Out"
              className="w-9 h-9 flex items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700/70 hover:bg-rose-50 dark:hover:bg-rose-950/30 hover:border-rose-200 dark:hover:border-rose-900/50 text-slate-500 dark:text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 transition-all active:scale-90"
            >
              <LogOut className="w-[16px] h-[16px]" />
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
