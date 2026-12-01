-- ═══════════════════════════════════════════════════════════
-- JIT Davangere Chatbot — Complete Supabase Database Schema
-- Run this in: Supabase Dashboard → SQL Editor → New Query
-- ═══════════════════════════════════════════════════════════

-- ── 1. APP USERS TABLE (Instant Sign Up & Sign In) ──────────
create table if not exists app_users (
  id            uuid default gen_random_uuid() primary key,
  full_name     text not null,
  email         text unique not null,
  phone         text,
  password_hash text not null,
  created_at    timestamptz default now()
);

-- ── 2. ENQUIRIES TABLE ──────────────────────────────────────
create table if not exists enquiries (
  id              uuid default gen_random_uuid() primary key,
  user_id         uuid,
  student_name    text not null,
  email           text,
  phone           text,
  course_interest text,
  quota           text default 'KCET',
  message         text,
  status          text default 'New',
  created_at      timestamptz default now()
);

alter table enquiries drop constraint if exists enquiries_user_id_fkey;
alter table enquiries add column if not exists user_id uuid;

-- ── 3. CHAT SESSIONS TABLE ──────────────────────────────────
create table if not exists chat_sessions (
  id              uuid default gen_random_uuid() primary key,
  session_id      text unique not null,
  user_id         uuid,
  title           text default 'New Conversation',
  messages_count  integer default 0,
  preview         text,
  created_at      timestamptz default now(),
  updated_at      timestamptz default now()
);

alter table chat_sessions drop constraint if exists chat_sessions_user_id_fkey;
alter table chat_sessions add column if not exists user_id uuid;
alter table chat_sessions add column if not exists title text default 'New Conversation';
alter table chat_sessions add column if not exists updated_at timestamptz default now();

-- ── 4. CHAT MESSAGES TABLE ──────────────────────────────────
create table if not exists chat_messages (
  id              uuid default gen_random_uuid() primary key,
  session_id      text not null,
  user_id         uuid,
  sender          text not null,
  message_text    text not null,
  timestamp_label text,
  suggestions     jsonb,
  reaction        text,
  created_at      timestamptz default now()
);

alter table chat_messages drop constraint if exists chat_messages_user_id_fkey;

-- ── 5. ANALYTICS TABLE ──────────────────────────────────────
create table if not exists analytics (
  id              uuid default gen_random_uuid() primary key,
  date            date default current_date unique,
  total_chats     integer default 0,
  today_chats     integer default 0,
  total_enquiries integer default 0,
  today_visitors  integer default 0,
  updated_at      timestamptz default now()
);

-- ── 6. POPULAR QUESTIONS ────────────────────────────────────
create table if not exists popular_questions (
  id          uuid default gen_random_uuid() primary key,
  query       text not null,
  category    text,
  count       integer default 1,
  updated_at  timestamptz default now()
);

-- ── 7. STUDENT REVIEWS TABLE ────────────────────────────────
create table if not exists reviews (
  id            uuid default gen_random_uuid() primary key,
  user_id       uuid,
  reviewer_name text not null,
  branch        text default 'CSE',
  rating        integer not null check (rating >= 1 and rating <= 5),
  comment       text not null,
  created_at    timestamptz default now()
);

-- ── ROW LEVEL SECURITY ──────────────────────────────────────
alter table app_users         enable row level security;
alter table enquiries         enable row level security;
alter table chat_sessions     enable row level security;
alter table chat_messages     enable row level security;
alter table analytics         enable row level security;
alter table popular_questions enable row level security;
alter table reviews           enable row level security;

drop policy if exists "public_manage_reviews" on reviews;
create policy "public_manage_reviews" on reviews for all to anon, authenticated using (true) with check (true);

drop policy if exists "public_access_app_users" on app_users;
create policy "public_access_app_users" on app_users for all to anon, authenticated using (true) with check (true);

drop policy if exists "public_insert_enquiries" on enquiries;
drop policy if exists "public_select_enquiries" on enquiries;
create policy "public_insert_enquiries" on enquiries for insert to anon, authenticated with check (true);
create policy "public_select_enquiries" on enquiries for select to anon, authenticated using (true);

drop policy if exists "public_insert_sessions" on chat_sessions;
drop policy if exists "users_manage_own_sessions" on chat_sessions;
drop policy if exists "public_manage_sessions" on chat_sessions;
create policy "public_manage_sessions" on chat_sessions for all to anon, authenticated using (true) with check (true);

drop policy if exists "users_manage_own_messages" on chat_messages;
drop policy if exists "public_manage_messages" on chat_messages;
create policy "public_manage_messages" on chat_messages for all to anon, authenticated using (true) with check (true);

drop policy if exists "public_select_analytics" on analytics;
drop policy if exists "public_insert_analytics" on analytics;
drop policy if exists "public_update_analytics" on analytics;
create policy "public_select_analytics" on analytics for select to anon, authenticated using (true);
create policy "public_insert_analytics" on analytics for insert to anon, authenticated with check (true);
create policy "public_update_analytics" on analytics for update to anon, authenticated using (true);

drop policy if exists "public_select_questions" on popular_questions;
create policy "public_select_questions" on popular_questions for select to anon, authenticated using (true);

-- ── SEED DATA ───────────────────────────────────────────────
insert into analytics (date, total_chats, today_chats, total_enquiries, today_visitors)
values (current_date, 1482, 67, 384, 215)
on conflict (date) do nothing;
