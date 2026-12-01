import { createClient } from '@supabase/supabase-js';

// Get Supabase credentials from environment or localStorage
const getSupabaseConfig = () => {
  const url = localStorage.getItem('jit_supabase_url') || import.meta.env.VITE_SUPABASE_URL || '';
  const key = localStorage.getItem('jit_supabase_anon_key') || import.meta.env.VITE_SUPABASE_ANON_KEY || '';
  return { url, key };
};

const config = getSupabaseConfig();
export const isSupabaseConfigured = Boolean(config.url && config.key);

export const supabase = isSupabaseConfigured
  ? createClient(config.url, config.key)
  : null;

export interface UserProfile {
  id: string;
  full_name: string;
  email: string;
  phone?: string;
}

export interface StoredChatSession {
  session_id: string;
  title: string;
  preview: string;
  messages_count: number;
  updated_at: string;
}

export interface StudentReview {
  id: string;
  reviewer_name: string;
  branch: string;
  rating: number;
  comment: string;
  created_at: string;
}

const DEFAULT_REVIEWS: StudentReview[] = [
  {
    id: 'rev_1',
    reviewer_name: 'Ananya Deshpande',
    branch: 'CSE • 2024 Batch',
    rating: 5,
    comment: 'Supportive faculty and strong placement training from the 5th semester. Got placed with a great package through campus drives.',
    created_at: new Date(Date.now() - 86400000 * 12).toISOString()
  },
  {
    id: 'rev_2',
    reviewer_name: 'Karthik Gowda',
    branch: 'AI & ML • 3rd Year',
    rating: 4,
    comment: 'Good coding culture, Nvidia GPU labs, and helpful proctors. Bus connectivity across Davangere is very convenient.',
    created_at: new Date(Date.now() - 86400000 * 6).toISOString()
  },
  {
    id: 'rev_3',
    reviewer_name: 'Meghana S.',
    branch: 'ISE • 2023 Alumni',
    rating: 5,
    comment: 'Clean campus, safe girls hostel with good food, and active technical clubs & hackathons.',
    created_at: new Date(Date.now() - 86400000 * 2).toISOString()
  }
];

