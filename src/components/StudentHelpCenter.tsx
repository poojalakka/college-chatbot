import React, { useState } from 'react';
import { 
  HelpCircle, 
  Search, 
  ChevronDown, 
  ChevronUp, 
  BookOpen, 
  Home, 
  GraduationCap, 
  Briefcase, 
  Award, 
  Bus, 
  PhoneCall,
  Sparkles
} from 'lucide-react';
import { FAQS, HOSTEL_DETAILS, JIT_INFO } from '../data/jitData';

interface HelpCenterProps {
  onAskAI: (question: string) => void;
  onOpenEnquiry: () => void;
}

export const StudentHelpCenter: React.FC<HelpCenterProps> = ({ onAskAI, onOpenEnquiry }) => {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);

  const categories = [
    { name: 'All', icon: HelpCircle },
    { name: 'Admissions', icon: GraduationCap },
    { name: 'Placements', icon: Briefcase },
    { name: 'Hostel', icon: Home },
    { name: 'Scholarships', icon: Award },
    { name: 'Academics', icon: BookOpen },
    { name: 'Campus & Transport', icon: Bus },
  ];

  const filteredFaqs = FAQS.filter((faq) => {
    const matchesCategory = selectedCategory === 'All' || faq.category === selectedCategory;
    const matchesSearch = faq.question.toLowerCase().includes(search.toLowerCase()) ||
                          faq.answer.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12 animate-fade-in">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 text-xs font-bold">
          <HelpCircle className="w-3.5 h-3.5" />
          Student Knowledge & Support Center
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
          Frequently Answered Questions
        </h2>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
          Find rapid answers across all college operations or directly query our AI virtual advisor.
        </p>

        {/* Search Bar */}
        <div className="relative max-w-xl mx-auto pt-2">
          <Search className="absolute left-4 top-5 w-5 h-5 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search questions (e.g., KCET code, hostel rooms, fee waiver)..."
            className="w-full pl-12 pr-4 py-3.5 rounded-2xl glass-card border border-slate-300 dark:border-slate-700 bg-white/90 dark:bg-slate-800/90 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-md"
          />
        </div>
      </div>

      {/* Categories Bar */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {categories.map((cat) => {
          const Icon = cat.icon;
          const isSelected = selectedCategory === cat.name;
          return (
            <button
              key={cat.name}
              onClick={() => setSelectedCategory(cat.name)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                isSelected
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-500/25 scale-105'
                  : 'glass-card border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              {cat.name}
            </button>
          );
        })}
      </div>

      {/* Accordion FAQ List */}
      <div className="max-w-4xl mx-auto space-y-3">
        {filteredFaqs.length === 0 ? (
          <div className="text-center py-12 glass-card rounded-3xl p-6">
            <p className="text-sm text-slate-500 dark:text-slate-400">
              No matching answers found for "{search}".
            </p>
            <button
              onClick={() => onAskAI(search)}
              className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 text-white text-xs font-bold"
            >
              <Sparkles className="w-4 h-4" />
              Ask JIT AI Assistant Instead
            </button>
          </div>
        ) : (
          filteredFaqs.map((faq, idx) => {
            const isExpanded = expandedIndex === idx;
            return (
              <div
                key={idx}
                className="glass-card rounded-2xl border border-slate-200/80 dark:border-slate-800 overflow-hidden transition-all shadow-sm"
              >
                <button
                  onClick={() => setExpandedIndex(isExpanded ? null : idx)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-slate-800 dark:text-slate-100 hover:text-blue-600 dark:hover:text-blue-400"
                >
                  <span className="flex items-center gap-3">
                    <span className="w-2 h-2 rounded-full bg-blue-600"></span>
                    {faq.question}
                  </span>
                  {isExpanded ? <ChevronUp className="w-4 h-4 text-slate-400 flex-shrink-0" /> : <ChevronDown className="w-4 h-4 text-slate-400 flex-shrink-0" />}
                </button>

                {isExpanded && (
                  <div className="px-6 pb-5 pt-1 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-100 dark:border-slate-800/80">
                    <div
                      dangerouslySetInnerHTML={{
                        __html: faq.answer.replace(/\*\*([^*]+)\*\*/g, '<strong class="text-blue-600 dark:text-blue-400">$1</strong>')
                      }}
                    />
                    <div className="pt-3 mt-3 flex items-center justify-between border-t border-slate-100 dark:border-slate-800/40">
                      <span className="text-[11px] text-slate-400">Category: {faq.category}</span>
                      <button
                        onClick={() => onAskAI(faq.question)}
                        className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1"
                      >
                        Ask AI for more details &rarr;
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* Hostel & Transport Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        <div className="glass-card rounded-3xl p-6 sm:p-8 border border-slate-200/80 dark:border-slate-800 space-y-4">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-indigo-100 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400">
              <Home className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">Hostel Highlights</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">Boys & Girls separate on-campus hostels</p>
            </div>
          </div>

          <ul className="space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
            {HOSTEL_DETAILS.boysHostel.facilities.slice(0, 5).map((fac, fIdx) => (
              <li key={fIdx} className="flex items-start gap-2">
                <span className="text-emerald-500 font-bold">✓</span>
                <span>{fac}</span>
              </li>
            ))}
          </ul>
          <p className="text-xs font-bold text-slate-700 dark:text-slate-300 pt-2 border-t border-slate-200 dark:border-slate-800">
            Fee Range: {HOSTEL_DETAILS.boysHostel.annualFee}
          </p>
        </div>

        <div className="glass-card rounded-3xl p-6 sm:p-8 border border-slate-200/80 dark:border-slate-800 space-y-4 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-2xl bg-amber-100 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400">
                <Bus className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">Campus Transport Fleet</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">Daily coverage across Davangere & Harihar</p>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Our GPS-tracked bus service operates across 18 routes, picking up students from Vidyānagar, MCC B Block, Nituvalli, Harihar bypass, and Bada Cross.
            </p>
          </div>

          <button
            onClick={onOpenEnquiry}
            className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md active:scale-95 transition-all"
          >
            Request Bus Route & Seat Details
          </button>
        </div>
      </div>
    </div>
  );
};
