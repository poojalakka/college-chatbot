import React from 'react';
import { GraduationCap, PhoneCall, Mail, MapPin, Globe, Shield, Heart } from 'lucide-react';
import { JIT_INFO } from '../data/jitData';

interface FooterProps {
  onSelectTab: (tab: string) => void;
  onOpenEnquiry: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectTab, onOpenEnquiry }) => {
  return (
    <footer className="mt-20 border-t border-slate-200/80 dark:border-slate-800 bg-white/70 dark:bg-slate-950/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-blue-600 text-white flex items-center justify-center shadow-md">
                <GraduationCap className="w-5 h-5" />
              </div>
              <span className="font-extrabold text-lg text-slate-900 dark:text-white">
                JIT Davangere
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Jain Institute of Technology is affiliated to Visvesvaraya Technological University (VTU), Belagavi, and approved by AICTE, New Delhi.
            </p>
            <div className="text-xs font-semibold text-slate-700 dark:text-slate-300">
              <p>KCET College Code: <strong className="text-blue-600">E211</strong></p>
              <p>COMEDK College Code: <strong className="text-blue-600">E183</strong></p>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white">Platform Modules</h4>
            <ul className="space-y-2 text-xs font-medium text-slate-600 dark:text-slate-400">
              <li>
                <button onClick={() => onSelectTab('chat')} className="hover:text-blue-600 transition-colors">
                  AI Virtual Assistant
                </button>
              </li>
              <li>
                <button onClick={() => onSelectTab('admissions')} className="hover:text-blue-600 transition-colors">
                  Admission Roadmap & Eligibility
                </button>
              </li>
              <li>
                <button onClick={() => onSelectTab('placements')} className="hover:text-blue-600 transition-colors">
                  Placement Statistics & Recruiters
                </button>
              </li>
              <li>
                <button onClick={() => onSelectTab('help')} className="hover:text-blue-600 transition-colors">
                  Student Help Center & FAQs
                </button>
              </li>
              <li>
                <button onClick={() => onSelectTab('analytics')} className="hover:text-blue-600 transition-colors">
                  Admission Telemetry
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white">Admissions Desk</h4>
            <div className="space-y-2 text-xs text-slate-600 dark:text-slate-400">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                <span>Near Veereshwara Punyashrama, Bada Cross, Avaragere Village, Davanagere – 577003, Karnataka</span>
              </p>
              <p className="flex items-center gap-2">
                <PhoneCall className="w-4 h-4 text-blue-600 flex-shrink-0" />
                <span>+91 86184 17475 / +91 8192-297002</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-blue-600 flex-shrink-0" />
                <span>info@jitd.in / principal4jd@gmail.com</span>
              </p>
            </div>
          </div>

          {/* Direct CTA */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white">Admissions Open 2025–26</h4>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Apply online for KCET, COMEDK, and direct Management Quota counseling.
            </p>
            <button
              onClick={onOpenEnquiry}
              className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md shadow-blue-500/20 active:scale-95 transition-all"
            >
              Start Admission Registration
            </button>
          </div>
        </div>

        <div className="pt-8 mt-8 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 dark:text-slate-400 gap-4">
          <p>© {new Date().getFullYear()} Jain Institute of Technology (JIT), Davangere. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              Engineered with <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" /> for JIT Students
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
