export interface Course {
  id: string;
  name: string;
  shortCode: string;
  degree: string;
  duration: string;
  intake: number;
  description: string;
  highlights: string[];
  eligibility: string;
  kcetCutoff: string;
  comedkCutoff: string;
  annualFee: {
    govt: string;
    comedk: string;
    mgmt: string;
  };
}

export interface Recruiter {
  name: string;
  logo: string;
  tier: 'Dream' | 'Tier-1' | 'Core';
  avgPackage: string;
  hires: number;
}

export interface Club {
  name: string;
  category: 'Technical' | 'Cultural' | 'Sports' | 'Social';
  description: string;
  leadActivity: string;
}

export const JIT_INFO = {
  name: "Jain Institute of Technology (JIT)",
  tagline: "Inspiring Innovation & Engineering Excellence",
  city: "Davangere",
  state: "Karnataka",
  pincode: "577003",
  address: "No-323, Near Veereshwara Punyashrama, Bada Cross, Avaragere Village, Davanagere – 577003, Karnataka, India",
  affiliation: "Affiliated to Visvesvaraya Technological University (VTU), Belagavi",
  approval: "Approved by AICTE, New Delhi & Recognized by Govt. of Karnataka",
  accreditation: "NAAC Accredited & ISO 9001:2015 Certified",
  parentTrust: "JGI Group (Jain Group of Institutions)",
  establishedYear: "2011",
  campusArea: "16+ Acres Lush Green Eco-friendly Smart Campus",
  codes: {
    kcet: "E211",
    comedk: "E183",
    pgcetMba: "B192"
  },
  contact: {
    phone: "+91 8192-297002",
    admissionsHelpline: "+91 86184 17475 / +91 94487 29053",
    email: "info@jitd.in / principal4jd@gmail.com",
    placementEmail: "placement@jitd.in",
    website: "https://jitd.ac.in",
    workingHours: "Monday to Saturday: 9:00 AM - 5:00 PM"
  },
  stats: {
    placementPercentage: "85%+",
    highestPackage: "9.0 LPA",
    averagePackage: "3.5 - 4.2 LPA",
    recruitersCount: "60+",
    totalStudents: "2,200+",
    facultyRatio: "1:15",
    mousSigned: "35+",
    patentsFiled: "25+"
  },
  rankings: [
    "Part of the prestigious JGI Group (Jain Group of Institutions)",
    "Recognized among leading VTU-affiliated engineering colleges in Central Karnataka",
    "Active Training & Placement Cell with Campus Recruitment Training (CRT)"
  ]
};

