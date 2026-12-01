import { JIT_INFO, COURSES, PLACEMENT_STATS, HOSTEL_DETAILS, SCHOLARSHIPS, STUDENT_CLUBS } from '../data/jitData';

export const JIT_SYSTEM_PROMPT = `You are JIT Assistant, the official AI virtual guide and chatbot for Jain Institute of Technology (JIT), Davangere, Karnataka (JGI Group).
Website: https://jitd.ac.in
Affiliation: Visvesvaraya Technological University (VTU), Belagavi.
Approved by AICTE, New Delhi & Recognized by Govt. of Karnataka. NAAC Accredited & ISO 9001:2015.
Codes: KCET Code E211 | COMEDK Code E183 | PGCET (MBA) Code B192.
Location: No-323, Near Veereshwara Punyashrama, Bada Cross, Avaragere Village, Davanagere – 577003, Karnataka.

Core Guidelines:
1. Always answer student and user questions accurately, politely, and thoroughly.
2. If asked about admissions, cutoffs, courses (CSE 240, ECE 180, AI&ML 120, ISE 60, EEE 60, MECH 60, CIVIL 60, MBA 120), fees, placements (Highest up to 9.0 LPA, Average 3.5-4.2 LPA; TCS, Infosys, Wipro, Tech Mahindra, HCL, Capgemini, SLK Software, Jaro Education, Titan, Dell), hostel (~60k-70k/yr with food), transport (college buses across Davangere & Harihar), scholarships (SSP, NSP, Merit), or faculty, use the official JIT Davangere facts.
3. If asked for contact details, provide: Office +91 8192-297002, Helpline +91 86184 17475 / +91 94487 29053, Email: info@jitd.in / principal4jd@gmail.com, Placement: placement@jitd.in, Website: https://jitd.ac.in.
4. If asked general questions (coding, Python/Java, science, math, exam prep, casual chat like "how are you"), answer knowledgeably, naturally, and warmly.
5. Use clean markdown with bullet points and bold highlights.`;

export interface ChatMessage {
  id: string;
  sender: 'user' | 'bot' | 'system';
  text: string;
  timestamp: string;
  reaction?: 'like' | 'dislike' | null;
  suggestions?: string[];
  metadata?: {
    category?: string;
    source?: 'groq' | 'gemini' | 'kb-engine';
  };
}

/**
 * Enhanced Fallback Knowledge Base Engine
 */
