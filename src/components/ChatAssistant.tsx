import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  Send, Mic, MicOff, Volume2, VolumeX, Copy, Check,
  Download, Trash2, ThumbsUp, ThumbsDown, User, ArrowDown,
  Users, Briefcase, Home, Calculator, X, Bus, Award,
  FileText, CheckCircle2, Menu, Plus,
  Sparkles, GraduationCap, ChevronRight, MessageSquare, Star
} from 'lucide-react';
import { jsPDF } from 'jspdf';
import { ChatMessage, sendChatMessage } from '../services/geminiService';
import { dbStore, StoredChatSession, StudentReview } from '../services/supabaseClient';
import { COURSES, PLACEMENT_STATS, SCHOLARSHIPS } from '../data/jitData';

/* ═══════════════════════════════════════════════════════
   MARKDOWN RENDERER
═══════════════════════════════════════════════════════ */
function renderMarkdown(text: string, isUser: boolean): React.ReactElement[] {
  const lines = text.split('\n');
  const out: React.ReactElement[] = [];

  const inlineHTML = (s: string) =>
    s
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      .replace(/\*([^*]+)\*/g, '<em>$1</em>')
      .replace(
        /`([^`]+)`/g,
        `<code style="font-family:JetBrains Mono,monospace;font-size:0.78em;padding:1px 5px;border-radius:4px;background:${isUser ? 'rgba(255,255,255,.18)' : 'rgba(37,99,235,.1)'};color:${isUser ? '#fff' : '#1d4ed8'}">$1</code>`
      )
      .replace(
        /\[([^\]]+)\]\(([^)]+)\)/g,
        '<a href="$2" target="_blank" rel="noopener" style="color:#3b82f6;text-decoration:underline;text-underline-offset:2px">$1</a>'
      );

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (!line.trim()) { out.push(<div key={i} className="h-1.5" />); continue; }

    if (line.startsWith('#### ')) {
      out.push(
        <h4 key={i}
          className={`font-bold text-sm mt-3 mb-0.5 ${isUser ? 'text-blue-100' : 'text-slate-800 dark:text-slate-100'}`}
          dangerouslySetInnerHTML={{ __html: inlineHTML(line.slice(5)) }}
        />
      );
    } else if (line.startsWith('### ')) {
      out.push(
        <h3 key={i}
          className={`font-black text-[15px] mt-3 mb-1 tracking-tight ${isUser ? 'text-white' : 'text-blue-600 dark:text-blue-400'}`}
          dangerouslySetInnerHTML={{ __html: inlineHTML(line.slice(4)) }}
        />
      );
    } else if (line.match(/^[•\-\*]\s/)) {
      out.push(
        <div key={i} className="flex gap-2.5 items-baseline my-0.5 ml-0.5">
          <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 mt-1.5 ${isUser ? 'bg-blue-200' : 'bg-blue-500'}`} />
          <span className="leading-relaxed" dangerouslySetInnerHTML={{ __html: inlineHTML(line.replace(/^[•\-\*]\s/, '')) }} />
        </div>
      );
    } else if (/^\d+\.\s/.test(line)) {
      const num = line.match(/^(\d+)\./)?.[1];
      out.push(
        <div key={i} className="flex gap-2.5 items-baseline my-0.5">
          <span className={`flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center text-[11px] font-black mt-0.5 ${isUser ? 'bg-white/20 text-white' : 'bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300'}`}>{num}</span>
          <span className="leading-relaxed" dangerouslySetInnerHTML={{ __html: inlineHTML(line.replace(/^\d+\.\s/, '')) }} />
        </div>
      );
    } else {
      out.push(
        <p key={i} className="leading-relaxed" dangerouslySetInnerHTML={{ __html: inlineHTML(line) }} />
      );
    }
  }
  return out;
}

/* ═══════════════════════════════════════════════════════
   MAIN COMPONENT
═══════════════════════════════════════════════════════ */
interface ChatAssistantProps {
  userId?: string;
  userName?: string;
}

const createWelcomeMessage = (userName?: string): ChatMessage => ({
  id: crypto.randomUUID(),
  sender: 'bot',
  text: `### 👋 Welcome${userName ? `, ${userName}` : ''} to JIT Assistant!\n\nI'm the official AI guide for **Jain Institute of Technology (JIT), Davangere**. Ask me anything!\n\n**What I can help with:**\n• Admissions via KCET **(E211)** & COMEDK **(E183)**\n• Branch cutoffs, eligibility & seat availability\n• Fee structure, scholarships & hostel details\n• Placements — Highest **₹9.0 LPA** (Campus Drive), 60+ companies\n• Faculty, campus life & general questions\n\nUse the **sidebar tools** for instant data, or just type below:`,
  timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
  suggestions: [
    'What are the KCET cutoffs for CSE?',
    'How to apply for admission?',
    'Tell me about placement packages',
    'What is the hostel fee with food?'
  ]
});