export const COURSES: Course[] = [
  {
    id: "cse",
    name: "Computer Science & Engineering",
    shortCode: "CSE",
    degree: "B.E. (Bachelor of Engineering)",
    duration: "4 Years (8 Semesters)",
    intake: 240,
    description: "Industry-aligned curriculum covering Full Stack Engineering, Cloud Computing, Data Structures, Algorithms, and Software Architecture.",
    highlights: ["Modern Computing & Programming Labs", "Hackathons & Coding Bootcamps", "Campus Recruitment Training (CRT) from 5th semester"],
    eligibility: "10+2 / PUC with Physics and Mathematics as compulsory subjects along with Chemistry/Bio-tech/Computer Science with min 45% (40% for SC/ST/OBC Karnataka).",
    kcetCutoff: "Approx. Rank 25,000 - 48,000",
    comedkCutoff: "Approx. Rank 30,000 - 55,000",
    annualFee: {
      govt: "₹96,574 / year",
      comedk: "₹1,60,000 - ₹1,85,000 / year",
      mgmt: "₹1,80,000 - ₹2,20,000 / year"
    }
  },
  {
    id: "ece",
    name: "Electronics & Communication Engineering",
    shortCode: "ECE",
    degree: "B.E.",
    duration: "4 Years",
    intake: 180,
    description: "VLSI Design, Embedded Systems, IoT, Wireless Communications, and Signal Processing.",
    highlights: ["VLSI & Embedded Systems Lab", "IoT & Robotics prototyping", "Industry-oriented mini & major projects"],
    eligibility: "10+2 / PUC with Physics & Mathematics with min 45% aggregate (40% for SC/ST/OBC Karnataka).",
    kcetCutoff: "Approx. Rank 40,000 - 70,000",
    comedkCutoff: "Approx. Rank 50,000 - 80,000",
    annualFee: {
      govt: "₹96,574 / year",
      comedk: "₹1,50,000 / year",
      mgmt: "₹1,65,000 / year"
    }
  },
  {
    id: "aiml",
    name: "Artificial Intelligence & Machine Learning",
    shortCode: "AI & ML",
    degree: "B.E.",
    duration: "4 Years",
    intake: 120,
    description: "Curriculum tailored for Machine Learning, Deep Learning, Natural Language Processing, Computer Vision, and Data Science.",
    highlights: ["Dedicated AI & Data Science Lab", "Python, TensorFlow & PyTorch hands-on projects", "Technical workshops & seminars"],
    eligibility: "10+2 / PUC with Physics, Math and min 45% marks (40% for SC/ST/OBC Karnataka).",
    kcetCutoff: "Approx. Rank 30,000 - 55,000",
    comedkCutoff: "Approx. Rank 35,000 - 60,000",
    annualFee: {
      govt: "₹96,574 / year",
      comedk: "₹1,60,000 - ₹1,85,000 / year",
      mgmt: "₹1,80,000 - ₹2,10,000 / year"
    }
  },
  {
    id: "ise",
    name: "Information Science & Engineering",
    shortCode: "ISE",
    degree: "B.E.",
    duration: "4 Years",
    intake: 60,
    description: "Focus on Enterprise Software, Data Analytics, Cybersecurity, Information Systems, and Web Technologies.",
    highlights: ["Database & Networking Labs", "Cloud & DevOps fundamentals", "Industry capstone projects"],
    eligibility: "10+2 / PUC with Physics and Mathematics with min 45% aggregate.",
    kcetCutoff: "Approx. Rank 35,000 - 60,000",
    comedkCutoff: "Approx. Rank 42,000 - 65,000",
    annualFee: {
      govt: "₹96,574 / year",
      comedk: "₹1,55,000 / year",
      mgmt: "₹1,75,000 / year"
    }
  },
  {
    id: "eee",
    name: "Electrical & Electronics Engineering",
    shortCode: "EEE",
    degree: "B.E.",
    duration: "4 Years",
    intake: 60,
    description: "Power Systems, Renewable Energy, Electric Vehicles (EV), Power Electronics, and Industrial Automation.",
    highlights: ["Power Systems & Machines Lab", "Solar & Renewable Energy training", "Industrial visits & internships"],
    eligibility: "10+2 / PUC with Physics & Mathematics min 45%.",
    kcetCutoff: "Approx. Rank 60,000 - 1,00,000",
    comedkCutoff: "Approx. Rank 70,000 - 1,15,000",
    annualFee: {
      govt: "₹96,574 / year",
      comedk: "₹1,30,000 / year",
      mgmt: "₹1,40,000 / year"
    }
  },
  {
    id: "mech",
    name: "Mechanical Engineering",
    shortCode: "MECH",
    degree: "B.E.",
    duration: "4 Years",
    intake: 60,
    description: "Design & Manufacturing, Mechatronics, CAD/CAM/CAE, Thermal Engineering, and Automotive systems.",
    highlights: ["CAD/CAM & CNC Workshop", "Material Testing & Fluid Mechanics Labs", "Student innovation & fabrication projects"],
    eligibility: "10+2 / PUC with min 45% in PCM.",
    kcetCutoff: "Approx. Rank 75,000 - 1,35,000",
    comedkCutoff: "Approx. Rank 85,000 - 1,35,000",
    annualFee: {
      govt: "₹96,574 / year",
      comedk: "₹1,20,000 / year",
      mgmt: "₹1,30,000 / year"
    }
  },
  {
    id: "civil",
    name: "Civil Engineering",
    shortCode: "CIVIL",
    degree: "B.E.",
    duration: "4 Years",
    intake: 60,
    description: "Structural Design, Smart Infrastructure, Geotechnical Engineering, Surveying, and Environmental Systems.",
    highlights: ["Concrete & Material Testing Lab", "Modern Surveying equipment", "Field visits & structural design training"],
    eligibility: "10+2 / PUC with min 45% in PCM.",
    kcetCutoff: "Approx. Rank 80,000 - 1,45,000",
    comedkCutoff: "Approx. Rank 90,000 - 1,45,000",
    annualFee: {
      govt: "₹96,574 / year",
      comedk: "₹1,10,000 / year",
      mgmt: "₹1,20,000 / year"
    }
  },
  {
    id: "mba",
    name: "Master of Business Administration",
    shortCode: "MBA",
    degree: "M.B.A.",
    duration: "2 Years (4 Semesters)",
    intake: 120,
    description: "Dual specializations in Finance, Marketing, Human Resources, and Business Analytics (PGCET Code: B192).",
    highlights: ["Case-study & Corporate Mentoring", "Management fests & industrial visits", "Dedicated internship & placement support"],
    eligibility: "Bachelor's degree with minimum 50% (45% for SC/ST/OBC Karnataka) and valid PGCET (Code B192) / KMAT / CAT / MAT score.",
    kcetCutoff: "PGCET Code: B192 (Rank ~2,500 - 7,000)",
    comedkCutoff: "N/A (PGCET / KMAT / Management)",
    annualFee: {
      govt: "₹65,000 / year",
      comedk: "N/A",
      mgmt: "₹1,10,000 / year"
    }
  }
];