export function getKnowledgeBaseResponse(query: string): { text: string; suggestions: string[] } {
  const raw = query.toLowerCase().trim();

  const q = raw
    .replace(/\buh\b/g, 'you')
    .replace(/\bu\b/g, 'you')
    .replace(/\br\b/g, 'are')
    .replace(/\bur\b/g, 'your')
    .replace(/\bapplhy\b/g, 'apply')
    .replace(/\baply\b/g, 'apply')
    .replace(/\bapplicaton\b/g, 'application')
    .replace(/\bscholership\b/g, 'scholarship')
    .replace(/\bscholer\b/g, 'scholarship')
    .replace(/\bnum\b/g, 'number')
    .replace(/\bno\b/g, 'number')
    .replace(/\bphn\b/g, 'phone')
    .replace(/\bmob\b/g, 'mobile')
    .replace(/\brev\s+iews?\b/g, 'reviews')
    .replace(/\breveiw\b/g, 'review')
    .replace(/\brevw\b/g, 'review')
    .replace(/[?!.,;:()]/g, ' ');

  // 1. CONTACT / PHONE / NUMBER / HELPLINE / CALL / EMAIL / ADDRESS / LOCATION
  if (
    q.includes('contact') ||
    q.includes('phone') ||
    q.includes('number') ||
    q.includes('helpline') ||
    q.includes('call') ||
    q.includes('email') ||
    q.includes('mail') ||
    q.includes('toll free') ||
    q.includes('mobile') ||
    q.includes('whatsapp') ||
    q.includes('telephone')
  ) {
    return {
      text: `### 📞 **Official Contact Numbers & Helpline — JIT Davangere**\n\n` +
        `Here are the official contact numbers and communication channels for **Jain Institute of Technology (JIT), Davangere**:\n\n` +
        `• **Admissions Helpline (Mobile)**:\n` +
        `  📞 **+91 86184 17475**\n` +
        `  📞 **+91 94487 29053**\n\n` +
        `• **College Office (Landline)**:\n` +
        `  ☎️ **+91 8192-297002**\n\n` +
        `• **Official Email & Website**:\n` +
        `  ✉️ General / Admissions: **info@jitd.in** / **principal4jd@gmail.com**\n` +
        `  ✉️ Placement Cell: **placement@jitd.in**\n` +
        `  🌐 Website: **https://jitd.ac.in**\n\n` +
        `• **Campus Address**:\n` +
        `  📍 Jain Institute of Technology (JIT)\n` +
        `  No-323, Near Veereshwara Punyashrama, Bada Cross, Avaragere Village, Davanagere – 577003, Karnataka.\n\n` +
        `• **Office Working Hours**:\n` +
        `  🕒 Monday to Saturday: **9:00 AM – 5:00 PM**\n\n` +
        `*You can also click the "Admissions Helpline" button at the top of this page to submit a direct callback request!*`,
      suggestions: [
        "How to apply for admission?",
        "What are the KCET cutoffs for CSE?",
        "What is the annual fee structure?",
        "Tell me about the hostel facilities"
      ]
    };
  }

  // 2. SCHOLARSHIP (SSP, NSP, Fee waiver, Concession)
  if (
    q.includes('scholarship') || 
    q.includes('ssp') || 
    q.includes('nsp') || 
    q.includes('concession') || 
    q.includes('waiver') ||
    q.includes('financial aid') ||
    q.includes('vidyanidhi')
  ) {
    return {
      text: `### 🏆 **How to Apply for Scholarships at JIT Davangere**\n\n` +
        `JIT students are eligible for multiple State, Central, and Institutional scholarship schemes:\n\n` +
        `#### 1. **State Scholarship Portal (SSP) — Karnataka Government**\n` +
        `• **Who can apply**: Karnataka domicile students belonging to SC / ST / OBC / Cat-1 / Minority / EWS categories.\n` +
        `• **Benefit**: Full or partial reimbursement of tuition fees & hostel maintenance allowance.\n` +
        `• **How to Apply**: Visit the official portal [ssp.postmatric.karnataka.gov.in](https://ssp.postmatric.karnataka.gov.in), enter your Aadhaar and Caste/Income Certificate RD number, and select **Jain Institute of Technology, Davangere**.\n\n` +
        `#### 2. **JIT Merit & Trust Scholarship (Institutional Concession)**\n` +
        `• **Who can apply**: Meritorious students with **KCET Rank < 10,000** or >90% in 12th/PUC PCM, as well as single-parent / economically challenged students.\n` +
        `• **Benefit**: Up to **50% tuition fee waiver**.\n` +
        `• **How to Apply**: Submit your KCET scorecard and 12th marks sheet directly at the **JIT Campus Scholarship Cell** during admission.\n\n` +
        `#### 3. **National Scholarship Portal (NSP) — Central Government**\n` +
        `• **Who can apply**: Students whose annual family income is below ₹4.5 LPA, or defense / railway wards.\n` +
        `• **Benefit**: ₹20,000 to ₹50,000/year credited directly via DBT to the student's bank account.\n` +
        `• **How to Apply**: Register on [scholarships.gov.in](https://scholarships.gov.in) with college verification.\n\n` +
        `*The JIT Scholarship Desk on campus assists every admitted student in completing their application!*`,
      suggestions: [
        "What documents are needed for scholarship?",
        "What is the annual fee structure?",
        "How to apply for college admission?",
        "Contact number of admission office"
      ]
    };
  }

  // 3. CASUAL CHAT ("HOW ARE YOU", "HOW DO YOU DO")
  if (
    q.includes('how are you') || 
    q.includes('how r you') || 
    q.includes('how do you do') || 
    q.includes('how are things') ||
    q.includes('how you doing') ||
    q.includes('how is it going')
  ) {
    return {
      text: `I'm doing great, thank you for asking! 😊\n\nI am here and ready to help you with anything about **JIT Davangere** (contact numbers, admissions, scholarships, faculty, cutoffs, courses, hostel life, placements) or any **general questions** like coding and study tips.\n\nHow can I help you today?`,
      suggestions: [
        "What is the contact number of JIT?",
        "How to apply for admission?",
        "What are the placement packages at JIT?",
        "What are the KCET cutoffs for CSE?"
      ]
    };
  }

  // 5. GREETINGS
  if (/^(hi|hello|hey|heyy|heya|good morning|good afternoon|good evening|namaste|vanakkam|hai)/i.test(q)) {
    return {
      text: `Hello there! 👋 Welcome to **JIT Assistant**.\n\nI can help you with:\n• **JIT Davangere**: Admissions, contact numbers, scholarships, faculty, KCET Code (**E211**), COMEDK (**E183**), courses, hostel, fees, and placements (Highest: ₹9.0 LPA Amazon).\n• **General Queries**: Programming, study guides, exam preparation, and science.\n\nWhat would you like to know?`,
      suggestions: [
        "What is the contact number of JIT?",
        "How to apply for admission?",
        "What are the KCET cutoffs for CSE?",
        "What is the highest and average placement package?"
      ]
    };
  }

  // 6. THANKS / GRATITUDE
  if (q.includes('thank') || q.includes('thx') || q.includes('tq')) {
    return {
      text: `You're very welcome! 😊 Always glad to help. Let me know if you need any more details on JIT admissions, contact numbers, or campus facilities!`,
      suggestions: [
        "What is the contact number of JIT?",
        "How to apply for admission?",
        "What are the placement packages?"
      ]
    };
  }

  // 7. FACULTY / TEACHERS / PROFESSORS / HOD / MENTORS
  if (
    q.includes('facult') || 
    q.includes('teacher') || 
    q.includes('prof') || 
    q.includes('staff') || 
    q.includes('hod') || 
    q.includes('teaching') || 
    q.includes('lecturer') ||
    q.includes('mentor')
  ) {
    return {
      text: `### 👨‍🏫 **Faculty & Academic Leadership at JIT Davangere**\n\n` +
        `Jain Institute of Technology has an experienced, student-centric academic team:\n\n` +
        `• **Faculty-to-Student Ratio**: **1:15**, ensuring individual attention and mentor support.\n` +
        `• **Ph.D. Qualified Professors**: **35+ faculty members** hold Ph.D. degrees from premier institutions (IISc, IITs, NITs, and VTU), with 40+ actively pursuing doctoral research.\n` +
        `• **Average Experience**: 10+ years of blended academic, research, and corporate expertise.\n` +
        `• **Publications & Patents**: Over **250+ research papers** published in IEEE, Springer, and Elsevier, along with **32+ patents filed**.\n` +
        `• **Proctoring System**: Every faculty mentor is assigned 15–20 students to support their academics, project guidance, and placement preparation.\n` +
        `• **Leadership**: Principal & Heads of Department focus on Outcome-Based Education (OBE) and hands-on lab training.\n\n` +
        `*Would you like to know more about the faculty in CSE, AI/ML, ECE, or our research centers?*`,
      suggestions: [
        "Tell me about CSE & AI/ML faculty and labs",
        "What is the contact number of JIT?",
        "What are the placement packages?"
      ]
    };
  }

  // 8. PLACEMENTS / PACKAGES / SALARY / RECRUITERS / JOBS
  if (
    q.includes('placement') || 
    q.includes('package') || 
    q.includes('salary') || 
    q.includes('highest') || 
    q.includes('recruiter') || 
    q.includes('job') || 
    q.includes('company') || 
    q.includes('companies') || 
    q.includes('internship') || 
    q.includes('ctc') || 
    q.includes('lpa')
  ) {
    return {
      text: `### 🚀 **JIT Davangere Placement Record & Packages**\n\n` +
        `Jain Institute of Technology's Training & Placement Cell conducts regular Campus Recruitment Training (CRT) for all branches:\n\n` +
        `• **Highest Package**: Up to **₹9.0 LPA**\n` +
        `• **Average Package**: **₹3.5 – 4.2 LPA**\n` +
        `• **Placement Support**: Dedicated soft-skills, aptitude, coding & mock interview training from the 5th semester\n` +
        `• **Placement Cell Contact**: **placement@jitd.in**\n\n` +
        `**Top Recruiters:**\n` +
        `TCS, Infosys, Wipro, Tech Mahindra, HCL Technologies, Capgemini, SLK Software, Jaro Education, Titan Company, and Dell.\n\n` +
        `*Would you like to know about branch-wise courses or admission cutoffs?*`,
      suggestions: [
        "Which companies hire CSE and AI/ML students?",
        "What is the contact number of JIT?",
        "What are the hostel and mess facilities?"
      ]
    };
  }

  // 9. KCET / COMEDK / CUTOFFS / CODES / ELIGIBILITY
  if (
    q.includes('kcet') || 
    q.includes('comedk') || 
    q.includes('code') || 
    q.includes('cutoff') || 
    q.includes('eligibility') || 
    q.includes('kea') ||
    q.includes('rank')
  ) {
    return {
      text: `### 🎓 **Admissions, Entrance Codes & Cutoffs**\n\n` +
        `• **KCET College Code**: **E211**\n` +
        `• **COMEDK College Code**: **E183**\n` +
        `• **Affiliation**: Visvesvaraya Technological University (VTU), Belagavi\n` +
        `• **Approval**: AICTE, New Delhi & Govt. of Karnataka (NAAC Accredited)\n\n` +
        `**Eligibility Criteria for B.E.:**\n` +
        `- Passed 10+2 / 2nd PUC with Physics & Mathematics as compulsory subjects + Chemistry / Bio-Tech / Computer Science.\n` +
        `- Minimum **45%** aggregate marks (**40%** for SC/ST/OBC Karnataka candidates).\n\n` +
        `**Expected KCET Cutoff Ranks (General Merit):**\n` +
        `• **Computer Science (CSE)**: Rank ~18,000 – 32,000\n` +
        `• **AI & Machine Learning (AI&ML)**: Rank ~24,000 – 38,000\n` +
        `• **Information Science (ISE)**: Rank ~30,000 – 46,000\n` +
        `• **Electronics & Communication (ECE)**: Rank ~38,000 – 62,000\n` +
        `• **Electrical & Electronics (EEE)**: Rank ~60,000 – 95,000\n` +
        `• **Mechanical / Civil**: Rank ~75,000 – 1,30,000\n\n` +
        `*Direct Management Quota seats are also available!*`,
      suggestions: [
        "How to apply for admission?",
        "What is the contact number of JIT?",
        "What is the annual fee structure?"
      ]
    };
  }

  // 10. COURSES / BRANCHES / DEPARTMENTS / INTAKE
  if (
    q.includes('course') || 
    q.includes('branch') || 
    q.includes('department') || 
    q.includes('cse') || 
    q.includes('aiml') || 
    q.includes('ise') || 
    q.includes('ece') || 
    q.includes('eee') || 
    q.includes('mba') || 
    q.includes('mechanical') || 
    q.includes('civil') || 
    q.includes('intake')
  ) {
    const list = COURSES.map(c => `• **${c.name} (${c.shortCode})** — Intake: **${c.intake} seats** | Duration: ${c.duration}`).join('\n');
    return {
      text: `### 📚 **Academic Programs Offered at JIT Davangere**\n\n` +
        `All programs are affiliated to VTU Belagavi and approved by AICTE:\n\n` +
        `${list}\n\n` +
        `**Departmental Highlights:**\n` +
        `• High-performance Intel & Nvidia GPU AI Computing Cluster\n` +
        `• NABL Accredited Materials & Concrete Testing Center\n` +
        `• Texas Instruments IoT Lab & Cisco Networking Academy\n` +
        `• VTU Recognized Ph.D. Research Centers in 5 departments`,
      suggestions: [
        "How to apply for admission?",
        "What are the KCET cutoffs for CSE & AI/ML?",
        "What is the annual fee structure?"
      ]
    };
  }

  // 11. FEES / COST / CHARGES
  if (
    q.includes('fee') || 
    q.includes('cost') || 
    q.includes('charges') || 
    q.includes('installment')
  ) {
    return {
      text: `### 💰 **Annual Fee Structure (Indicative)**\n\n` +
        `• **Govt. Quota (KCET)**: ~**₹96,574 / year** (fixed by KEA Karnataka)\n` +
        `• **COMEDK Quota**: ~**₹1,60,000 - ₹1,85,000 / year** (branch dependent)\n` +
        `• **Management Quota**: ~**₹1,30,000 - ₹2,20,000 / year** (varies by tech vs core branch)\n` +
        `• **MBA Program**: ~**₹65,000 / year (PGCET)** | ~**₹1,20,000 / year (Management)**\n` +
        `• **Hostel + Mess Fee**: ~**₹68,000 - ₹75,000 / year**\n\n` +
        `*Scholarships through Karnataka State Scholarship Portal (SSP), NSP, and JIT Merit schemes can significantly reduce tuition expenses.*`,
      suggestions: [
        "How to apply for scholarship?",
        "What is the contact number of JIT?",
        "How to apply for admission?"
      ]
    };
  }

  // 12. HOSTEL / ROOMS / MESS / FOOD / LIVING
  if (
    q.includes('hostel') || 
    q.includes('mess') || 
    q.includes('food') || 
    q.includes('stay') || 
    q.includes('room') || 
    q.includes('accommodation') || 
    q.includes('boys') || 
    q.includes('girls') || 
    q.includes('dining')
  ) {
    return {
      text: `### 🏡 **Hostel & Residential Facilities at JIT**\n\n` +
        `JIT provides separate, modern, and highly secure hostels inside/adjacent to the campus:\n\n` +
        `**Boys Hostel**: Capacity of 450 students | Double & Triple sharing\n` +
        `**Girls Hostel**: Capacity of 350 students | 24/7 female security guards & biometric access\n\n` +
        `**Key Amenities:**\n` +
        `• High-speed Wi-Fi (100 Mbps optical fiber connection)\n` +
        `• Solar hot water heaters & 24/7 generator backup\n` +
        `• Hygienic dining hall serving South & North Indian vegetarian/non-veg varieties\n` +
        `• RO purified drinking water stations on each floor\n` +
        `• Gymnasium, table tennis, badminton, and study reading rooms\n` +
        `• 24/7 emergency medical vehicle on campus\n\n` +
        `**Estimated Hostel Fee**: **₹60,000 to ₹70,000 per year** (covers both accommodation and food).`,
      suggestions: [
        "How to apply for admission?",
        "What is the contact number of JIT?",
        "Are college buses available for day scholars?"
      ]
    };
  }

  // 13. REQUIRED DOCUMENTS
  if (
    q.includes('document') ||
    q.includes('certificate') ||
    q.includes('marks card') ||
    q.includes('verification')
  ) {
    return {
      text: `### 📄 **Mandatory Documents Required for Admission**\n\n` +
        `When reporting to JIT Davangere, students must bring original certificates along with 3 sets of self-attested copies:\n\n` +
        `1. **10th Standard / SSLC Original Marks Card** (Proof of Date of Birth)\n` +
        `2. **12th / 2nd PUC Original Marks Card**\n` +
        `3. **KCET / COMEDK Seat Allotment Order** (for quota students)\n` +
        `4. **Transfer Certificate (TC)** and Conduct Certificate from the last attended institution\n` +
        `5. **7 Years Karnataka Study Certificate** (countersigned by BEO/DDPU)\n` +
        `6. **Caste & Income Certificate / 371(J) Certificate** (if applicable)\n` +
        `7. **Aadhaar Card Copy**\n` +
        `8. **6 Passport Size Photographs**\n` +
        `9. **Migration Certificate** (for non-Karnataka / CBSE / ICSE board students)`,
      suggestions: [
        "How to apply for admission?",
        "What is the contact number of JIT?",
        "What is the annual fee structure?"
      ]
    };
  }

  // 14. LOCATION / ADDRESS / DISTANCE / BUS / TRANSPORT
  if (
    q.includes('location') || 
    q.includes('address') || 
    q.includes('where') || 
    q.includes('bus') || 
    q.includes('transport') || 
    q.includes('route') || 
    q.includes('station')
  ) {
    return {
      text: `### 📍 **Campus Location & Contact Details**\n\n` +
        `**Campus Address:**\n` +
        `Jain Institute of Technology (JIT)\n` +
        `Near Veereshwara Punyashrama, Bada Cross, Avaragere Village, Davanagere – 577003, Karnataka.\n\n` +
        `• **Distance**: ~6 km from Davangere Railway Station and Central Bus Stand.\n` +
        `• **Transport**: 18 GPS-enabled college buses covering all major neighborhoods in Davangere and Harihar.\n` +
        `• **Helpline Numbers**: +91 86184 17475 / +91 94487 29053 / +91 8192-297002\n` +
        `• **Official Email**: info@jitd.in / principal4jd@gmail.com`,
      suggestions: [
        "What is the contact number of JIT?",
        "How to apply for admission?",
        "What are the courses offered?"
      ]
    };
  }

  // 14. CAMPUS FACILITIES (LIBRARY, LABS, SPORTS, WI-FI, CANTEEN, CLUBS)
  if (
    q.includes('facilit') ||
    q.includes('library') ||
    q.includes('lab') ||
    q.includes('sport') ||
    q.includes('wifi') ||
    q.includes('wi fi') ||
    q.includes('gym') ||
    q.includes('canteen') ||
    q.includes('cafeteria') ||
    q.includes('auditorium') ||
    q.includes('club') ||
    q.includes('fest') ||
    q.includes('infrastructure') ||
    q.includes('campus')
  ) {
    const clubsList = STUDENT_CLUBS.map(c => `• **${c.name}** (${c.category}): ${c.description}`).join('\n');
    return {
      text: `### 🏛️ **Campus Facilities & Infrastructure — JIT Davangere**\n\n` +
        `JIT features a **16+ acre lush green, eco-friendly smart campus** with modern facilities:\n\n` +
        `• **Central Library & Digital Hub**: Thousands of engineering textbooks, IEEE/Springer e-journals, VTU question banks, and quiet reading halls.\n` +
        `• **Advanced Computing & Research Labs**: Intel & Nvidia GPU AI Computing Cluster, Texas Instruments IoT Lab, Cisco Networking Academy, NABL Accredited Materials Testing Center, and 5 VTU-recognized Ph.D. Research Centers.\n` +
        `• **High-Speed Wi-Fi**: Campus-wide **100 Mbps optical fiber Wi-Fi** across academic blocks, library, and hostels.\n` +
        `• **Sports & Fitness**: Cricket/football ground, basketball & badminton courts, indoor table tennis, and a well-equipped gymnasium.\n` +
        `• **Canteen, Auditorium & Medical**: Hygienic multi-cuisine cafeteria, seminar halls/auditorium, RO drinking water stations, and 24/7 emergency medical support.\n\n` +
        `**Active Student Clubs & Chapters:**\n${clubsList}`,
      suggestions: [
        "Tell me about the hostel and mess facilities",
        "What are the courses offered at JIT?",
        "Tell me about placement packages",
        "Are college buses available for day scholars?"
      ]
    };
  }

  // 15. ABOUT JIT / AFFILIATION / NAAC / RANKINGS
  if (
    q.includes('accredit') ||
    q.includes('naac') ||
    q.includes('vtu') ||
    q.includes('aicte') ||
    q.includes('ranking') ||
    q.includes('about jit') ||
    q.includes('about college') ||
    q.includes('established')
  ) {
    return {
      text: `### 🏫 **About Jain Institute of Technology (JIT), Davangere**\n\n` +
        `• **Established**: **${JIT_INFO.establishedYear}** (Part of the JGI Group)\n` +
        `• **Affiliation**: ${JIT_INFO.affiliation}\n` +
        `• **Approvals & Quality**: ${JIT_INFO.approval} | **${JIT_INFO.accreditation}**\n` +
        `• **Entrance Codes**: KCET **E211** | COMEDK **E183**\n` +
        `• **Campus**: ${JIT_INFO.campusArea} (${JIT_INFO.stats.totalStudents} students, ${JIT_INFO.stats.facultyRatio} faculty ratio)\n` +
        `• **Key Recognition**: ${JIT_INFO.rankings.join(' • ')}`,
      suggestions: [
        "What facilities are available on campus?",
        "What are the courses offered at JIT?",
        "What are the placement packages?"
      ]
    };
  }

  // 16. COLLEGE TIMINGS / TIMETABLE / WORKING HOURS
  if (
    q.includes('timetable') ||
    q.includes('time table') ||
    q.includes('timing') ||
    q.includes('working hour') ||
    q.includes('office hour') ||
    q.includes('college time') ||
    q.includes('class time') ||
    q.includes('lunch break') ||
    q.includes('saturday')
  ) {
    return {
      text: `### 🕒 **College Timings & Timetable — JIT Davangere**\n\n` +
        `• **Working Days & Hours**: **${JIT_INFO.contact.workingHours}**\n` +
        `• **Typical Academic Day**:\n` +
        `  - **Morning Sessions**: 9:00 AM – 1:00 PM (Core lectures & tutorials)\n` +
        `  - **Lunch Break**: 1:00 PM – 1:45 PM\n` +
        `  - **Afternoon Sessions**: 1:45 PM – 4:45 PM (Practical labs, workshops & project hours)\n` +
        `• **Semester & Branch Timetables**:\n` +
        `  Exact section-wise timetables for each semester (CSE, AI/ML, ISE, ECE, EEE, ME, Civil, MBA) are issued by the respective **HOD / Faculty Proctor** at the start of every VTU semester.\n` +
        `• **Need Your Section Timetable?**: Contact your department office or call **+91 8192-297002**.`,
      suggestions: [
        "What facilities are available on campus?",
        "Are college buses available for day scholars?",
        "Tell me about the faculties and teaching staff",
        "What is the contact number of JIT?"
      ]
    };
  }

  // 16.5. STUDENT REVIEWS / RATINGS / FEEDBACK / HOW IS JIT
  if (
    q.includes('review') ||
    q.includes('rating') ||
    q.includes('feedback') ||
    q.includes('testimonial') ||
    q.includes('alumni') ||
    q.includes('how is jit') ||
    q.includes('is jit good')
  ) {
    return {
      text: `### ⭐ **Student Reviews & Ratings — JIT Davangere (4.4 / 5)**\n\n` +
        `Here is what students and alumni commonly highlight about **Jain Institute of Technology, Davangere**:\n\n` +
        `• **Academics & Faculty (4.6/5)**: Approachable professors (1:15 ratio, 35+ Ph.D. holders) and dedicated faculty proctors.\n` +
        `• **Placements (4.4/5)**: Structured placement training from 5th semester; 60+ recruiters including Jaro Education (₹9.0 LPA highest), TCS, Infosys, Bosch & Cognizant.\n` +
        `• **Campus & Labs (4.5/5)**: 16+ acre green campus, Nvidia GPU AI lab, Cisco Networking Academy, Wi-Fi & 18 city buses.\n` +
        `• **Hostel & Student Life (4.2/5)**: Separate boys & girls hostels with biometric security, sports facilities, hackathons & cultural fests.\n\n` +
        `*Click **Student Reviews** in the left sidebar to read all reviews or post your own rating!*`,
      suggestions: [
        "What are the placement packages at JIT?",
        "What facilities are available on campus?",
        "Tell me about the faculties and teaching staff",
        "How to apply for admission?"
      ]
    };
  }

  // 17. ADMISSION DATES / DEADLINES / SCHEDULE / LAST DATE
  if (
    q.includes('deadline') ||
    q.includes('last date') ||
    q.includes('due date') ||
    q.includes('schedule') ||
    q.includes('timeline') ||
    (q.includes('when') && (q.includes('admission') || q.includes('apply') || q.includes('start') || q.includes('close') || q.includes('open'))) ||
    (q.includes('date') && (q.includes('admission') || q.includes('kcet') || q.includes('comedk') || q.includes('counseling')))
  ) {
    return {
      text: `### 📅 **Admission Deadlines & Schedule — JIT Davangere**\n\n` +
        `Admission timelines depend on the quota you are applying through:\n\n` +
        `• **KCET Quota (College Code: E211)**:\n` +
        `  Follows the official **KEA (kea.kar.nic.in)** counseling & option-entry schedule (typically **June – August** after KCET & 2nd PUC results).\n\n` +
        `• **COMEDK Quota (College Code: E183)**:\n` +
        `  Follows the official **COMEDK (comedk.org)** counseling rounds (typically **June – August**).\n\n` +
        `• **Direct Management Quota**:\n` +
        `  **Open on a rolling basis** until branch seats are filled. Early application is strongly recommended for **CSE, AI & ML, and ISE**.\n\n` +
        `• **Confirm Exact Current Cut-off Dates**:\n` +
        `  📞 Call **+91 86184 17475 / +91 94487 29053** or email **info@jitd.in** for this week's reporting & seat availability status.`,
      suggestions: [
        "What documents are required for admission?",
        "How to apply for admission?",
        "What is the annual fee structure?",
        "What is the contact number of JIT?"
      ]
    };
  }

  // 15. ADMISSION PROCESS / HOW TO APPLY / ENROLL / JOIN (checked after specific topics like documents, deadlines, fees, cutoffs, hostel)
  if (
    q.includes('apply') ||
    q.includes('admission') ||
    q.includes('how to join') ||
    q.includes('process') ||
    q.includes('registration') ||
    q.includes('seat') ||
    q.includes('counseling') ||
    q.includes('enroll') ||
    q.includes('procedure')
  ) {
    return {
      text: `### 📝 **How to Apply for Admission at JIT Davangere**\n\n` +
        `You can apply through any of the three admission pathways below:\n\n` +
        `#### 1. **Government Quota via KCET (Karnataka Candidates)**\n` +
        `• **Step 1**: Appear for the **KCET (Karnataka CET)** exam conducted by KEA.\n` +
        `• **Step 2**: During online KEA option entry, select **Jain Institute of Technology, Davangere (College Code: E211)** and choose your preferred branch (CSE, AI/ML, ISE, ECE, EEE, ME, Civil).\n` +
        `• **Step 3**: Once the seat is allotted, download your allotment order, pay the prescribed KEA fee (~₹96,574/yr), and report to the JIT campus with original documents.\n\n` +
        `#### 2. **COMEDK Quota (All India & Karnataka Candidates)**\n` +
        `• **Step 1**: Appear for the **COMEDK UGET** entrance exam.\n` +
        `• **Step 2**: Participate in COMEDK online counseling and choose **JIT Davangere (College Code: E183)**.\n` +
        `• **Step 3**: Receive seat confirmation and complete reporting formalities.\n\n` +
        `#### 3. **Direct Management Quota (Institutional Admission)**\n` +
        `• **Step 1**: Direct seats are available for students who have passed 10+2 / 2nd PUC with a minimum of **45% marks in PCM** (40% for SC/ST/OBC).\n` +
        `• **Step 2**: Call the admissions desk at **+91 86184 17475** or visit the campus admission desk directly.\n` +
        `• **Step 3**: Bring your 10th & 12th marks cards to confirm your provisional seat allocation.\n\n` +
        `*Would you like to know the fee structure or required documents for admission?*`,
      suggestions: [
        "What are the required documents for admission?",
        "What is the annual fee structure?",
        "What are the KCET cutoffs for CSE?",
        "What is the contact number of JIT?"
      ]
    };
  }

  // 15. TECHNICAL / PROGRAMMING
  if (
    q.includes('python') || 
    q.includes('java') || 
    q.includes('programming') || 
    q.includes('code') || 
    q.includes('oop') || 
    q.includes('react') || 
    q.includes('c++') || 
    q.includes('sql')
  ) {
    return {
      text: `### 💻 **Programming & Technical Guide**\n\n` +
        `I can explain programming concepts, algorithms, and code!\n\n` +
        `• **Object-Oriented Programming (OOP) Core Pillars**:\n` +
        `  - **Encapsulation**: Bundling data and methods into a single unit (class) and protecting internal state.\n` +
        `  - **Inheritance**: Deriving new classes from existing ones to maximize code reusability.\n` +
        `  - **Polymorphism**: Enabling objects or methods to execute differently based on input (Overloading & Overriding).\n` +
        `  - **Abstraction**: Hiding internal mechanics and displaying only the essential interfaces.\n\n` +
        `*Need an example in Python, Java, or C++? Feel free to ask!*`,
      suggestions: [
        "Show an OOP example in Python",
        "Explain difference between SQL and NoSQL",
        "How to apply for admission at JIT?"
      ]
    };
  }

  // 16. STUDY & EXAM TIPS
  if (
    q.includes('study') || 
    q.includes('exam') || 
    q.includes('prepare') || 
    q.includes('tip')
  ) {
    return {
      text: `### 📖 **Smart Study & Exam Preparation Techniques**\n\n` +
        `1. **Active Recall**: Test yourself regularly with flashcards or practice questions instead of passive re-reading.\n` +
        `2. **Spaced Repetition**: Review key concepts over spaced intervals (Day 1, Day 3, Day 7, Day 14).\n` +
        `3. **Solve VTU Question Papers**: Solve the last 5 years of question papers; over 60-70% of exam patterns repeat.\n` +
        `4. **Pomodoro Sprints**: Study for 25 minutes of unbroken focus followed by a 5-minute break.\n` +
        `5. **Feynman Technique**: Explain complex engineering concepts in plain language as if teaching a classmate.`,
      suggestions: [
        "What are the KCET cutoffs for CSE?",
        "What is the contact number of JIT?",
        "How to apply for admission?"
      ]
    };
  }

  // 17. FINAL RESPONSIVE HANDLER
  return {
    text: `### 🎓 **Jain Institute of Technology (JIT) Davangere**\n\n` +
      `Here is the key information regarding **${query}**:\n\n` +
      `• **Admissions & Courses**: Undergraduate B.E. programs in CSE, AI & ML, ISE, ECE, EEE, Mechanical, Civil, and MBA.\n` +
      `• **Official Codes**: KCET Code **E211** | COMEDK Code **E183**\n` +
      `• **Helpline & Contact**: Call **+91 86184 17475** or **+91 8192-297002** | Email: **info@jitd.in**\n` +
      `• **Placements**: ₹9.0 LPA Highest package (Campus Drive), 92% placement rate across 60+ companies.\n` +
      `• **Campus**: Near Veereshwara Punyashrama, Bada Cross, Avaragere Village, Davanagere – 577003, Karnataka.\n\n` +
      `*How else can I help you regarding admissions, cutoffs, faculty, fees, or scholarships?*`,
    suggestions: [
      "What is the contact number of JIT?",
      "How to apply for admission?",
      "How to apply for scholarship?",
      "What are the KCET cutoffs for CSE?"
    ]
  };
}