async function hashPassword(password: string): Promise<string> {
  const data = new TextEncoder().encode(password);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

const SESSION_STORAGE_KEY = 'jit_current_user';
const LOCAL_USERS_KEY = 'jit_local_users';

class LocalDataStore {
  private get<T>(key: string, defaultValue: T): T {
    try {
      const data = localStorage.getItem(key);
      return data ? JSON.parse(data) : defaultValue;
    } catch {
      return defaultValue;
    }
  }

  private set<T>(key: string, value: T): void {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      console.error('LocalStorage write error', e);
    }
  }

  // ── AUTHENTICATION (Instant Sign Up & Sign In via Supabase app_users) ──
  getCurrentUser(): UserProfile | null {
    return this.get<UserProfile | null>(SESSION_STORAGE_KEY, null);
  }

  async signUp(email: string, password: string, fullName: string, phone?: string): Promise<UserProfile> {
    const normalizedEmail = email.trim().toLowerCase();
    const passwordHash = await hashPassword(password);

    if (supabase) {
      // Check if email already exists in app_users
      const { data: existing, error: checkErr } = await supabase
        .from('app_users')
        .select('id')
        .eq('email', normalizedEmail)
        .maybeSingle();

      if (!checkErr && existing) {
        throw new Error('An account with this email already exists. Please Sign In.');
      }

      if (!checkErr) {
        const { data: inserted, error: insertErr } = await supabase
          .from('app_users')
          .insert([
            {
              full_name: fullName.trim(),
              email: normalizedEmail,
              phone: phone?.trim() || '',
              password_hash: passwordHash
            }
          ])
          .select('id, full_name, email, phone')
          .single();

        if (insertErr) {
          if (insertErr.code === '23505') {
            throw new Error('An account with this email already exists. Please Sign In.');
          }
          throw new Error(insertErr.message);
        }

        const profile: UserProfile = inserted;
        this.set(SESSION_STORAGE_KEY, profile);
        return profile;
      }
      // If app_users table doesn't exist yet, fall back to localStorage below
      console.warn('app_users table not found yet, using local fallback:', checkErr.message);
    }

    // Local fallback
    const localUsers = this.get<any[]>(LOCAL_USERS_KEY, []);
    if (localUsers.some((u) => u.email === normalizedEmail)) {
      throw new Error('An account with this email already exists. Please Sign In.');
    }
    const newUser = {
      id: crypto.randomUUID(),
      full_name: fullName.trim(),
      email: normalizedEmail,
      phone: phone?.trim() || '',
      password_hash: passwordHash
    };
    localUsers.push(newUser);
    this.set(LOCAL_USERS_KEY, localUsers);

    const profile: UserProfile = {
      id: newUser.id,
      full_name: newUser.full_name,
      email: newUser.email,
      phone: newUser.phone
    };
    this.set(SESSION_STORAGE_KEY, profile);
    return profile;
  }

  async signIn(email: string, password: string): Promise<UserProfile> {
    const normalizedEmail = email.trim().toLowerCase();
    const passwordHash = await hashPassword(password);

    if (supabase) {
      const { data, error } = await supabase
        .from('app_users')
        .select('id, full_name, email, phone, password_hash')
        .eq('email', normalizedEmail)
        .maybeSingle();

      if (!error) {
        if (!data) {
          throw new Error('No account found with this email. Please Create Account first.');
        }
        if (data.password_hash !== passwordHash) {
          throw new Error('Incorrect password. Please try again.');
        }
        const profile: UserProfile = {
          id: data.id,
          full_name: data.full_name,
          email: data.email,
          phone: data.phone
        };
        this.set(SESSION_STORAGE_KEY, profile);
        return profile;
      }
      console.warn('app_users query fallback:', error.message);
    }

    // Local fallback
    const localUsers = this.get<any[]>(LOCAL_USERS_KEY, []);
    const found = localUsers.find((u) => u.email === normalizedEmail);
    if (!found) {
      throw new Error('No account found with this email. Please Create Account first.');
    }
    if (found.password_hash !== passwordHash) {
      throw new Error('Incorrect password. Please try again.');
    }
    const profile: UserProfile = {
      id: found.id,
      full_name: found.full_name,
      email: found.email,
      phone: found.phone
    };
    this.set(SESSION_STORAGE_KEY, profile);
    return profile;
  }

  async signOut() {
    localStorage.removeItem(SESSION_STORAGE_KEY);
    if (supabase) {
      await supabase.auth.signOut().catch(() => {});
    }
  }

  // ── ENQUIRIES ──────────────────────────────────────────────
  async saveEnquiry(enquiry: any, userId?: string) {
    const payload = userId ? { ...enquiry, user_id: userId } : enquiry;
    if (supabase) {
      const { error } = await supabase.from('enquiries').insert([payload]);
      if (error) console.warn('Supabase enquiry error:', error.message);
    }
    const list = this.get<any[]>('jit_enquiries', []);
    list.unshift({ ...payload, id: 'enq_' + Date.now(), created_at: new Date().toISOString() });
    this.set('jit_enquiries', list.slice(0, 100));
  }

  getEnquiries() {
    return this.get<any[]>('jit_enquiries', []);
  }

  // ── CHAT SESSIONS & MESSAGES ───────────────────────────────
  async saveChatSession(
    messages: any[],
    sessionId?: string,
    userId?: string,
    title?: string
  ) {
    if (messages.length === 0) return;
    const sid = sessionId || 'session_' + Date.now();
    const firstUserMsg = messages.find((m) => m.sender === 'user');
    const sessionTitle =
      title ||
      (firstUserMsg ? firstUserMsg.text.slice(0, 48) : 'New Conversation');
    const preview =
      messages[messages.length - 1]?.text?.substring(0, 90) || 'Conversation';

    if (supabase && userId) {
      const { error } = await supabase.from('chat_sessions').upsert(
        [
          {
            session_id: sid,
            user_id: userId,
            title: sessionTitle,
            messages_count: messages.length,
            preview,
            updated_at: new Date().toISOString()
          }
        ],
        { onConflict: 'session_id' }
      );
      if (error) console.warn('Supabase session upsert warning:', error.message);
    }

    const history = this.get<any[]>('jit_chat_history', []);
    history.unshift({
      id: sid,
      date: new Date().toISOString(),
      messagesCount: messages.length,
      preview
    });
    this.set('jit_chat_history', history.slice(0, 30));
  }

  async saveChatMessage(
    sessionId: string,
    userId: string | undefined,
    msg: {
      id: string;
      sender: 'user' | 'bot' | 'system';
      text: string;
      timestamp: string;
      suggestions?: string[];
      reaction?: 'like' | 'dislike' | null;
    }
  ) {
    if (!supabase || !userId) return;
    const { error } = await supabase.from('chat_messages').insert([
      {
        id: msg.id,
        session_id: sessionId,
        user_id: userId,
        sender: msg.sender,
        message_text: msg.text,
        timestamp_label: msg.timestamp,
        suggestions: msg.suggestions || null,
        reaction: msg.reaction || null
      }
    ]);
    if (error) console.warn('Supabase message insert warning:', error.message);
  }

  async updateMessageReaction(
    messageId: string,
    reaction: 'like' | 'dislike' | null
  ) {
    if (!supabase) return;
    const { error } = await supabase
      .from('chat_messages')
      .update({ reaction })
      .eq('id', messageId);
    if (error) console.warn('Supabase reaction update warning:', error.message);
  }

  async loadUserChatSessions(userId: string): Promise<StoredChatSession[]> {
    if (!supabase) return [];
    const { data, error } = await supabase
      .from('chat_sessions')
      .select('session_id, title, preview, messages_count, updated_at')
      .eq('user_id', userId)
      .order('updated_at', { ascending: false })
      .limit(20);

    if (error) {
      console.warn('Supabase load sessions warning:', error.message);
      return [];
    }
    return (data || []) as StoredChatSession[];
  }

  async loadSessionMessages(sessionId: string) {
    if (!supabase) return [];
    const { data, error } = await supabase
      .from('chat_messages')
      .select('id, sender, message_text, timestamp_label, suggestions, reaction')
      .eq('session_id', sessionId)
      .order('created_at', { ascending: true });

    if (error) {
      console.warn('Supabase load messages warning:', error.message);
      return [];
    }
    return (data || []).map((row: any) => ({
      id: row.id,
      sender: row.sender,
      text: row.message_text,
      timestamp: row.timestamp_label || '',
      suggestions: row.suggestions || undefined,
      reaction: row.reaction || null
    }));
  }

  // ── ANALYTICS ──────────────────────────────────────────────
  getAnalytics() {
    const raw = this.get<any>('jit_analytics', null);
    if (raw) return raw;

    const initial = {
      totalChats: 1482,
      todayChats: 67,
      totalEnquiries: 384,
      todayVisitors: 215,
      popularQuestions: [
        { query: 'KCET Cutoff for CSE', count: 489, category: 'Admissions' },
        { query: 'Highest Placement Package', count: 412, category: 'Placements' },
        { query: 'Hostel Fees & Rooms', count: 320, category: 'Campus' },
        { query: 'COMEDK Eligibility & Process', count: 275, category: 'Admissions' },
        { query: 'Scholarship Schemes (SSP/NSP)', count: 198, category: 'Financial' },
        { query: 'AI & Data Science Labs', count: 165, category: 'Academics' }
      ],
      courseDemand: [
        { name: 'Computer Science (CSE)', value: 44, color: '#2563EB' },
        { name: 'AI & Machine Learning', value: 26, color: '#7C3AED' },
        { name: 'Information Science (ISE)', value: 14, color: '#06B6D4' },
        { name: 'Electronics & Comm (ECE)', value: 10, color: '#10B981' },
        { name: 'Other Branches & MBA', value: 6, color: '#F59E0B' }
      ]
    };
    this.set('jit_analytics', initial);
    return initial;
  }

  async incrementChatCount() {
    const analytics = this.getAnalytics();
    analytics.totalChats += 1;
    analytics.todayChats += 1;
    this.set('jit_analytics', analytics);

    if (supabase) {
      const today = new Date().toISOString().split('T')[0];
      const { data } = await supabase
        .from('analytics')
        .select('id, total_chats, today_chats')
        .eq('date', today)
        .maybeSingle();

      if (data) {
        await supabase
          .from('analytics')
          .update({
            total_chats: (data.total_chats || 0) + 1,
            today_chats: (data.today_chats || 0) + 1,
            updated_at: new Date().toISOString()
          })
          .eq('id', data.id);
      } else {
        await supabase.from('analytics').insert([
          {
            date: today,
            total_chats: analytics.totalChats,
            today_chats: 1,
            total_enquiries: analytics.totalEnquiries,
            today_visitors: 1
          }
        ]);
      }
    }
  }

  // ── STUDENT REVIEWS ────────────────────────────────────────
  async getReviews(): Promise<StudentReview[]> {
    const local = this.get<StudentReview[]>('jit_reviews', DEFAULT_REVIEWS);
    if (!supabase) return local;

    const { data, error } = await supabase
      .from('reviews')
      .select('id, reviewer_name, branch, rating, comment, created_at')
      .order('created_at', { ascending: false })
      .limit(30);

    if (error || !data || data.length === 0) {
      return local;
    }
    return data as StudentReview[];
  }

  async saveReview(
    review: { reviewer_name: string; branch: string; rating: number; comment: string },
    userId?: string
  ): Promise<StudentReview> {
    const newItem: StudentReview = {
      id: crypto.randomUUID(),
      reviewer_name: review.reviewer_name,
      branch: review.branch,
      rating: review.rating,
      comment: review.comment,
      created_at: new Date().toISOString()
    };

    const local = this.get<StudentReview[]>('jit_reviews', DEFAULT_REVIEWS);
    this.set('jit_reviews', [newItem, ...local].slice(0, 50));

    if (supabase) {
      const { data, error } = await supabase
        .from('reviews')
        .insert([{ ...review, user_id: userId || null }])
        .select('id, reviewer_name, branch, rating, comment, created_at')
        .single();
      if (!error && data) {
        return data as StudentReview;
      }
      if (error) console.warn('Supabase review insert warning:', error.message);
    }
    return newItem;
  }
}

export const dbStore = new LocalDataStore();
