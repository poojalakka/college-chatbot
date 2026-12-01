import React, { useState } from 'react';
import { 
  BarChart3, 
  MessageSquare, 
  Users, 
  TrendingUp, 
  Clock, 
  Sparkles, 
  PhoneCall,
  Search,
  CheckCircle,
  Shield
} from 'lucide-react';
import { dbStore } from '../services/supabaseClient';

export const AnalyticsDashboard: React.FC = () => {
  const [analytics] = useState(() => dbStore.getAnalytics());
  const [enquiries, setEnquiries] = useState(() => dbStore.getEnquiries());
  const [searchTerm, setSearchTerm] = useState('');

  const filteredEnquiries = enquiries.filter(
    (e) =>
      e.student_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      e.course_interest.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12 animate-fade-in">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-100 dark:bg-purple-900/40 text-purple-700 dark:text-purple-300 text-xs font-bold">
          <BarChart3 className="w-3.5 h-3.5" />
          Administrative Intelligence & Telemetry
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
          Real-time Admission & Engagement Analytics
        </h2>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
          Live statistics on queries, student inquiries, course popularity, and admission intent.
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <div className="glass-card rounded-3xl p-6 border border-slate-200/80 dark:border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-blue-600 dark:text-blue-400">
            <MessageSquare className="w-5 h-5" />
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-100 dark:bg-blue-900/40">
              +{analytics.todayChats} Today
            </span>
          </div>
          <p className="text-3xl font-black text-slate-900 dark:text-white">
            {analytics.totalChats.toLocaleString()}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400">Total Conversations Processed</p>
        </div>

        <div className="glass-card rounded-3xl p-6 border border-slate-200/80 dark:border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-emerald-600 dark:text-emerald-400">
            <PhoneCall className="w-5 h-5" />
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950/60">
              Active Pipeline
            </span>
          </div>
          <p className="text-3xl font-black text-slate-900 dark:text-white">
            {enquiries.length}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400">Admission Applications Logged</p>
        </div>

        <div className="glass-card rounded-3xl p-6 border border-slate-200/80 dark:border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-purple-600 dark:text-purple-400">
            <Users className="w-5 h-5" />
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-purple-100 dark:bg-purple-900/40">
              Online
            </span>
          </div>
          <p className="text-3xl font-black text-slate-900 dark:text-white">
            {analytics.todayVisitors}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400">Daily Unique Visitors</p>
        </div>

        <div className="glass-card rounded-3xl p-6 border border-slate-200/80 dark:border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-amber-600 dark:text-amber-400">
            <TrendingUp className="w-5 h-5" />
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 dark:bg-amber-950/60">
              98.4%
            </span>
          </div>
          <p className="text-3xl font-black text-slate-900 dark:text-white">
            4.9 / 5
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400">AI Accuracy & User Satisfaction</p>
        </div>
      </div>

      {/* Two Columns: Course Demand Breakdown + Popular Questions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Course Demand Breakdown */}
        <div className="glass-card rounded-3xl p-6 sm:p-8 border border-slate-200/80 dark:border-slate-800 space-y-6">
          <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-blue-600" />
            Course Demand & Student Interest Distribution
          </h3>
          <div className="space-y-4">
            {analytics.courseDemand.map((c: any, idx: number) => (
              <div key={idx} className="space-y-1.5">
                <div className="flex justify-between text-xs font-bold text-slate-700 dark:text-slate-300">
                  <span>{c.name}</span>
                  <span className="text-blue-600 dark:text-blue-400">{c.value}%</span>
                </div>
                <div className="w-full h-3 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-1000"
                    style={{ width: `${c.value}%`, backgroundColor: c.color }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Most Asked Queries */}
        <div className="glass-card rounded-3xl p-6 sm:p-8 border border-slate-200/80 dark:border-slate-800 space-y-6">
          <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-purple-600" />
            Most Frequent Student Inquiries
          </h3>
          <div className="space-y-3">
            {analytics.popularQuestions.map((q: any, idx: number) => (
              <div
                key={idx}
                className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60"
              >
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white text-xs sm:text-sm">{q.query}</h4>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">{q.category}</span>
                </div>
                <span className="text-xs font-bold px-2.5 py-1 rounded-xl bg-blue-100 text-blue-700 dark:bg-blue-900/60 dark:text-blue-300">
                  {q.count} hits
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Live Admission Enquiries Table */}
      <div className="glass-card rounded-3xl p-6 sm:p-8 border border-slate-200/80 dark:border-slate-800 space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">Recent Admission Enquiries</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">Captured through AI assistant and quick enquiry forms</p>
          </div>
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Filter applicant..."
              className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs text-slate-900 dark:text-white"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-400 uppercase text-[11px] font-bold">
                <th className="pb-3">Applicant</th>
                <th className="pb-3">Contact</th>
                <th className="pb-3">Branch Selected</th>
                <th className="pb-3">Quota</th>
                <th className="pb-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
              {filteredEnquiries.map((enq) => (
                <tr key={enq.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                  <td className="py-3.5 font-bold text-slate-900 dark:text-white">{enq.student_name}</td>
                  <td className="py-3.5 text-slate-600 dark:text-slate-400">
                    <div>{enq.phone}</div>
                    <div className="text-[11px] text-slate-400">{enq.email}</div>
                  </td>
                  <td className="py-3.5 text-slate-700 dark:text-slate-300">{enq.course_interest}</td>
                  <td className="py-3.5">
                    <span className="px-2 py-0.5 rounded-md text-[11px] font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                      {enq.quota}
                    </span>
                  </td>
                  <td className="py-3.5">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                      <CheckCircle className="w-3 h-3" />
                      {enq.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