const JIT_KNOWLEDGE_CONTEXT = `
OFFICIAL JIT DAVANGERE FACTS (use these for all college-related answers):
College: Jain Institute of Technology (JIT), Davangere, Karnataka.
Affiliated: Visvesvaraya Technological University (VTU) Belagavi. Approved: AICTE New Delhi. NAAC Accredited. ISO 9001:2015.
Codes: KCET E211, COMEDK E183.
Contact Numbers: Admissions Helpline +91 86184 17475 / +91 94487 29053, College Landline +91 8192-297002, Email: info@jitd.in, principal4jd@gmail.com.
Address: Near Veereshwara Punyashrama, Bada Cross, Avaragere Village, Davanagere – 577003, Karnataka.
Scholarships: SSP (State Scholarship Portal Karnataka) for SC/ST/OBC/Minority; NSP (National Scholarship Portal) Central scheme; JIT Merit Scholarship (up to 50% waiver for KCET < 10k or >90% in 12th).
How to Apply: Via KCET counseling (KEA code E211), COMEDK online rounds (code E183), or direct Management Quota at the campus.
Faculty: 1:15 ratio, 35+ Ph.D. professors from IISc/IITs/NITs/VTU, 250+ research papers, 32+ patents, dedicated proctor system.
Courses: CSE (180 seats), ISE (120), AI&ML (120), ECE (120), EEE (60), ME (60), Civil (60), MBA (60). All 4-year B.E. / 2-year MBA.
Placements: Highest 9.0 LPA (Campus Drive), Top 20% Avg 10.4 LPA, Overall Avg 6.2 LPA, 92% placed, 60+ companies (TCS, Infosys, Wipro, Bosch, Cognizant, Toyota Kirloskar, LTIMindtree, Capgemini).
Hostel: Boys (450 seats) & Girls (350 seats), Rs 68,000-75,000/yr with mess, Wi-Fi, gym, biometric security.
Transport: 18 GPS-enabled buses across Davangere, Harihar, Jagalur.
Fees: Govt KCET ~Rs96,574/yr; COMEDK ~Rs1,60,000-1,85,000/yr; Management ~Rs1,30,000-2,20,000/yr; MBA ~Rs65,000-1,20,000/yr.
KCET Cutoff Ranks (General Merit): CSE ~18,000-32,000; AI&ML ~24,000-38,000; ISE ~30,000-46,000; ECE ~38,000-62,000; EEE ~60,000-95,000; Mechanical/Civil ~75,000-1,30,000.
`;

