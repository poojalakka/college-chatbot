import React, { useState } from 'react';
import { 
  Compass, 
  CheckCircle, 
  Calculator, 
  FileText, 
  Award, 
  Calendar, 
  Building,
  ArrowRight,
  ShieldAlert,
  Percent
} from 'lucide-react';
import { COURSES, SCHOLARSHIPS } from '../data/jitData';

interface AdmissionAssistantProps {
  onOpenEnquiry: () => void;
}

export const AdmissionAssistant: React.FC<AdmissionAssistantProps> = ({ onOpenEnquiry }) => {
  // Eligibility Checker State
  const [boardMarks, setBoardMarks] = useState<number>(75);
  const [pcmPercentage, setPcmPercentage] = useState<number>(70);
  const [category, setCategory] = useState<'General' | 'Reserved'>('General');
  const [eligibilityResult, setEligibilityResult] = useState<{ eligible: boolean; note: string } | null>(null);

  // Fee Calculator State
  const [selectedCourse, setSelectedCourse] = useState(COURSES[0].id);
  const [selectedQuota, setSelectedQuota] = useState<'govt' | 'comedk' | 'mgmt'>('govt');
  const [needHostel, setNeedHostel] = useState(true);
  const [hasMeritScholarship, setHasMeritScholarship] = useState(false);

  const checkEligibility = (e: React.FormEvent) => {
    e.preventDefault();
    const threshold = category === 'General' ? 45 : 40;
    if (pcmPercentage >= threshold) {
      setEligibilityResult({
        eligible: true,
        note: `Congratulations! With ${pcmPercentage}% in PCM, you meet VTU & AICTE eligibility requirements for B.E. admissions at JIT Davangere.`
      });
    } else {
      setEligibilityResult({
        eligible: false,
        note: `Requirement not met. You require at least ${threshold}% in Physics & Mathematics aggregate for ${category} category.`
      });
    }
  };

  // Calculate Fee
  const currentCourse = COURSES.find((c) => c.id === selectedCourse) || COURSES[0];
  const rawTuition = selectedQuota === 'govt' ? 96574 : selectedQuota === 'comedk' ? 185000 : 210000;
  const hostelFee = needHostel ? 72000 : 0;
  const discount = hasMeritScholarship ? rawTuition * 0.2 : 0;
  const totalEstimated = rawTuition + hostelFee - discount;

  const steps = [
    {
      num: '01',
      title: 'Entrance Examination',
      desc: 'Appear for KCET (Karnataka CET - Code E211) or COMEDK UGET (Code E183) or register directly for Management Quota.',
      badge: 'Step 1'
    },
    {
      num: '02',
      title: 'KEA / COMEDK Option Entry',
      desc: 'During counseling rounds, prioritize Jain Institute of Technology (College Code: E211) for your preferred branches.',
      badge: 'Step 2'
    },
    {
      num: '03',
      title: 'Seat Allotment & Document Verification',
      desc: 'Download allotment letter from KEA portal and verify 10th, 12th marks cards, study certificates & income certs.',
      badge: 'Step 3'
    },
    {
      num: '04',
      title: 'Campus Reporting & Orientation',
      desc: 'Visit JIT Davangere campus admissions office with original documents, complete fee formalities, and book hostel room.',
      badge: 'Step 4'
    }
  ];

  const documents = [
    "10th Standard / SSLC Original Marks Card",
    "12th / 2nd PUC Original Marks Card",
    "KEA / KCET or COMEDK Allotment Order",
    "Transfer Certificate (TC) & Conduct Certificate",
    "7 Years Study Certificate (countersigned by BEO/DDPU)",
    "Caste / Income / Hyderabad-Karnataka (371J) Certificate (if applicable)",
    "Aadhaar Card copy & 6 Passport size photographs",
    "Migration Certificate (for Non-Karnataka board students)"
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12 animate-fade-in">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 text-xs font-bold">
          <Compass className="w-3.5 h-3.5" />
          Admissions 2025–2026 Portal
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
          Comprehensive Admission Roadmap & Tools
        </h2>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
          Everything you need to secure your seat at Jain Institute of Technology: check eligibility, calculate fees, review documents, and apply.
        </p>
      </div>

      {/* Grid: Eligibility Checker + Fee Calculator */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* 1. Eligibility Checker */}
        <div className="glass-card rounded-3xl p-6 sm:p-8 border border-slate-200/80 dark:border-slate-800 shadow-xl bg-white/90 dark:bg-slate-900/90">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 rounded-2xl bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400">
              <CheckCircle className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">Instant Eligibility Checker</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">VTU & AICTE criteria verification</p>
            </div>
          </div>

          <form onSubmit={checkEligibility} className="space-y-4">
            <div>
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1 block">
                Category
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setCategory('General')}
                  className={`py-2.5 rounded-xl text-xs font-bold border transition-all ${
                    category === 'General'
                      ? 'border-blue-600 bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400'
                      : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'
                  }`}
                >
                  General Merit (45% req.)
                </button>
                <button
                  type="button"
                  onClick={() => setCategory('Reserved')}
                  className={`py-2.5 rounded-xl text-xs font-bold border transition-all ${
                    category === 'Reserved'
                      ? 'border-blue-600 bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400'
                      : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'
                  }`}
                >
                  SC / ST / OBC (40% req.)
                </button>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                <span>PCM Aggregate Percentage</span>
                <span className="text-blue-600 dark:text-blue-400">{pcmPercentage}%</span>
              </div>
              <input
                type="range"
                min="35"
                max="100"
                value={pcmPercentage}
                onChange={(e) => setPcmPercentage(Number(e.target.value))}
                className="w-full accent-blue-600 cursor-pointer"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-md shadow-blue-500/20 active:scale-95 transition-all"
            >
              Verify Eligibility
            </button>

            {eligibilityResult && (
              <div
                className={`p-4 rounded-2xl border text-xs sm:text-sm font-medium leading-relaxed ${
                  eligibilityResult.eligible
                    ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200'
                    : 'bg-rose-50 dark:bg-rose-950/40 border-rose-300 dark:border-rose-800 text-rose-800 dark:text-rose-200'
                }`}
              >
                {eligibilityResult.note}
              </div>
            )}
          </form>
        </div>

        {/* 2. Interactive Fee Calculator */}
        <div className="glass-card rounded-3xl p-6 sm:p-8 border border-slate-200/80 dark:border-slate-800 shadow-xl bg-white/90 dark:bg-slate-900/90">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 rounded-2xl bg-amber-100 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400">
              <Calculator className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">Smart Fee Estimator</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">Approximate first year academic & living cost</p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1 block">
                Select Branch
              </label>
              <select
                value={selectedCourse}
                onChange={(e) => setSelectedCourse(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm text-slate-900 dark:text-white"
              >
                {COURSES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.shortCode} - {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1 block">
                Admission Quota
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'govt', label: 'KCET' },
                  { id: 'comedk', label: 'COMEDK' },
                  { id: 'mgmt', label: 'Management' }
                ].map((q) => (
                  <button
                    key={q.id}
                    onClick={() => setSelectedQuota(q.id as any)}
                    className={`py-2 rounded-xl text-xs font-bold border transition-all ${
                      selectedQuota === q.id
                        ? 'border-blue-600 bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400'
                        : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    {q.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between pt-2">
              <label className="flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={needHostel}
                  onChange={(e) => setNeedHostel(e.target.checked)}
                  className="rounded text-blue-600 focus:ring-blue-500 w-4 h-4"
                />
                Include Hostel & Mess (~₹72,000/yr)
              </label>

              <label className="flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={hasMeritScholarship}
                  onChange={(e) => setHasMeritScholarship(e.target.checked)}
                  className="rounded text-blue-600 focus:ring-blue-500 w-4 h-4"
                />
                Merit Concession (20%)
              </label>
            </div>

            {/* Total display box */}
            <div className="p-4 rounded-2xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 flex items-center justify-between">
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">Estimated Total 1st Year:</p>
                <p className="text-2xl font-black text-blue-600 dark:text-blue-400">
                  ₹{totalEstimated.toLocaleString('en-IN')}
                </p>
              </div>
              <button
                onClick={onOpenEnquiry}
                className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow"
              >
                Book Counseling
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 4-Step Admission Roadmap */}
      <div className="space-y-6">
        <h3 className="text-2xl font-bold text-slate-900 dark:text-white text-center">
          Step-by-Step Admission Procedure
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((st) => (
            <div
              key={st.num}
              className="glass-card rounded-3xl p-6 border border-slate-200/80 dark:border-slate-800 space-y-3 relative hover:-translate-y-1 transition-all"
            >
              <span className="text-3xl font-black text-blue-600/30 dark:text-blue-400/20 absolute top-5 right-6">
                {st.num}
              </span>
              <span className="inline-block px-3 py-1 rounded-full text-[10px] font-bold bg-blue-100 text-blue-700 dark:bg-blue-900/60 dark:text-blue-300">
                {st.badge}
              </span>
              <h4 className="font-bold text-slate-900 dark:text-white text-base">{st.title}</h4>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{st.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Required Documents Checklist */}
      <div className="glass-card rounded-3xl p-6 sm:p-8 border border-slate-200/80 dark:border-slate-800 space-y-6">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-purple-100 dark:bg-purple-900/40 text-purple-600 dark:text-purple-400">
            <FileText className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">Required Documents for Verification</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">Prepare these original documents along with 3 sets of self-attested photocopies</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {documents.map((doc, idx) => (
            <div
              key={idx}
              className="flex items-center gap-3 p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/60 dark:border-slate-700/60 text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-200"
            >
              <CheckCircle className="w-4 h-4 text-emerald-500 flex-shrink-0" />
              <span>{doc}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Scholarships Section */}
      <div className="space-y-6">
        <h3 className="text-2xl font-bold text-slate-900 dark:text-white text-center">
          Scholarships & Financial Aid Programs
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SCHOLARSHIPS.map((sc, i) => (
            <div
              key={i}
              className="glass-card rounded-3xl p-6 border border-slate-200/80 dark:border-slate-800 space-y-3 flex flex-col justify-between"
            >
              <div className="space-y-2">
                <span className="inline-block px-3 py-1 rounded-full text-[10px] font-bold bg-amber-100 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300">
                  {sc.type}
                </span>
                <h4 className="font-bold text-slate-900 dark:text-white text-base">{sc.name}</h4>
                <p className="text-xs text-slate-600 dark:text-slate-300">
                  <span className="font-semibold text-slate-900 dark:text-white">Eligibility:</span> {sc.eligibility}
                </p>
              </div>
              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 text-xs font-semibold text-blue-600 dark:text-blue-400">
                Benefit: {sc.benefit}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
