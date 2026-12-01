<<<<<<< HEAD
# JIT Davangere — AI-Powered College Enquiry & Admission Platform 🎓

A modern, startup-grade SaaS enquiry platform and intelligent conversational AI advisor built for **Jain Institute of Technology (JIT), Davangere** (Affiliated to VTU Belagavi, Approved by AICTE, New Delhi, NAAC Accredited & ISO 9001:2015).

![JIT Davangere AI Platform Banner](/jit-icon.svg)

---

## 🌟 Key Highlights & Capabilities

### 1. 🤖 Conversational AI Assistant (Gemini API + JIT Knowledge Engine)
- **Official System Prompt Configuration**: Acts as the official virtual admission guide for Jain Institute of Technology.
- **Dual Engine Architecture**: Connects directly to Google's **Gemini 1.5 Flash** for generative conversational intelligence, with an intelligent built-in JIT Knowledge Base fallback for zero downtime.
- **Voice Input & Text-to-Speech**: Hands-free interaction via browser Speech Recognition (STT) and native Speech Synthesis (TTS).
- **Proactive Quick Questions**: Instant pills for KCET cutoffs, packages, hostel, and management quota procedures.
- **Micro-Interactions**: Thumbs up/down reactions, copy message to clipboard, and instant jump-to-bottom controls.
- **Chat Transcript Export**: Generates and downloads the entire chat session as a PDF using `jspdf`.

### 2. 🏛️ Comprehensive College Knowledge Base
Includes in-depth information on:
- **College Codes**: KCET (**E183**) & COMEDK (**E067**).
- **Academic Programs**: B.E. in CSE, AI & ML, ISE, ECE, EEE, Mechanical, Civil, and MBA with intake details, fee matrices, and eligibility thresholds.
- **Placements**: Amazon (₹24.5 LPA), top 20% average (₹10.4 LPA), overall average (₹6.2 LPA), 92% placement rate, and 140+ recruiting corporations.
- **Campus Living**: Boys' & Girls' hostel fees, Wi-Fi, dining mess, transport routes across Davangere, student clubs (CodeX, RoboVortex, Dhwani, Rotaract), and scholarships (SSP, NSP, Merit).

### 3. 🧭 Dedicated Admission Suite
- **Interactive Eligibility Checker**: Verifies 10+2 / PUC Physics and Mathematics scores against VTU/AICTE cutoffs (45% for GM, 40% for Reserved categories).
- **Smart Fee Calculator**: Real-time cost estimator accounting for tuition quotas (Govt KCET, COMEDK, Management), hostel accommodation, and merit concessions.
- **4-Step Admission Roadmap**: Clear milestone guide from entrance examination to option entry and campus reporting.
- **Document Verification Checklist**: Complete list of mandatory certificates required for college reporting.

### 4. 💼 Career & Placement Dashboard
- **Recruiter Matrix**: Filter companies by tier (**Dream**, **Tier-1**, **Core**) with average salary brackets and hire numbers.
- **Skill Pathway Guides**: High-demand tech stacks and certifications curated for full-stack, AI/ML, and embedded systems roles.

### 5. 📊 Real-Time Analytics & Admin Telemetry
- Real-time tracking of total chats, daily active visitors, course demand percentages, and most frequent inquiries.
- Application enquiry logs with student status tracking.

### 6. 🗄️ Supabase Cloud & Local Persistence
- **SQL Schema Ready**: Includes `supabase-schema.sql` with tables for `users`, `chat_history`, `enquiries`, `admissions`, `feedback`, and `analytics` with Row Level Security (RLS).
- **Zero-Config Fallback**: Features a local storage persistence layer allowing immediate testing without backend keys.
- **In-App API Key Modal**: Configure your Gemini API key and Supabase credentials on the fly without restarting the dev server.

---

## 🛠️ Tech Stack

- **Framework**: React 19 + TypeScript + Vite 6
- **Styling**: Tailwind CSS with custom Glassmorphism & Mesh gradients
- **Icons**: Lucide React
- **PDF Generation**: jsPDF
- **Cloud Database**: Supabase Client (`@supabase/supabase-js`)
- **AI Model**: Google Gemini API (`gemini-1.5-flash`)

---

## 🚀 Getting Started

### 1. Clone & Install
```bash
npm install
```

### 2. Environment Configuration (Optional)
Copy `.env.example` to `.env`:
```bash
VITE_GEMINI_API_KEY=your_gemini_api_key_here
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```
> **Tip**: You can also add your Gemini key directly via the **Key icon** in the top navigation bar.

### 3. Run Development Server
```bash
npm run dev
```

### 4. Build for Production
```bash
npm run build
```

---

## 🏢 College Details

- **Institution**: Jain Institute of Technology (JIT)
- **Location**: Near Veereshwara Punyashrama, Bada Cross, Davangere, Karnataka 577005
- **KEA KCET Code**: `E183`
- **COMEDK Code**: `E067`
- **Admissions Helpline**: +91 94808 49411 / +91 94808 49412
- **Website**: [www.jitd.in](https://www.jitd.in)
=======
# college-chatbot
An AI-powered college enquiry chatbot developed for Jain Institute of Technology, Davangere. The chatbot provides instant information about admissions, courses, departments, fees, placements, scholarships, campus facilities, KCET/COMEDK admissions, and student services through an interactive conversational interface.
>>>>>>> 293ed01e8cfc22a732bc60cf5b3bd691f9a9caa1