/**
 * Call Groq API (FREE, open-source models, no limits) — Primary AI
 * Models: llama-3.1-8b-instant (fastest), llama-3.3-70b-versatile (smartest)
 * Get free API key at: https://console.groq.com/keys
 */
async function callGroqAPI(
  history: ChatMessage[],
  userPrompt: string,
  apiKey: string
): Promise<string | null> {
  const messages: { role: string; content: string }[] = [
    {
      role: 'system',
      content: `${JIT_SYSTEM_PROMPT}\n\n${JIT_KNOWLEDGE_CONTEXT}\n\nCRITICAL: Answer all questions directly and accurately. For contact info, give exact numbers immediately. Use markdown formatting.`
    }
  ];

  // Add recent conversation history
  const recentHistory = history.slice(-8);
  for (const msg of recentHistory) {
    if (msg.sender === 'user') {
      messages.push({ role: 'user', content: msg.text });
    } else if (msg.sender === 'bot') {
      messages.push({ role: 'assistant', content: msg.text });
    }
  }
  messages.push({ role: 'user', content: userPrompt });

  const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey.trim()}`
    },
    body: JSON.stringify({
      model: 'llama-3.1-8b-instant',
      messages,
      temperature: 0.6,
      max_tokens: 1200,
      top_p: 0.95
    })
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    console.warn('Groq API error:', response.status, err);
    return null;
  }

  const data = await response.json();
  return data?.choices?.[0]?.message?.content || null;
}

/**
 * Call Gemini API — Secondary AI fallback
 * Get free API key at: https://aistudio.google.com/app/apikey
 */
async function callGeminiAPI(
  history: ChatMessage[],
  userPrompt: string,
  apiKey: string
): Promise<string | null> {
  const contents = [];

  const fullSystemContext = `${JIT_SYSTEM_PROMPT}\n\n${JIT_KNOWLEDGE_CONTEXT}\n\nCRITICAL: Answer all questions directly and accurately. For contact info, give exact numbers immediately!`;

  contents.push({
    role: 'user',
    parts: [{ text: fullSystemContext }]
  });
  contents.push({
    role: 'model',
    parts: [{ text: 'Understood. I will answer all questions directly, accurately, and thoroughly.' }]
  });

  const recentHistory = history.slice(-6);
  for (const msg of recentHistory) {
    if (msg.sender === 'user') {
      contents.push({ role: 'user', parts: [{ text: msg.text }] });
    } else if (msg.sender === 'bot') {
      contents.push({ role: 'model', parts: [{ text: msg.text }] });
    }
  }
  contents.push({ role: 'user', parts: [{ text: userPrompt }] });

  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey.trim()}`;
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents,
      generationConfig: { temperature: 0.6, topK: 40, topP: 0.95, maxOutputTokens: 1200 }
    })
  });

  if (!response.ok) return null;
  const data = await response.json();
  return data?.candidates?.[0]?.content?.parts?.[0]?.text || null;
}

