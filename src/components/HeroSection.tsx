import React from 'react';
import { 
  Sparkles, 
  ArrowRight, 
  Award, 
  Building2, 
  TrendingUp, 
  ShieldCheck,
  CheckCircle2,
  Users
} from 'lucide-react';
import { JIT_INFO, PLACEMENT_STATS } from '../data/jitData';

interface HeroSectionProps {
  onStartChat: () => void;
  onExploreAdmissions: () => void;
  onSelectPrompt: (prompt: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onStartChat,
  onExploreAdmissions,
  onSelectPrompt
}) => {
  const quickPills = [
    "KCET Code E211",
    "Highest 9.0 LPA",
    "92% Placements",
    "NAAC Accredited",
    "Hostel Facilities"
  ];

  return (
    <section className="relative overflow-hidden pt-8 pb-16 sm:py-20 glow-mesh">
      {/* Decorative gradient orbs */}
      <div className="absolute top-1/4 -left-32 w-80 h-80 bg-blue-500/20 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-10 -right-32 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto space-y-6">
          {/* Top Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-card border border-blue-500/30 text-blue-700 dark:text-blue-300 text-xs font-bold tracking-wide shadow-sm animate-pulse-slow">
            <Sparkles className="w-3.5 h-3.5 text-blue-500" />
            <span>AI-Powered Virtual Admissions Guide 2025–26</span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.15]">
            Shape Your Engineering Journey at{' '}
            <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
              JIT Davangere
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 font-normal leading-relaxed max-w-2xl mx-auto">
            Get instant, human-like AI guidance on admissions, KCET/COMEDK cutoffs, courses, hostel living, and top placements with packages up to{' '}
            <span className="font-bold text-slate-900 dark:text-white underline decoration-blue-500 decoration-2">
              {PLACEMENT_STATS.highestOffer}
            </span>.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
            <button
              onClick={onStartChat}
              className="flex items-center gap-2.5 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 hover:from-blue-700 hover:to-indigo-800 text-white font-bold text-sm shadow-xl shadow-blue-500/25 active:scale-95 transition-all"
            >
              <Sparkles className="w-4 h-4" />
              Ask AI Assistant Now
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={onExploreAdmissions}
              className="flex items-center gap-2 px-6 py-3.5 rounded-2xl glass-card border border-slate-300/80 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 font-bold text-sm text-slate-800 dark:text-slate-200 transition-all"
            >
              Explore Admission Guide
            </button>
          </div>

          {/* Fast clickable pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-4">
            {quickPills.map((pill, idx) => (
              <button
                key={idx}
                onClick={() => onSelectPrompt(`Tell me details about ${pill}`)}
                className="px-3 py-1 rounded-lg text-xs font-semibold bg-white/60 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80 text-slate-600 dark:text-slate-300 hover:border-blue-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              >
                {pill}
              </button>
            ))}
          </div>
        </div>

        {/* 4 Interactive Key Metric Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mt-14">
          <div className="glass-card rounded-2xl p-5 border border-slate-200/70 dark:border-slate-800 flex items-center gap-4 hover:-translate-y-1 transition-transform">
            <div className="p-3 rounded-xl bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400">
              <TrendingUp className="w-6 h-6" />
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                {JIT_INFO.stats.highestPackage}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold">Highest Package (Campus Drive)</p>
            </div>
          </div>

          <div className="glass-card rounded-2xl p-5 border border-slate-200/70 dark:border-slate-800 flex items-center gap-4 hover:-translate-y-1 transition-transform">
            <div className="p-3 rounded-xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                {JIT_INFO.stats.placementPercentage}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold">Placement Rate</p>
            </div>
          </div>

          <div className="glass-card rounded-2xl p-5 border border-slate-200/70 dark:border-slate-800 flex items-center gap-4 hover:-translate-y-1 transition-transform">
            <div className="p-3 rounded-xl bg-purple-100 dark:bg-purple-900/40 text-purple-600 dark:text-purple-400">
              <Building2 className="w-6 h-6" />
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                {JIT_INFO.stats.recruitersCount}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold">Annual Recruiters</p>
            </div>
          </div>

          <div className="glass-card rounded-2xl p-5 border border-slate-200/70 dark:border-slate-800 flex items-center gap-4 hover:-translate-y-1 transition-transform">
            <div className="p-3 rounded-xl bg-amber-100 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                KCET: E211
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold">VTU Affiliated & NAAC</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