export const ChatAssistant: React.FC<ChatAssistantProps> = ({ userId, userName }) => {
  /* ── State ── */
  const [sessionId, setSessionId] = useState<string>(() => 'session_' + Date.now());
  const [recentSessions, setRecentSessions] = useState<StoredChatSession[]>([]);
  const [messages, setMessages] = useState<ChatMessage[]>(() => [createWelcomeMessage(userName)]);

  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [isListening, setIsListening] = useState(false);
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [showScrollBtn, setShowScrollBtn] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeModal, setActiveModal] = useState<
    'eligibility'|'cutoffs'|'feeCalc'|'placements'|'faculty'|'hostel'|'transport'|'scholarships'|'docs'|'reviews'|null
  >(null);

  /* reviews */
  const [reviews, setReviews] = useState<StudentReview[]>([]);
  const [reviewBranch, setReviewBranch] = useState('CSE');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [reviewSubmitting, setReviewSubmitting] = useState(false);

  /* calculators */
  const [pcm, setPcm] = useState(65);
  const [category, setCategory] = useState<'General'|'Reserved'>('General');
  const [exam, setExam] = useState<'KCET'|'COMEDK'>('KCET');
  const [rank, setRank] = useState(35000);
  const [report, setReport] = useState<{ok:boolean;msg:string;branches:{name:string;chance:'High'|'Moderate'|'Competitive'}[]}|null>(null);
  const [quota, setQuota] = useState<'KCET'|'COMEDK'|'Management'>('KCET');
  const [hostelFee, setHostelFee] = useState(true);
  const [cutoffExam, setCutoffExam] = useState<'KCET'|'COMEDK'>('KCET');

  /* refs */
  const endRef      = useRef<HTMLDivElement>(null);
  const scrollRef   = useRef<HTMLDivElement>(null);
  const inputRef    = useRef<HTMLInputElement>(null);

  /* scroll */
  const scrollToBottom = useCallback((smooth = true) =>
    endRef.current?.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto' }), []);

  useEffect(() => { scrollToBottom(); }, [messages, isTyping, scrollToBottom]);

  useEffect(() => {
    if (!userId) return;
    dbStore.loadUserChatSessions(userId).then(setRecentSessions);
  }, [userId]);

  useEffect(() => {
    dbStore.getReviews().then(setReviews);
  }, []);

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewComment.trim() || reviewSubmitting) return;
    setReviewSubmitting(true);
    try {
      const saved = await dbStore.saveReview(
        {
          reviewer_name: userName || 'JIT Student',
          branch: reviewBranch,
          rating: reviewRating,
          comment: reviewComment.trim()
        },
        userId
      );
      setReviews((prev) => [saved, ...prev]);
      setReviewComment('');
      setReviewRating(5);
    } finally {
      setReviewSubmitting(false);
    }
  };

  const handleLoadSession = async (sid: string) => {
    const loaded = await dbStore.loadSessionMessages(sid);
    if (loaded.length > 0) {
      setSessionId(sid);
      setMessages(loaded);
      setActiveModal(null);
    }
  };

  const onScroll = () => {
    if (!scrollRef.current) return;
    const { scrollTop, scrollHeight, clientHeight } = scrollRef.current;
    setShowScrollBtn(scrollHeight - scrollTop - clientHeight > 170);
  };

  /* voice input */
  const toggleMic = () => {
    const SR = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SR) { alert('Voice input requires Chrome or Edge.'); return; }
    if (isListening) { setIsListening(false); return; }
    const r = new SR();
    r.lang = 'en-IN'; r.continuous = false; r.interimResults = false;
    r.onstart = () => setIsListening(true);
    r.onend   = () => setIsListening(false);
    r.onerror = () => setIsListening(false);
    r.onresult = (e: any) => {
      const t = e.results[0][0].transcript;
      if (t) handleSend(t);
    };
    r.start();
  };

  /* TTS */
  const toggleTTS = (id: string, text: string) => {
    if (!('speechSynthesis' in window)) return;
    if (speakingId === id) { window.speechSynthesis.cancel(); setSpeakingId(null); return; }
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text.replace(/[*#_`]/g,'').replace(/\[([^\]]+)\]\([^)]+\)/g,'$1'));
    u.lang = 'en-IN'; u.rate = 1.0;
    u.onend = () => setSpeakingId(null);
    u.onerror = () => setSpeakingId(null);
    setSpeakingId(id);
    window.speechSynthesis.speak(u);
  };

  /* send */
  const handleSend = async (textOverride?: string) => {
    const text = (textOverride || input).trim();
    if (!text || isTyping) return;
    setInput('');
    setActiveModal(null);

    const userMsg: ChatMessage = {
      id: crypto.randomUUID(), sender: 'user', text,
      timestamp: new Date().toLocaleTimeString([], { hour:'2-digit', minute:'2-digit' })
    };
    const history = [...messages, userMsg];
    setMessages(history);
    setIsTyping(true);
    dbStore.incrementChatCount();
    dbStore.saveChatMessage(sessionId, userId, userMsg);

    try {
      const res = await sendChatMessage(history, text);
      const botMsg: ChatMessage = {
        id: crypto.randomUUID(), sender: 'bot', text: res.text,
        timestamp: new Date().toLocaleTimeString([], { hour:'2-digit', minute:'2-digit' }),
        suggestions: res.suggestions
      };
      const final = [...history, botMsg];
      setMessages(final);
      await dbStore.saveChatMessage(sessionId, userId, botMsg);
      await dbStore.saveChatSession(final, sessionId, userId);
      if (userId) {
        dbStore.loadUserChatSessions(userId).then(setRecentSessions);
      }
    } catch {
      const errMsg: ChatMessage = {
        id: crypto.randomUUID(), sender: 'bot',
        text: 'I had a brief connection issue. Please try again or contact JIT at **info@jitd.in**.',
        timestamp: new Date().toLocaleTimeString([], { hour:'2-digit', minute:'2-digit' })
      };
      setMessages(p => [...p, errMsg]);
    } finally {
      setIsTyping(false);
      setTimeout(() => inputRef.current?.focus(), 80);
    }
  };

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id); setTimeout(() => setCopiedId(null), 2000);
  };

  const handleReact = (id: string, type: 'like'|'dislike') => {
    setMessages(p => p.map(m => {
      if (m.id !== id) return m;
      const next = m.reaction === type ? null : type;
      dbStore.updateMessageReaction(id, next);
      return { ...m, reaction: next };
    }));
  };

  const handleClear = () => {
    if (!confirm('Start a fresh conversation?')) return;
    window.speechSynthesis?.cancel(); setSpeakingId(null);
    setSessionId('session_' + Date.now());
    setMessages([createWelcomeMessage(userName)]);
  };

  const handlePDF = () => {
    try {
      const doc = new jsPDF();
      doc.setFontSize(16); doc.setTextColor(30,64,175);
      doc.text('Jain Institute of Technology, Davangere', 14, 20);
      doc.setFontSize(10); doc.setTextColor(100,116,139);
      doc.text('Chat Transcript — ' + new Date().toLocaleString(), 14, 28);
      doc.setDrawColor(226,232,240); doc.line(14,32,196,32);
      let y=40;
      messages.forEach(m => {
        if(y>268){doc.addPage();y=20;}
        doc.setFont('helvetica','bold'); doc.setFontSize(10);
        doc.setTextColor(m.sender==='user'?37:15, m.sender==='user'?99:100, m.sender==='user'?235:180);
        doc.text(`${m.sender==='user'?'You':'JIT Assistant'} · ${m.timestamp}`, 14, y); y+=5;
        doc.setFont('helvetica','normal'); doc.setFontSize(9); doc.setTextColor(30,41,59);
        const lines = doc.splitTextToSize(m.text.replace(/[*#_`]/g,''), 180);
        doc.text(lines, 14, y); y+=lines.length*4.8+6;
      });
      doc.save(`JIT-Chat-${Date.now()}.pdf`);
    } catch { alert('PDF generation failed.'); }
  };

  /* eligibility calc */
  const calcEligibility = () => {
    const minPCM = category==='General' ? 45 : 40;
    const ok = pcm >= minPCM;
    const predict = (hi: number, mid: number): 'High'|'Moderate'|'Competitive' =>
      rank <= (exam==='KCET' ? hi : hi+10000) ? 'High'
        : rank <= (exam==='KCET' ? mid : mid+13000) ? 'Moderate' : 'Competitive';
    setReport({
      ok, msg: ok
        ? `✅ Academically eligible — ${pcm}% meets the ${minPCM}% minimum.`
        : `❌ Below requirement — ${pcm}% < ${minPCM}% minimum. Consider Management Quota.`,
      branches: [
        {name:'Computer Science (CSE)',         chance: predict(25000,35000)},
        {name:'AI & Machine Learning',           chance: predict(30000,42000)},
        {name:'Information Science (ISE)',        chance: predict(38000,50000)},
        {name:'Electronics & Comm (ECE)',         chance: predict(50000,68000)},
        {name:'Electrical & Electronics (EEE)',   chance: rank<=(exam==='KCET'?75000:90000)?'High':'Moderate'},
        {name:'Civil & Mechanical Engineering',   chance: rank<=(exam==='KCET'?95000:110000)?'High':'Moderate'},
      ]
    });
  };

  const tuition = quota==='KCET' ? 96574 : quota==='COMEDK' ? 180000 : 210000;
  const totalFee = tuition + (hostelFee ? 72000 : 0);

  /* sidebar config */
  const tools = [
    {id:'eligibility', label:'Eligibility Calculator', desc:'PCM & rank checker',   icon:CheckCircle2, color:'text-emerald-500', bg:'bg-emerald-500'},
    {id:'cutoffs',     label:'KCET/COMEDK Cutoffs',    desc:'Branch-wise ranks',    icon:GraduationCap, color:'text-blue-500',   bg:'bg-blue-500'},
    {id:'feeCalc',     label:'Fee Estimator',           desc:'Tuition + hostel',     icon:Calculator,   color:'text-amber-500',  bg:'bg-amber-500'},
    {id:'placements',  label:'Placements',              desc:'Highest up to ₹9 LPA', icon:Briefcase,    color:'text-purple-500', bg:'bg-purple-500'},
    {id:'faculty',     label:'Faculty & Mentors',       desc:'1:15 · 35+ Ph.D.',    icon:Users,        color:'text-sky-500',    bg:'bg-sky-500'},
    {id:'hostel',      label:'Hostel & Dining',         desc:'Rooms & amenities',    icon:Home,         color:'text-indigo-500', bg:'bg-indigo-500'},
    {id:'transport',   label:'Bus Routes',              desc:'18 campus routes',     icon:Bus,          color:'text-rose-500',   bg:'bg-rose-500'},
    {id:'scholarships',label:'Scholarships',            desc:'SSP · NSP · Merit',   icon:Award,        color:'text-yellow-500', bg:'bg-yellow-500'},
    {id:'docs',        label:'Required Documents',      desc:'Admission checklist',  icon:FileText,     color:'text-teal-500',   bg:'bg-teal-500'},
    {id:'reviews',     label:'Student Reviews',         desc:'Ratings & feedback',   icon:Star,         color:'text-orange-500', bg:'bg-orange-500'},
  ] as const;

  const chanceStyle = {
    High:        'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800',
    Moderate:    'bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800',
    Competitive: 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700',
  };

  const drawerGrad = {
    eligibility:  'from-emerald-600 to-teal-700',
    cutoffs:      'from-blue-600 to-indigo-700',
    feeCalc:      'from-amber-500 to-orange-600',
    placements:   'from-purple-600 to-fuchsia-700',
    faculty:      'from-sky-600 to-blue-700',
    hostel:       'from-indigo-600 to-violet-700',
    transport:    'from-rose-600 to-pink-700',
    scholarships: 'from-amber-500 to-yellow-600',
    docs:         'from-teal-600 to-emerald-700',
    reviews:      'from-orange-500 to-amber-600',
  } as const;

  const drawerTitle = {
    eligibility:  '🎯 Eligibility & Rank Calculator',
    cutoffs:      '📊 KCET / COMEDK Cutoff Guide',
    feeCalc:      '💰 Fee Estimator',
    placements:   '🚀 Placements & Packages',
    faculty:      '👨‍🏫 Faculty & Academic Team',
    hostel:       '🏡 Hostel & Dining',
    transport:    '🚌 College Bus Routes',
    scholarships: '🏆 Scholarship Schemes',
    docs:         '📄 Required Documents',
    reviews:      '⭐ Student Reviews & Ratings',
  } as const;

  /* ══════════════════════════════════════════════════════
     RENDER
  ══════════════════════════════════════════════════════ */
  return (
    <div className="flex h-[calc(100vh-60px)] w-full overflow-hidden bg-slate-50/80 dark:bg-[#080D18] glow-mesh">

      {/* ═══════════ SIDEBAR ═══════════ */}
      <aside className={`${sidebarOpen ? 'w-[260px] xl:w-72' : 'w-0'} flex-shrink-0 overflow-hidden
        transition-all duration-300 ease-in-out
        border-r border-slate-200/60 dark:border-white/[0.05]
        bg-white dark:bg-[#0D1526]
        flex flex-col z-20
        shadow-[1px_0_0_rgba(0,0,0,0.04)] dark:shadow-[1px_0_0_rgba(255,255,255,0.03)]`}>

        {/* Top: New chat */}
        <div className="p-3 border-b border-slate-100 dark:border-white/[0.05]">
          <button onClick={handleClear}
            className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl border border-dashed border-slate-200 dark:border-slate-700/70
              hover:border-blue-300 dark:hover:border-blue-700 hover:bg-blue-50/60 dark:hover:bg-blue-950/20
              text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-blue-700 dark:hover:text-blue-300
              transition-all group">
            <Plus className="w-4 h-4 group-hover:rotate-90 transition-transform duration-200 ease-out" />
            New Conversation
          </button>
        </div>

        {/* Tools list */}
        <nav className="flex-1 overflow-y-auto py-3 px-2.5 space-y-0.5 scrollbar-none">
          <p className="px-3 pb-2 pt-0.5 text-[10px] font-black uppercase tracking-widest text-slate-400/70 dark:text-slate-600">
            Quick Tools
          </p>
          {tools.map(tool => {
            const Icon = tool.icon;
            const isActive = activeModal === tool.id;
            return (
              <button key={tool.id}
                onClick={() => setActiveModal(isActive ? null : tool.id as any)}
                className={`sidebar-item w-full flex items-center gap-3 pl-3.5 pr-2.5 py-2.5 rounded-xl text-left transition-all group ${
                  isActive ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20 active' : 'hover:bg-slate-50 dark:hover:bg-white/[0.04]'
                }`}>
                <div className={`w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 ${
                  isActive ? 'bg-white/20' : `${tool.bg}/10 dark:bg-white/[0.05]`
                }`}>
                  <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-white' : tool.color}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className={`text-xs font-semibold truncate ${isActive ? 'text-white' : 'text-slate-700 dark:text-slate-300'}`}>{tool.label}</p>
                  <p className={`text-[10px] truncate mt-0.5 ${isActive ? 'text-blue-100' : 'text-slate-400 dark:text-slate-500'}`}>{tool.desc}</p>
                </div>
                {!isActive && <ChevronRight className="w-3 h-3 text-slate-300 dark:text-slate-700 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" />}
              </button>
            );
          })}

          {recentSessions.length > 0 && (
            <div className="pt-4">
              <p className="px-3 pb-2 text-[10px] font-black uppercase tracking-widest text-slate-400/70 dark:text-slate-600">
                Recent Chats
              </p>
              <div className="space-y-0.5">
                {recentSessions.slice(0, 6).map((s) => (
                  <button
                    key={s.session_id}
                    onClick={() => handleLoadSession(s.session_id)}
                    className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-left text-xs transition-all ${
                      sessionId === s.session_id
                        ? 'bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 font-semibold'
                        : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-white/[0.04]'
                    }`}
                  >
                    <MessageSquare className="w-3.5 h-3.5 flex-shrink-0 opacity-60" />
                    <span className="truncate">{s.title}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </nav>

        {/* Sidebar footer */}
        <div className="p-3 border-t border-slate-100 dark:border-white/[0.05]">
          <div className="p-3.5 rounded-xl bg-gradient-to-br from-blue-50 to-indigo-50/70 dark:from-blue-950/30 dark:to-indigo-950/20 border border-blue-100/80 dark:border-blue-900/30">
            <div className="flex items-center gap-2 mb-1.5">
              <Sparkles className="w-3.5 h-3.5 text-blue-500" />
              <span className="text-xs font-bold text-slate-800 dark:text-white">JIT Davangere</span>
            </div>
            <p className="text-[10px] text-slate-500 dark:text-slate-400 leading-relaxed">
              VTU Affiliated · NAAC Accredited<br />AICTE Approved · ISO 9001:2015
            </p>
          </div>
        </div>
      </aside>

      {/* ═══════════ CHAT PANEL ═══════════ */}
      <div className="flex-1 flex flex-col h-full overflow-hidden min-w-0">

        {/* Top bar */}
        <div className="flex-shrink-0 h-[52px] px-4 flex items-center justify-between
          bg-white/80 dark:bg-[#0D1526]/80 backdrop-blur-xl
          border-b border-slate-200/50 dark:border-white/[0.05]">

          <div className="flex items-center gap-3">
            <button onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-white/[0.05] text-slate-500 dark:text-slate-500 transition-all active:scale-90">
              <Menu className="w-4.5 h-4.5" />
            </button>
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-full overflow-hidden ring-1 ring-slate-100 dark:ring-white/10 shadow-sm flex-shrink-0">
                <img src="/jgi-logo.png" alt="JGI" className="w-full h-full object-cover scale-125" />
              </div>
              <div>
                <p className="text-sm font-black text-slate-900 dark:text-white leading-tight tracking-tight">JIT Assistant</p>
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">Online · Ready</span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <button onClick={handlePDF}
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-white/[0.07]
                hover:bg-slate-50 dark:hover:bg-white/[0.05] text-slate-500 dark:text-slate-400 text-xs font-semibold transition-all">
              <Download className="w-3.5 h-3.5" />Export PDF
            </button>
            <button onClick={handleClear}
              className="p-1.5 rounded-lg border border-slate-200 dark:border-white/[0.07]
                hover:bg-rose-50 dark:hover:bg-rose-950/20 hover:border-rose-200 dark:hover:border-rose-900/50
                text-slate-400 hover:text-rose-500 transition-all">
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* ── Tool Drawer Overlay ── */}
        {activeModal && (
          <div
            className="drawer-backdrop absolute inset-0 z-30 flex items-start justify-center pt-14 pb-4 px-3 overflow-auto"
            style={{background:'rgba(0,0,0,0.45)', backdropFilter:'blur(4px)'}}
            onClick={e => { if(e.target===e.currentTarget) setActiveModal(null); }}>

            <div className="drawer-panel w-full max-w-[640px] bg-white dark:bg-[#111827] rounded-2xl shadow-2xl border border-slate-200/60 dark:border-white/[0.07] overflow-hidden">
              {/* Header */}
              <div className={`flex items-center justify-between px-5 py-4 bg-gradient-to-r ${drawerGrad[activeModal]}`}>
                <h3 className="font-black text-white text-[15px] tracking-tight">{drawerTitle[activeModal]}</h3>
                <button onClick={() => setActiveModal(null)}
                  className="w-7 h-7 flex items-center justify-center rounded-lg bg-white/20 hover:bg-white/30 text-white transition-colors">
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Body */}
              <div className="p-5 text-sm text-slate-700 dark:text-slate-300 max-h-[68vh] overflow-y-auto space-y-4">

                {/* ① ELIGIBILITY */}
                {activeModal==='eligibility' && (
                  <>
                    <p className="text-xs text-slate-500">Enter your marks and rank to predict your branch chances.</p>
                    <div className="grid sm:grid-cols-2 gap-3">
                      <div className="p-4 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.07] space-y-3">
                        <p className="text-xs font-bold text-slate-800 dark:text-white">1. PCM Marks</p>
                        <div>
                          <div className="flex justify-between text-xs mb-2 text-slate-500">
                            <span>Percentage</span>
                            <span className="font-black text-emerald-600 dark:text-emerald-400 text-sm">{pcm}%</span>
                          </div>
                          <input type="range" min="35" max="100" value={pcm} onChange={e=>setPcm(+e.target.value)}
                            className="w-full accent-emerald-500 h-1.5 rounded-full cursor-pointer" />
                        </div>
                        <div className="flex gap-2">
                          {(['General','Reserved'] as const).map(c=>(
                            <button key={c} onClick={()=>setCategory(c)}
                              className={`flex-1 py-2 rounded-xl text-xs font-bold border transition-all ${category===c?'bg-emerald-600 text-white border-emerald-600':'border-slate-200 dark:border-white/[0.1] hover:border-emerald-300'}`}>
                              {c==='General'?'General (45%)':'SC/ST/OBC (40%)'}
                            </button>
                          ))}
                        </div>
                      </div>
                      <div className="p-4 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.07] space-y-3">
                        <p className="text-xs font-bold text-slate-800 dark:text-white">2. Entrance Rank</p>
                        <div className="flex gap-2">
                          {(['KCET','COMEDK'] as const).map(e=>(
                            <button key={e} onClick={()=>setExam(e)}
                              className={`flex-1 py-2 rounded-xl text-xs font-bold border transition-all ${exam===e?'bg-blue-600 text-white border-blue-600':'border-slate-200 dark:border-white/[0.1] hover:border-blue-300'}`}>{e}</button>
                          ))}
                        </div>
                        <input type="number" value={rank} onChange={e=>setRank(+e.target.value)}
                          placeholder="e.g. 28000"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-white/[0.1] bg-white dark:bg-white/[0.05] text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition" />
                      </div>
                    </div>
                    <button onClick={calcEligibility}
                      className="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:opacity-90 text-white font-bold text-sm shadow-lg shadow-emerald-600/25 transition-all active:scale-[.98]">
                      Predict My Chances →
                    </button>
                    {report && (
                      <div className="space-y-3">
                        <div className={`p-3.5 rounded-xl text-xs font-semibold leading-relaxed ${report.ok?'bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900 text-emerald-800 dark:text-emerald-300':'bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900 text-rose-800 dark:text-rose-300'}`}>
                          {report.msg}
                        </div>
                        <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wide">{exam} Rank {rank.toLocaleString()} — Branch Predictions</p>
                        <div className="space-y-1.5">
                          {report.branches.map((b,i)=>(
                            <div key={i} className="flex items-center justify-between p-2.5 rounded-lg bg-slate-50 dark:bg-white/[0.03] border border-slate-100 dark:border-white/[0.05]">
                              <span className="text-xs font-medium">{b.name}</span>
                              <span className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border ${chanceStyle[b.chance]}`}>{b.chance}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </>
                )}

                {/* ② CUTOFFS */}
                {activeModal==='cutoffs' && (
                  <>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-slate-500 uppercase tracking-wide">Exam:</span>
                      {(['KCET','COMEDK'] as const).map(e=>(
                        <button key={e} onClick={()=>setCutoffExam(e)}
                          className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all ${cutoffExam===e?'bg-blue-600 text-white shadow-sm':'bg-slate-100 dark:bg-white/[0.06] hover:bg-blue-50 dark:hover:bg-blue-950/20'}`}>{e}</button>
                      ))}
                    </div>
                    <div className="space-y-1.5">
                      {COURSES.map(c=>(
                        <div key={c.id} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-100 dark:border-white/[0.05]">
                          <div>
                            <p className="text-xs font-bold text-slate-900 dark:text-white">{c.name}</p>
                            <p className="text-[10px] text-slate-400 mt-0.5">Intake: {c.intake} seats</p>
                          </div>
                          <div className="text-right">
                            <p className="font-black text-blue-600 dark:text-blue-400 text-sm">{cutoffExam==='KCET'?c.kcetCutoff:c.comedkCutoff}</p>
                            <p className="text-[10px] text-slate-400">{cutoffExam} rank</p>
                          </div>
                        </div>
                      ))}
                    </div>
                    <button onClick={()=>{setActiveModal(null);handleSend(`What are the ${cutoffExam} cutoffs and admission process at JIT?`);}}
                      className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs transition-all shadow-md shadow-blue-600/20">
                      Ask for Full Cutoff Analysis →
                    </button>
                  </>
                )}

                {/* ③ FEE */}
                {activeModal==='feeCalc' && (
                  <>
                    <div>
                      <p className="text-[11px] font-bold text-slate-500 uppercase tracking-widest mb-2">Admission Quota</p>
                      <div className="flex gap-2">
                        {(['KCET','COMEDK','Management'] as const).map(q=>(
                          <button key={q} onClick={()=>setQuota(q)}
                            className={`flex-1 py-2.5 rounded-xl text-xs font-bold border transition-all ${quota===q?'bg-blue-600 text-white border-blue-600 shadow-sm':'border-slate-200 dark:border-white/[0.1] hover:border-blue-300'}`}>{q}</button>
                        ))}
                      </div>
                    </div>
                    <button onClick={()=>setHostelFee(!hostelFee)}
                      className={`w-full py-3 rounded-xl text-sm font-semibold border-2 transition-all ${hostelFee?'bg-emerald-600 text-white border-emerald-600 shadow-md shadow-emerald-600/20':'border-slate-200 dark:border-white/[0.1] text-slate-500 dark:text-slate-400 hover:border-emerald-300'}`}>
                      {hostelFee?'🏠 Including Hostel & Mess (₹72,000/yr)':'🏠 Day Scholar — Click to add hostel'}
                    </button>
                    <div className="p-6 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 text-white text-center shadow-xl shadow-blue-700/25">
                      <p className="text-xs font-semibold text-blue-200 mb-1 uppercase tracking-wide">Estimated 1st Year Cost</p>
                      <p className="text-4xl font-black tracking-tight">₹{totalFee.toLocaleString('en-IN')}</p>
                      <p className="text-xs text-blue-300 mt-1.5">{quota} Quota {hostelFee?'· Hostel included':''}</p>
                    </div>
                    <button onClick={()=>{setActiveModal(null);handleSend(`Explain scholarship options to reduce fees for ${quota} quota`);}}
                      className="w-full py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:opacity-90 text-white font-bold text-xs transition-all">
                      How to Reduce Fees with Scholarships →
                    </button>
                  </>
                )}

                {/* ④ PLACEMENTS */}
                {activeModal==='placements' && (
                  <>
                    <div className="grid grid-cols-3 gap-2.5">
                      {[
                        {v:'₹9.0 LPA',l:'Highest',sub:'Campus Drive',grad:'from-purple-500 to-fuchsia-600'},
                        {v:'₹3.5–4.2L',l:'Average',sub:'Across Branches',grad:'from-indigo-500 to-purple-600'},
                        {v:'60+',l:'Recruiters',sub:'IT & Core',grad:'from-blue-500 to-indigo-600'},
                      ].map((s,i)=>(
                        <div key={i} className={`stat-card p-4 rounded-2xl bg-gradient-to-br ${s.grad} text-white text-center shadow-lg`}>
                          <p className="text-xl font-black leading-none">{s.v}</p>
                          <p className="text-[10px] font-bold text-white/80 mt-1">{s.l}</p>
                          <p className="text-[9px] text-white/60 mt-0.5">{s.sub}</p>
                        </div>
                      ))}
                    </div>
                    <div>
                      <p className="text-[11px] font-bold text-slate-500 uppercase tracking-widest mb-2">Top Recruiters (140+)</p>
                      <div className="flex flex-wrap gap-1.5">
                        {PLACEMENT_STATS.topRecruiters.slice(0,10).map((r,i)=>(
                          <span key={i} className="px-2.5 py-1.5 rounded-lg bg-slate-50 dark:bg-white/[0.05] border border-slate-200 dark:border-white/[0.08] text-[11px] font-semibold text-slate-700 dark:text-slate-300">
                            {r.name}
                          </span>
                        ))}
                      </div>
                    </div>
                    <button onClick={()=>{setActiveModal(null);handleSend('Give detailed placement statistics, top companies, and salary packages at JIT');}}
                      className="w-full py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-fuchsia-600 hover:opacity-90 text-white font-bold text-xs shadow-md transition-all">
                      Get Full Placement Report →
                    </button>
                  </>
                )}

                {/* ⑤ FACULTY */}
                {activeModal==='faculty' && (
                  <>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      {[
                        {v:'1 : 15',l:'Faculty Ratio'},
                        {v:'35+',l:'Ph.D. Holders'},
                        {v:'250+',l:'Research Papers'},
                        {v:'32+',l:'Patents Filed'},
                      ].map((s,i)=>(
                        <div key={i} className="stat-card p-4 rounded-2xl bg-gradient-to-br from-sky-50 to-blue-50 dark:from-sky-950/30 dark:to-blue-950/20 border border-sky-100 dark:border-sky-900/40 text-center">
                          <p className="text-lg font-black text-sky-700 dark:text-sky-400 leading-none">{s.v}</p>
                          <p className="text-[10px] font-semibold text-slate-500 mt-1 leading-tight">{s.l}</p>
                        </div>
                      ))}
                    </div>
                    <div className="p-4 rounded-xl bg-sky-50 dark:bg-sky-950/20 border border-sky-100 dark:border-sky-900/30">
                      <p className="text-xs font-bold text-sky-800 dark:text-sky-300 mb-1.5">Dedicated Proctoring System</p>
                      <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                        Each student gets a <strong>dedicated faculty mentor</strong> (15–20 students per mentor) who personally tracks academic performance, project guidance, and placement readiness from Semester 1.
                      </p>
                    </div>
                    <button onClick={()=>{setActiveModal(null);handleSend('Tell me about CSE and AI/ML faculty qualifications at JIT');}}
                      className="w-full py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs transition-all shadow-md">
                      Ask About Specific Departments →
                    </button>
                  </>
                )}

                {/* ⑥ HOSTEL */}
                {activeModal==='hostel' && (
                  <>
                    <div className="grid grid-cols-2 gap-3">
                      {[
                        {label:'Boys Hostel',val:'450 seats',icon:'🏢',color:'from-blue-50 to-indigo-50 dark:from-blue-950/30 dark:to-indigo-950/20 border-blue-100 dark:border-blue-900/30'},
                        {label:'Girls Hostel',val:'350 seats',icon:'🏠',color:'from-pink-50 to-rose-50 dark:from-pink-950/30 dark:to-rose-950/20 border-pink-100 dark:border-pink-900/30'},
                      ].map((h,i)=>(
                        <div key={i} className={`p-4 rounded-xl bg-gradient-to-br ${h.color} border text-center`}>
                          <span className="text-2xl">{h.icon}</span>
                          <p className="font-bold text-slate-800 dark:text-white text-xs mt-1.5">{h.label}</p>
                          <p className="text-indigo-600 dark:text-indigo-400 font-black text-sm mt-0.5">{h.val}</p>
                        </div>
                      ))}
                    </div>
                    <div className="grid grid-cols-2 gap-1.5">
                      {['100 Mbps Wi-Fi','24/7 Power Backup','Biometric Security','South & North Indian Menu','Gym & Sports Courts','RO Water on All Floors'].map((a,i)=>(
                        <div key={i} className="flex items-center gap-2 text-xs py-1.5 px-3 rounded-lg bg-slate-50 dark:bg-white/[0.03] border border-slate-100 dark:border-white/[0.05]">
                          <Check className="w-3 h-3 text-emerald-500 flex-shrink-0" />{a}
                        </div>
                      ))}
                    </div>
                    <div className="p-4 rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-700 text-white text-center shadow-lg shadow-indigo-600/25">
                      <p className="text-xs text-indigo-200 mb-0.5">Annual Hostel + Mess Fee</p>
                      <p className="text-3xl font-black">₹60,000 – ₹70,000</p>
                    </div>
                    <button onClick={()=>{setActiveModal(null);handleSend('What are the hostel room types, food menu and daily schedule at JIT?');}}
                      className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs transition-all shadow-md">
                      Ask About Hostel Life →
                    </button>
                  </>
                )}

                {/* ⑦ TRANSPORT */}
                {activeModal==='transport' && (
                  <>
                    <div className="p-5 rounded-2xl bg-gradient-to-br from-rose-50 to-pink-50 dark:from-rose-950/20 dark:to-pink-950/20 border border-rose-100 dark:border-rose-900/30 text-center">
                      <p className="text-5xl font-black text-rose-600 dark:text-rose-400">18</p>
                      <p className="text-xs font-semibold text-slate-500 mt-1">GPS-enabled buses</p>
                    </div>
                    <div className="space-y-1.5">
                      {['Vidyanagar · MCC Block A & B','PB Road · Nituvalli','Harihar Bypass Route','Jagalur & Surrounding Areas','Bada Cross (Campus Gate)'].map((r,i)=>(
                        <div key={i} className="flex items-center gap-2.5 p-2.5 rounded-lg bg-slate-50 dark:bg-white/[0.03] border border-slate-100 dark:border-white/[0.05] text-xs font-medium">
                          <Bus className="w-3.5 h-3.5 text-rose-500 flex-shrink-0" />{r}
                        </div>
                      ))}
                    </div>
                    <button onClick={()=>{setActiveModal(null);handleSend('What are the bus route timings and stops for day scholars at JIT?');}}
                      className="w-full py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs transition-all shadow-md">
                      Get Bus Timing Details →
                    </button>
                  </>
                )}

                {/* ⑧ SCHOLARSHIPS */}
                {activeModal==='scholarships' && (
                  <>
                    {SCHOLARSHIPS.slice(0,4).map((s,i)=>(
                      <div key={i} className="p-4 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/[0.07]">
                        <p className="font-bold text-slate-900 dark:text-white text-sm">{s.name}</p>
                        <p className="text-[11px] text-slate-500 mt-0.5">👥 {s.eligibility}</p>
                        <p className="text-xs font-bold text-amber-600 dark:text-amber-400 mt-1">🎁 {s.benefit}</p>
                      </div>
                    ))}
                    <button onClick={()=>{setActiveModal(null);handleSend('How do I apply for SSP, NSP and JIT merit scholarships? Give me step-by-step process.');}}
                      className="w-full py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 hover:opacity-90 text-white font-bold text-xs transition-all shadow-md shadow-amber-600/20">
                      How to Apply for Scholarships →
                    </button>
                  </>
                )}

                {/* ⑨ DOCUMENTS */}
                {activeModal==='docs' && (
                  <>
                    <p className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                      Bring <strong>originals + 3 self-attested copies</strong> of each document:
                    </p>
                    <div className="space-y-1.5">
                      {[
                        '10th SSLC Marks Card (original)',
                        '12th / 2nd PUC Marks Card (original)',
                        'KCET / COMEDK Allotment Order',
                        'Transfer & Conduct Certificate from last institution',
                        '7-Year Karnataka Study Certificate (BEO countersigned)',
                        'Caste & Income Certificate (if applicable)',
                        'Aadhaar Card + 6 Passport Size Photographs',
                        'Migration Certificate (CBSE/ICSE students only)',
                      ].map((d,i)=>(
                        <div key={i} className="flex items-start gap-3 p-2.5 rounded-lg bg-slate-50 dark:bg-white/[0.03] border border-slate-100 dark:border-white/[0.05] text-xs">
                          <span className="w-5 h-5 rounded-full bg-teal-100 dark:bg-teal-900/40 text-teal-700 dark:text-teal-400 font-black text-[10px] flex items-center justify-center flex-shrink-0 mt-0.5">{i+1}</span>
                          {d}
                        </div>
                      ))}
                    </div>
                    <button onClick={()=>{setActiveModal(null);handleSend('What documents are needed for Management Quota admission at JIT?');}}
                      className="w-full py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs transition-all shadow-md">
                      Ask for Document Help →
                    </button>
                  </>
                )}

                {/* ⑩ STUDENT REVIEWS */}
                {activeModal==='reviews' && (
                  <>
                    <div className="p-4 rounded-2xl bg-gradient-to-r from-orange-500 to-amber-500 text-white flex items-center justify-between shadow-lg shadow-orange-500/20">
                      <div>
                        <p className="text-xs text-orange-100 font-semibold uppercase tracking-wide">Overall Student Rating</p>
                        <p className="text-3xl font-black mt-0.5">
                          {reviews.length > 0
                            ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
                            : '4.7'} / 5.0
                        </p>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center gap-0.5 justify-end">
                          {[1,2,3,4,5].map(n => <Star key={n} className="w-4 h-4 fill-white text-white" />)}
                        </div>
                        <p className="text-[11px] text-orange-100 mt-1">{reviews.length} student reviews</p>
                      </div>
                    </div>

                    <form onSubmit={handleSubmitReview} className="p-4 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.08] space-y-3">
                      <p className="text-xs font-bold text-slate-800 dark:text-white">Write a Review</p>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-1">
                          {[1,2,3,4,5].map(star => (
                            <button key={star} type="button" onClick={() => setReviewRating(star)}
                              className="p-1 transition-transform hover:scale-110">
                              <Star className={`w-5 h-5 ${star <= reviewRating ? 'fill-amber-400 text-amber-400' : 'text-slate-300 dark:text-slate-600'}`} />
                            </button>
                          ))}
                        </div>
                        <select value={reviewBranch} onChange={e => setReviewBranch(e.target.value)}
                          className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-white/[0.1] bg-white dark:bg-slate-800 text-xs font-semibold">
                          <option value="CSE">CSE</option>
                          <option value="AI & ML">AI & ML</option>
                          <option value="ISE">ISE</option>
                          <option value="ECE">ECE</option>
                          <option value="EEE">EEE</option>
                          <option value="Mechanical">Mechanical</option>
                          <option value="Civil">Civil</option>
                          <option value="MBA">MBA</option>
                        </select>
                      </div>
                      <textarea rows={2} required value={reviewComment} onChange={e => setReviewComment(e.target.value)}
                        placeholder="Share your experience about faculty, placements, labs, or campus..."
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-white/[0.1] bg-white dark:bg-slate-900 text-xs focus:outline-none focus:ring-2 focus:ring-amber-500" />
                      <button type="submit" disabled={reviewSubmitting || !reviewComment.trim()}
                        className="w-full py-2.5 rounded-xl bg-gradient-to-r from-orange-500 to-amber-600 hover:opacity-90 disabled:opacity-40 text-white font-bold text-xs shadow-md transition-all">
                        {reviewSubmitting ? 'Posting...' : 'Post Review'}
                      </button>
                    </form>

                    <div className="space-y-2.5">
                      {reviews.map(rev => (
                        <div key={rev.id} className="p-3.5 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200/80 dark:border-white/[0.06] space-y-1.5">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="text-xs font-bold text-slate-900 dark:text-white">{rev.reviewer_name}</p>
                              <p className="text-[10px] text-slate-400">{rev.branch}</p>
                            </div>
                            <div className="flex items-center gap-0.5">
                              {[1,2,3,4,5].map(s => (
                                <Star key={s} className={`w-3.5 h-3.5 ${s <= rev.rating ? 'fill-amber-400 text-amber-400' : 'text-slate-300 dark:text-slate-700'}`} />
                              ))}
                            </div>
                          </div>
                          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{rev.comment}</p>
                        </div>
                      ))}
                    </div>
                  </>
                )}

              </div>
            </div>
          </div>
        )}

        {/* ═══════════ MESSAGES SCROLL AREA ═══════════ */}
        <div ref={scrollRef} onScroll={onScroll} className="flex-1 overflow-y-auto relative">
          <div className="max-w-[760px] mx-auto px-4 py-6 space-y-6">

            {messages.map(msg => {
              const isBot = msg.sender === 'bot';
              return (
                <div key={msg.id} className={`message-bubble flex gap-3 ${isBot ? 'justify-start' : 'justify-end'}`}>
                  {/* Bot avatar */}
                  {isBot && (
                    <div className="flex-shrink-0 w-8 h-8 rounded-full overflow-hidden ring-2 ring-white dark:ring-white/10 shadow-md shadow-blue-900/15 mt-1">
                      <img src="/jgi-logo.png" alt="JGI" className="w-full h-full object-cover scale-125" />
                    </div>
                  )}

                  <div className={`min-w-0 max-w-[86%] sm:max-w-[78%] flex flex-col ${isBot ? 'items-start' : 'items-end'}`}>
                    {/* Bubble */}
                    <div className={`px-5 py-4 rounded-2xl text-sm leading-relaxed ${
                      isBot
                        ? 'bg-white dark:bg-[#131E35] border border-slate-200/70 dark:border-white/[0.07] text-slate-800 dark:text-slate-200 rounded-tl-sm shadow-sm shadow-slate-200/50 dark:shadow-slate-900/30'
                        : 'bg-gradient-to-br from-blue-600 to-indigo-700 text-white rounded-tr-sm shadow-lg shadow-blue-600/20'
                    }`}>
                      <div className="space-y-1">
                        {renderMarkdown(msg.text, !isBot)}
                      </div>

                      {/* Footer */}
                      <div className={`flex items-center justify-between pt-3 mt-3 border-t text-[11px] ${
                        isBot ? 'border-slate-100 dark:border-white/[0.06] text-slate-400' : 'border-white/20 text-blue-200'
                      }`}>
                        <span className="font-medium tabular-nums">{msg.timestamp}</span>
                        {isBot && (
                          <div className="flex items-center gap-0.5">
                            {[
                              {icon: speakingId===msg.id ? VolumeX : Volume2, onClick: ()=>toggleTTS(msg.id,msg.text), active: speakingId===msg.id, activeColor:'text-blue-500'},
                              {icon: copiedId===msg.id ? Check : Copy,       onClick: ()=>handleCopy(msg.id,msg.text), active: copiedId===msg.id,   activeColor:'text-emerald-500'},
                              {icon: ThumbsUp,   onClick: ()=>handleReact(msg.id,'like'),    active: msg.reaction==='like',    activeColor:'text-blue-500'},
                              {icon: ThumbsDown, onClick: ()=>handleReact(msg.id,'dislike'), active: msg.reaction==='dislike', activeColor:'text-rose-500'},
                            ].map((btn,bi)=>(
                              <button key={bi} onClick={btn.onClick}
                                className={`p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-white/[0.07] transition-colors ${btn.active ? btn.activeColor : 'text-slate-300 dark:text-slate-600 hover:text-slate-500 dark:hover:text-slate-400'}`}>
                                <btn.icon className="w-3.5 h-3.5" />
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Suggestion chips */}
                    {isBot && msg.suggestions && msg.suggestions.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mt-2 pl-0.5">
                        {msg.suggestions.map((s,si)=>(
                          <button key={si} onClick={()=>handleSend(s)}
                            className="suggestion-chip text-[11.5px] font-medium px-3 py-1.5 rounded-xl
                              bg-white dark:bg-[#131E35] border border-slate-200 dark:border-white/[0.07]
                              text-slate-600 dark:text-slate-300
                              hover:border-blue-400 hover:text-blue-700 dark:hover:text-blue-300 hover:bg-blue-50 dark:hover:bg-blue-950/30
                              shadow-sm transition-all">
                            {s}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* User avatar */}
                  {!isBot && (
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-slate-200 to-slate-300 dark:from-slate-700 dark:to-slate-800 flex items-center justify-center mt-1 ring-2 ring-white dark:ring-white/10 shadow-sm">
                      <User className="w-4 h-4 text-slate-500 dark:text-slate-400" />
                    </div>
                  )}
                </div>
              );
            })}

            {/* Typing indicator */}
            {isTyping && (
              <div className="message-bubble flex gap-3 items-end">
                <div className="w-8 h-8 rounded-full overflow-hidden ring-2 ring-white dark:ring-white/10 shadow-md flex-shrink-0">
                  <img src="/jgi-logo.png" alt="JGI" className="w-full h-full object-cover scale-125" />
                </div>
                <div className="bg-white dark:bg-[#131E35] border border-slate-200/70 dark:border-white/[0.07] px-5 py-3.5 rounded-2xl rounded-tl-sm shadow-sm flex items-center gap-3">
                  <div className="flex gap-1.5 items-center">
                    <span className="typing-dot w-2 h-2 rounded-full bg-blue-500" />
                    <span className="typing-dot w-2 h-2 rounded-full bg-indigo-500" />
                    <span className="typing-dot w-2 h-2 rounded-full bg-violet-500" />
                  </div>
                  <span className="text-xs font-medium shimmer-text">Generating answer…</span>
                </div>
              </div>
            )}

            <div ref={endRef} />
          </div>

          {/* Scroll to bottom */}
          {showScrollBtn && (
            <button onClick={()=>scrollToBottom()}
              className="absolute bottom-4 right-5 w-10 h-10 rounded-full bg-blue-600 hover:bg-blue-700 text-white
                shadow-xl shadow-blue-600/30 flex items-center justify-center transition-all hover:scale-110 active:scale-95 animate-fade-in">
              <ArrowDown className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* ═══════════ INPUT BAR ═══════════ */}
        <div className="flex-shrink-0 px-4 pb-4 pt-2 bg-white/60 dark:bg-transparent">
          <div className="max-w-[760px] mx-auto">
            <form onSubmit={e=>{e.preventDefault();handleSend();}}
              className="chat-input-wrap flex items-center gap-1 rounded-2xl border border-slate-300/80 dark:border-white/[0.1]
                bg-white dark:bg-[#131E35]/90
                shadow-xl shadow-slate-200/60 dark:shadow-slate-900/60
                p-1.5 transition-all">

              {/* Mic */}
              <button type="button" onClick={toggleMic}
                className={`w-10 h-10 flex items-center justify-center rounded-xl flex-shrink-0 transition-all ${
                  isListening
                    ? 'bg-rose-500 text-white animate-pulse shadow-lg shadow-rose-500/30'
                    : 'text-slate-400 dark:text-slate-500 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-slate-100 dark:hover:bg-white/[0.07]'
                }`}>
                {isListening ? <MicOff className="w-4.5 h-4.5" /> : <Mic className="w-4.5 h-4.5" />}
              </button>

              {/* Text input */}
              <input ref={inputRef} type="text" value={input} onChange={e=>setInput(e.target.value)}
                placeholder="Ask about admissions, cutoffs, fees, placements…"
                className="flex-1 min-w-0 px-2 py-2.5 bg-transparent text-sm text-slate-900 dark:text-white
                  placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none" />

              {/* Send */}
              <button type="submit" disabled={!input.trim()||isTyping}
                className="w-10 h-10 flex items-center justify-center rounded-xl flex-shrink-0
                  bg-gradient-to-b from-blue-500 to-blue-700
                  hover:from-blue-600 hover:to-blue-800
                  disabled:opacity-25 disabled:cursor-not-allowed
                  text-white shadow-md shadow-blue-600/40
                  active:scale-90 transition-all">
                <Send className="w-4 h-4" />
              </button>
            </form>

            <p className="text-[11px] text-center text-slate-400/70 dark:text-slate-600 mt-2 font-medium">
              JIT Davangere &bull; KCET <span className="text-slate-400 dark:text-slate-500 font-bold">E211</span> &bull; COMEDK <span className="text-slate-400 dark:text-slate-500 font-bold">E183</span>
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};