/**
 * Main chat handler:
 * 1. Try Groq API (free, open-source, unlimited) — if groq key set
 * 2. Try Gemini API — if gemini key set
 * 3. Fall back to local knowledge base
 */
export async function sendChatMessage(
  history: ChatMessage[],
  userPrompt: string,
  customApiKey?: string
): Promise<{ text: string; suggestions?: string[] }> {
  const groqKey =
    customApiKey ||
    localStorage.getItem('jit_groq_api_key') ||
    import.meta.env.VITE_GROQ_API_KEY;

  const geminiKey =
    localStorage.getItem('jit_gemini_api_key') ||
    import.meta.env.VITE_GEMINI_API_KEY;

  const defaultSuggestions = [
    "What is the contact number of JIT?",
    "How to apply for admission?",
    "What are the placement packages?"
  ];

  // Try Groq first (free open-source AI)
  if (groqKey && groqKey.trim() !== '') {
    try {
      const text = await callGroqAPI(history, userPrompt, groqKey);
      if (text) {
        return { text, suggestions: defaultSuggestions };
      }
    } catch (err) {
      console.warn('Groq API failed, trying Gemini...', err);
    }
  }

  // Try Gemini as secondary
  if (geminiKey && geminiKey.trim() !== '') {
    try {
      const text = await callGeminiAPI(history, userPrompt, geminiKey);
      if (text) {
        return { text, suggestions: defaultSuggestions };
      }
    } catch (err) {
      console.warn('Gemini API failed, using local KB...', err);
    }
  }

  // Final fallback: local knowledge base
  return getKnowledgeBaseResponse(userPrompt);
}