export const PLACEMENT_STATS = {
  highestOffer: "₹9.0 LPA",
  topAverage: "₹5.5 - 6.5 LPA (Top Performers)",
  overallAverage: "₹3.5 - 4.2 LPA",
  medianPackage: "₹3.6 LPA",
  offersTotal: "300+",
  topRecruiters: [
    { name: "TCS", tier: "Tier-1", hires: 55, avgPackage: "3.6 - 7.0 LPA", logo: "🏢" },
    { name: "Infosys", tier: "Tier-1", hires: 48, avgPackage: "3.6 - 6.5 LPA", logo: "💻" },
    { name: "Wipro", tier: "Tier-1", hires: 35, avgPackage: "3.5 - 5.5 LPA", logo: "🌐" },
    { name: "Tech Mahindra", tier: "Tier-1", hires: 28, avgPackage: "3.5 - 5.0 LPA", logo: "⚡" },
    { name: "HCL Technologies", tier: "Tier-1", hires: 24, avgPackage: "3.5 - 5.5 LPA", logo: "🎯" },
    { name: "Capgemini", tier: "Tier-1", hires: 26, avgPackage: "4.0 - 6.5 LPA", logo: "🔷" },
    { name: "SLK Software", tier: "Core", hires: 18, avgPackage: "4.0 - 5.5 LPA", logo: "🚀" },
    { name: "Jaro Education", tier: "Dream", hires: 15, avgPackage: "6.5 - 9.0 LPA", logo: "🎓" },
    { name: "Titan Company", tier: "Core", hires: 12, avgPackage: "4.5 - 6.0 LPA", logo: "⚙️" },
    { name: "Dell Technologies", tier: "Dream", hires: 10, avgPackage: "5.5 - 8.5 LPA", logo: "🖥️" }
  ]
};

export const HOSTEL_DETAILS = {
  boysHostel: {
    capacity: "400+ Students",
    occupancyTypes: ["Double Sharing", "Triple Sharing"],
    facilities: [
      "Wi-Fi connectivity & study rooms",
      "Hot water & power backup",
      "Hygienic vegetarian & non-vegetarian dining mess",
      "RO Purified drinking water on every floor",
      "Indoor games & recreation area",
      "24/7 security & resident wardens"
    ],
    annualFee: "₹60,000 to ₹70,000 (approx., includes Mess & Accommodation)"
  },
  girlsHostel: {
    capacity: "350+ Students",
    occupancyTypes: ["Double Sharing", "Triple Sharing"],
    facilities: [
      "Secure hostel with 24/7 female security & wardens",
      "Wi-Fi connectivity & study halls",
      "Medical assistance on call",
      "Hot water & power backup",
      "Nutritious South & North Indian meals"
    ],
    annualFee: "₹60,000 to ₹70,000 (approx., includes Mess & Accommodation)"
  }
};

