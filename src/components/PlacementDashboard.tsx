import React, { useState } from 'react';
import { 
  Briefcase, 
  TrendingUp, 
  Award, 
  Building2, 
  Users, 
  Code, 
  CheckCircle, 
  ExternalLink,
  Sparkles
} from 'lucide-react';
import { PLACEMENT_STATS } from '../data/jitData';

export const PlacementDashboard: React.FC = () => {
  const [filter, setFilter] = useState<'All' | 'Dream' | 'Tier-1' | 'Core'>('All');

  const filteredRecruiters = filter === 'All'
    ? PLACEMENT_STATS.topRecruiters
    : PLACEMENT_STATS.topRecruiters.filter((r) => r.tier === filter);

  const careerRoadmaps = [
    {
      role: 'Full Stack & Cloud Engineer',
      skills: ['React / Next.js', 'Node.js / Express', 'PostgreSQL / MongoDB', 'Docker & AWS', 'System Design'],
      avgCtc: '7.5 - 14 LPA',
      topHiring: 'TCS, Infosys, Cognizant, Mindtree'
    },
    {
      role: 'AI / ML & Data Scientist',
      skills: ['Python', 'PyTorch / TensorFlow', 'Pandas & Scikit-Learn', 'LLM fine-tuning', 'Vector DBs'],
      avgCtc: '8.0 - 18 LPA',
      topHiring: 'Bosch AI, Accenture Applied Intelligence, Capgemini'
    },
    {
      role: 'Embedded Systems & IoT Engineer',
      skills: ['C / Embedded C', 'RTOS', 'ARM Microcontrollers', 'CAN Protocol', 'MATLAB/Simulink'],
      avgCtc: '6.5 - 12 LPA',
      topHiring: 'Bosch, KPIT, Toyota Kirloskar, Schneider'
    },
    {
      role: 'DevOps & Site Reliability Engineer',
      skills: ['Linux Kernel', 'Kubernetes', 'CI/CD Pipelines', 'Terraform', 'Prometheus & Grafana'],
      avgCtc: '7.0 - 15 LPA',
      topHiring: 'Wipro Cloud, TCS Digital, LTIMindtree'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12 animate-fade-in">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 text-xs font-bold">
          <Briefcase className="w-3.5 h-3.5" />
          Industry Placements & Corporate Relations
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
          Where JIT Graduates Build Global Careers
        </h2>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
          With rigorous training from semester 5, our students achieve stellar placements in top multinational tech and core enterprises.
        </p>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <div className="glass-card rounded-3xl p-6 border border-slate-200/80 dark:border-slate-800 space-y-2">
          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">Highest Package</p>
          <p className="text-3xl font-black text-blue-600 dark:text-blue-400">{PLACEMENT_STATS.highestOffer}</p>
          <p className="text-xs text-slate-600 dark:text-slate-400">Campus Placement Drive</p>
        </div>

        <div className="glass-card rounded-3xl p-6 border border-slate-200/80 dark:border-slate-800 space-y-2">
          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">Top 20% Average</p>
          <p className="text-3xl font-black text-emerald-600 dark:text-emerald-400">{PLACEMENT_STATS.topAverage}</p>
          <p className="text-xs text-slate-600 dark:text-slate-400">High-tier engineering roles</p>
        </div>

        <div className="glass-card rounded-3xl p-6 border border-slate-200/80 dark:border-slate-800 space-y-2">
          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">Overall Average</p>
          <p className="text-3xl font-black text-purple-600 dark:text-purple-400">{PLACEMENT_STATS.overallAverage}</p>
          <p className="text-xs text-slate-600 dark:text-slate-400">Across all academic streams</p>
        </div>

        <div className="glass-card rounded-3xl p-6 border border-slate-200/80 dark:border-slate-800 space-y-2">
          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">Total Placement Offers</p>
          <p className="text-3xl font-black text-amber-600 dark:text-amber-400">{PLACEMENT_STATS.offersTotal}</p>
          <p className="text-xs text-slate-600 dark:text-slate-400">140+ Campus Recruiters</p>
        </div>
      </div>

      {/* Recruiter Showcase with Tier Filter */}
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white">Major Campus Recruiters</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">Companies hiring regularly from JIT Davangere</p>
          </div>

          <div className="flex items-center gap-1.5 p-1 rounded-2xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
            {['All', 'Dream', 'Tier-1', 'Core'].map((t) => (
              <button
                key={t}
                onClick={() => setFilter(t as any)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  filter === t
                    ? 'bg-white dark:bg-blue-600 text-blue-600 dark:text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredRecruiters.map((rec, i) => (
            <div
              key={i}
              className="glass-card rounded-2xl p-5 border border-slate-200/80 dark:border-slate-800 flex items-center justify-between hover:shadow-lg transition-all"
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl">{rec.logo}</span>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white text-sm">{rec.name}</h4>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">{rec.avgPackage}</p>
                </div>
              </div>
              <span
                className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                  rec.tier === 'Dream'
                    ? 'bg-purple-100 text-purple-700 dark:bg-purple-950/70 dark:text-purple-300'
                    : rec.tier === 'Tier-1'
                    ? 'bg-blue-100 text-blue-700 dark:bg-blue-950/70 dark:text-blue-300'
                    : 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-300'
                }`}
              >
                {rec.tier}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Career Guidance & Skill Recommendations */}
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400">
            <Sparkles className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white">Career Pathways & In-Demand Skills</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">Recommended technology stacks prioritized in JIT pre-placement bootcamps</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {careerRoadmaps.map((road, idx) => (
            <div
              key={idx}
              className="glass-card rounded-3xl p-6 border border-slate-200/80 dark:border-slate-800 space-y-4 hover:-translate-y-1 transition-all"
            >
              <div className="flex items-center justify-between">
                <h4 className="font-bold text-slate-900 dark:text-white text-base">{road.role}</h4>
                <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-2.5 py-1 rounded-xl">
                  {road.avgCtc}
                </span>
              </div>

              <div>
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">Key Skills Recommended:</p>
                <div className="flex flex-wrap gap-1.5">
                  {road.skills.map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      className="px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200/60 dark:border-slate-700"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-2 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400">
                <span className="font-semibold text-slate-800 dark:text-slate-200">Companies Hiring:</span> {road.topHiring}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