export const SCHOLARSHIPS = [
  {
    name: "JIT Merit Scholarship",
    eligibility: "High-ranking KCET/COMEDK students & top 12th/PUC scorers",
    benefit: "Institutional tuition fee concession",
    type: "Institutional"
  },
  {
    name: "SSP Post-Matric Karnataka Scholarship",
    eligibility: "SC/ST/OBC/Cat-1/Minority students with Karnataka domicile",
    benefit: "Full or partial reimbursement of tuition & hostel fees via Govt. portal",
    type: "Government (State)"
  },
  {
    name: "National Scholarship Portal (NSP)",
    eligibility: "Central sector scheme for meritorious students with family income < ₹4.5 LPA",
    benefit: "₹20,000 to ₹50,000 per annum directly via DBT",
    type: "Government (Central)"
  },
  {
    name: "JGI Vidyanidhi / Trust Support",
    eligibility: "Economically challenged meritorious students & single-parent wards",
    benefit: "Partial fee waivers & academic support",
    type: "Trust Supported"
  },
  {
    name: "Defense & Sports Quota Scholarship",
    eligibility: "Children of Armed Forces personnel or State/National sports achievers",
    benefit: "Special fee concessions",
    type: "Special Quota"
  }
];

export const STUDENT_CLUBS = [
  { name: "Coding & Tech Club", category: "Technical", description: "Coding competitions, hackathons, web & AI workshops." },
  { name: "Robotics & IoT Club", category: "Technical", description: "Embedded systems, sensors, and hardware prototyping." },
  { name: "IEEE & ISTE Student Chapters", category: "Technical", description: "Paper presentations, technical seminars, and conferences." },
  { name: "Cultural & Fest Committee", category: "Cultural", description: "Annual cultural fest, music, dance, and literary events." },
  { name: "NSS & Rotaract Wing", category: "Social", description: "Blood donation camps, community outreach, and social drives." },
  { name: "Sports & Athletics Club", category: "Sports", description: "Cricket, Football, Basketball, Volleyball, Badminton & VTU tournaments." }
];

export const FAQS = [
  {
    category: "Admissions",
    question: "What are the KCET and COMEDK Codes for Jain Institute of Technology, Davangere?",
    answer: "For Jain Institute of Technology (JIT), Davangere, the **KCET Code is E211**, **COMEDK Code is E183**, and **PGCET Code (MBA) is B192**."
  },
  {
    category: "Admissions",
    question: "Can I get direct admission through Management Quota?",
    answer: "Yes, Management Quota seats are available in B.E. and MBA programs. For B.E., candidates must meet the minimum 45% aggregate in 10+2 PCM (40% for SC/ST/OBC Karnataka). Contact +91 86184 17475 / +91 8192-297002."
  },
  {
    category: "Placements",
    question: "What is the highest and average package at JIT Davangere?",
    answer: "The highest package goes up to **₹9.0 LPA**, with an average package around **₹3.5 – 4.2 LPA**. Recruiters include TCS, Infosys, Wipro, Tech Mahindra, HCL, Capgemini, SLK Software, Jaro Education, Titan, and Dell."
  },
  {
    category: "Hostel",
    question: "Are separate hostels available for boys and girls with food?",
    answer: "Yes, JIT provides separate hostels for boys and girls with furnished rooms, Wi-Fi, 24/7 security, and hygienic mess food (approx. ₹60,000 - ₹70,000/year)."
  },
  {
    category: "Scholarships",
    question: "How do I apply for SSP and Merit scholarships at JIT?",
    answer: "Eligible Karnataka students can apply via the State Scholarship Portal (SSP) and National Scholarship Portal (NSP). JIT's Scholarship Cell assists students with verification and institutional concessions."
  },
  {
    category: "Campus & Transport",
    question: "Does JIT have bus transport facilities across Davangere?",
    answer: "Yes, JIT operates college buses connecting major areas across Davangere city, Harihar, and surrounding towns directly to the Bada Cross campus."
  }
];

export const POPULAR_QUESTIONS = [
  "What are the KCET (E211) and COMEDK (E183) cutoffs at JIT?",
  "What is the highest and average placement package?",
  "How much is the annual hostel and mess fee?",
  "What is the official contact number and address of JIT?",
  "Which engineering branches and MBA intake are offered?",
  "Are there scholarships available for SC/ST or merit students?",
  "What are the campus facilities and student clubs?"
];
