export interface CourseSubject {
  name: string;
  credits: number;
}

export interface SemesterBlock {
  semester: string;
  subjects: CourseSubject[];
}

export interface SpecializationTrack {
  name: string;
  electivesBySemester: {
    semester: string;
    electives: string[];
  }[];
}

export interface ProgrammeData {
  slug: "mba" | "mca" | "bba" | "bca";
  shortTitle: string;
  fullTitle: string;
  overview: string;
  image: string;
  level: "Master Programme" | "Bachelor Programme";
  duration: string;
  credits: number;
  mode: string;
  eligibility: string;
  feeSummary: {
    applicationFee: string;
    perSemester: string;
    totalFee: string;
    oneTimeOffer?: string;
  };
  highlights: string[];
  careerRoles: string[];
  curriculum: SemesterBlock[];
  specializations: SpecializationTrack[];
}

export const programmes: ProgrammeData[] = [
  {
    slug: "mba",
    shortTitle: "Online MBA Programme",
    fullTitle: "Master of Business Administration",
    overview:
      "A 2-year UGC-DEB entitled postgraduate management degree featuring dual specializations from Semester 3, quantitative & strategic foundations, and a capstone Thesis in Semester 4.",
    image: "/images/generated/study-workspace.jpg",
    level: "Master Programme",
    duration: "2 Years (4 Semesters)",
    credits: 99,
    mode: "100% Online with Live & Recorded Sessions",
    eligibility: "Bachelor's Degree (Min 50% marks; 45% for SC/ST candidates)",
    feeSummary: {
      applicationFee: "₹1,000",
      perSemester: "₹25,000",
      totalFee: "₹1,00,000",
      oneTimeOffer: "₹60,000 (40% One-Time Payment Discount)",
    },
    highlights: ["Dual Specialization from Sem 3", "Thesis in Sem 4", "300+ Hiring Partners"],
    careerRoles: [
      "Marketing & Brand Manager",
      "Financial Risk Analyst",
      "HR Business Partner",
      "Operations & Supply Chain Lead",
      "Banking & Insurance Manager",
      "Management Consultant",
    ],
    curriculum: [
      {
        semester: "Semester 1",
        subjects: [
          { name: "Accounting for Managers", credits: 4 },
          { name: "Managerial Leadership and Organizational Behaviour", credits: 4 },
          { name: "Quantitative Techniques", credits: 4 },
          { name: "Managerial Economics", credits: 4 },
        ],
      },
      {
        semester: "Semester 2",
        subjects: [
          { name: "Marketing Management", credits: 4 },
          { name: "Financial Management", credits: 4 },
          { name: "Human Resource Management", credits: 4 },
          { name: "Production and Operations Management", credits: 4 },
          { name: "Fundamentals of Statistics", credits: 3 },
        ],
      },
      {
        semester: "Semester 3",
        subjects: [
          { name: "Strategic Management", credits: 4 },
          { name: "Research Methodology", credits: 4 },
          { name: "Fundamentals of Computer Applications", credits: 4 },
          { name: "Organisational Study", credits: 4 },
          { name: "Specialization 1 & 2 Electives (4 Courses)", credits: 12 },
        ],
      },
      {
        semester: "Semester 4",
        subjects: [
          { name: "Thesis", credits: 16 },
          { name: "Entrepreneurship and New Venture Creation", credits: 4 },
          { name: "Business Environment", credits: 4 },
          { name: "Specialization 1 & 2 Electives (4 Courses)", credits: 12 },
        ],
      },
    ],
    specializations: [
      {
        name: "Marketing",
        electivesBySemester: [
          { semester: "Sem 3", electives: ["Consumer Behaviour", "Advertising & Sales Management"] },
          { semester: "Sem 4", electives: ["International Marketing", "Service Marketing"] },
        ],
      },
      {
        name: "Human Resources Management",
        electivesBySemester: [
          { semester: "Sem 3", electives: ["Training and Development", "Manpower Planning & Performance Management"] },
          { semester: "Sem 4", electives: ["Industrial Relation & Labour Laws", "Compensation Management"] },
        ],
      },
      {
        name: "Financial Management",
        electivesBySemester: [
          { semester: "Sem 3", electives: ["Risk Management", "Security Analysis and Portfolio Management"] },
          { semester: "Sem 4", electives: ["Strategic Financial Management", "Tax Planning and Management"] },
        ],
      },
      {
        name: "Banking and Insurance",
        electivesBySemester: [
          { semester: "Sem 3", electives: ["Principle of Banking and Insurance", "Legal Aspects of Banking and Insurance"] },
          { semester: "Sem 4", electives: ["IT in Banking and Insurance", "Risk Management in Banking and Insurance"] },
        ],
      },
    ],
  },
  {
    slug: "mca",
    shortTitle: "Online MCA Programme",
    fullTitle: "Master of Computer Applications",
    overview:
      "A 2-year technical postgraduate degree combining core systems, algorithms, Python, Java, Cloud, and Computer Vision with hands-on programming labs and Data Science or AI/ML specialization.",
    image: "/images/generated/study-workspace.jpg",
    level: "Master Programme",
    duration: "2 Years (4 Semesters)",
    credits: 82,
    mode: "100% Online with Live & Recorded Sessions",
    eligibility: "Bachelor's Degree from a recognized university",
    feeSummary: {
      applicationFee: "₹1,000",
      perSemester: "Contact Admissions",
      totalFee: "View Fee Structure",
    },
    highlights: ["Hands-on Programming Labs", "Data Science & AI/ML Tracks", "Project I & II"],
    careerRoles: [
      "Software Engineer / Architect",
      "Data Scientist",
      "AI / Machine Learning Engineer",
      "Cloud Application Developer",
      "Full-Stack Java / Python Developer",
      "Business Analytics Specialist",
    ],
    curriculum: [
      {
        semester: "Semester 1",
        subjects: [
          { name: "Programming and Data Structures (With Lab)", credits: 5 },
          { name: "Operating Systems", credits: 3 },
          { name: "Computer Organization and Architecture", credits: 3 },
          { name: "Fundamentals of Discrete Mathematics", credits: 3 },
          { name: "Web Technology (With Lab)", credits: 5 },
          { name: "Fundamentals of Probability and Statistics", credits: 3 },
        ],
      },
      {
        semester: "Semester 2",
        subjects: [
          { name: "Python Programming (With Lab)", credits: 5 },
          { name: "Object Oriented Paradigm Using JAVA (With Lab)", credits: 5 },
          { name: "Design and Analysis of Algorithms", credits: 3 },
          { name: "Usability Design of Software Application", credits: 3 },
          { name: "Data Visualization", credits: 3 },
          { name: "Computer Network and Information Security", credits: 3 },
        ],
      },
      {
        semester: "Semester 3",
        subjects: [
          { name: "Database Management Systems (With Lab)", credits: 5 },
          { name: "Introduction to Computer Graphics", credits: 3 },
          { name: "Project I", credits: 6 },
          { name: "Programme Elective I", credits: 3 },
        ],
      },
      {
        semester: "Semester 4",
        subjects: [
          { name: "Cloud Fundamentals", credits: 3 },
          { name: "Computer Vision", credits: 3 },
          { name: "Project II", credits: 12 },
          { name: "Programme Elective II", credits: 3 },
        ],
      },
    ],
    specializations: [
      {
        name: "Data Science",
        electivesBySemester: [
          { semester: "Sem 3", electives: ["Introduction to Data Science"] },
          { semester: "Sem 4", electives: ["Business Analytics"] },
        ],
      },
      {
        name: "AI / ML",
        electivesBySemester: [
          { semester: "Sem 3", electives: ["Fundamentals of AI/ML"] },
          { semester: "Sem 4", electives: ["Deep Learning and Neural Networks"] },
        ],
      },
    ],
  },
  {
    slug: "bba",
    shortTitle: "Online BBA Programme",
    fullTitle: "Bachelor of Business Administration",
    overview:
      "A 3-year undergraduate business degree building strong foundations in accounting, economics, marketing, finance, and business analytics with 8 specialization electives across Semesters 3 to 6.",
    image: "/images/generated/hero-learners.jpg",
    level: "Bachelor Programme",
    duration: "3 Years (6 Semesters)",
    credits: 133,
    mode: "100% Online with Live & Recorded Sessions",
    eligibility: "10+2 / 12th Pass from any stream from a recognized board",
    feeSummary: {
      applicationFee: "₹1,000",
      perSemester: "₹15,000",
      totalFee: "₹90,000",
    },
    highlights: ["4 Management Specializations", "Industry Project in Sem 6", "Flexible Installments"],
    careerRoles: [
      "Business Development Executive",
      "Financial & Banking Associate",
      "Human Resources Coordinator",
      "Marketing & Sales Executive",
      "Operations Analyst",
      "Management Trainee",
    ],
    curriculum: [
      {
        semester: "Semester 1",
        subjects: [
          { name: "Business Economics", credits: 4 },
          { name: "Basics of Accounting", credits: 4 },
          { name: "Human Resource Management", credits: 4 },
          { name: "Principles of Management", credits: 4 },
          { name: "Quantitative Techniques", credits: 4 },
        ],
      },
      {
        semester: "Semester 2",
        subjects: [
          { name: "Organisational Behaviour", credits: 4 },
          { name: "Business Environment", credits: 4 },
          { name: "Financial Management", credits: 4 },
          { name: "Marketing Management", credits: 4 },
          { name: "Business Information System", credits: 2 },
          { name: "Tour Operation and Destination Management", credits: 3 },
          { name: "Functional English", credits: 2 },
        ],
      },
      {
        semester: "Semester 3",
        subjects: [
          { name: "Business Ethics & Corporate Governance", credits: 4 },
          { name: "Production Management", credits: 4 },
          { name: "Cost and Management Accounting", credits: 4 },
          { name: "Advertising and Sales Promotion", credits: 4 },
          { name: "Entrepreneurship Management", credits: 2 },
          { name: "Programme Elective I", credits: 3 },
        ],
      },
      {
        semester: "Semester 4",
        subjects: [
          { name: "Research Methodology", credits: 4 },
          { name: "Sales and Distribution Management", credits: 4 },
          { name: "Business Laws", credits: 4 },
          { name: "Fundamental of Computer Application", credits: 4 },
          { name: "Environmental Science", credits: 2 },
          { name: "Programme Electives II & III", credits: 6 },
        ],
      },
      {
        semester: "Semester 5",
        subjects: [
          { name: "Business Statistics", credits: 4 },
          { name: "Data Visualization in Excel", credits: 2 },
          { name: "Programme Electives IV, V & VI", credits: 9 },
        ],
      },
      {
        semester: "Semester 6",
        subjects: [
          { name: "Strategic Management", credits: 4 },
          { name: "International Marketing", credits: 4 },
          { name: "Project", credits: 16 },
          { name: "Programme Electives VII & VIII", credits: 6 },
        ],
      },
    ],
    specializations: [
      {
        name: "Human Resource Management",
        electivesBySemester: [
          { semester: "Sem 3", electives: ["Manpower Planning and Development"] },
          { semester: "Sem 4", electives: ["Human Resource Development", "Compensation Management"] },
          { semester: "Sem 5", electives: ["Industrial Relations", "International HRM", "Talent Acquisition & HR Analytics"] },
          { semester: "Sem 6", electives: ["Labour Laws", "Strategic HRM"] },
        ],
      },
      {
        name: "Financial Management",
        electivesBySemester: [
          { semester: "Sem 3", electives: ["Overview of Indian Financial System"] },
          { semester: "Sem 4", electives: ["Financial Institution and Market", "Financial Services"] },
          { semester: "Sem 5", electives: ["Financial Instruments", "Risk Management & Insurance", "Portfolio Management"] },
          { semester: "Sem 6", electives: ["International Finance", "Strategic Financial Management"] },
        ],
      },
      {
        name: "Banking and Insurance",
        electivesBySemester: [
          { semester: "Sem 3", electives: ["Principles and Practices of Banking and Insurance"] },
          { semester: "Sem 4", electives: ["Banking Services and Products", "Insurance Products"] },
          { semester: "Sem 5", electives: ["Technology in Banking & Insurance", "Managing Banking & Insurance Operations", "Risk Management in Banking and Insurance"] },
          { semester: "Sem 6", electives: ["Legal & Regulatory Aspects of Banking & Insurance", "Financial Derivatives and Risk Hedging"] },
        ],
      },
      {
        name: "Marketing Management",
        electivesBySemester: [
          { semester: "Sem 3–6", electives: ["8 Specialization Electives across Consumer, Digital, Retail, and International Marketing"] },
        ],
      },
    ],
  },
  {
    slug: "bca",
    shortTitle: "Online BCA Programme",
    fullTitle: "Bachelor of Computer Applications",
    overview:
      "A 3-year undergraduate computing degree covering C/Java/Python labs, Data Structures, DBMS, Generative AI, and Computer Vision with 4 modern technology specializations.",
    image: "/images/generated/hero-learners.jpg",
    level: "Bachelor Programme",
    duration: "3 Years (6 Semesters)",
    credits: 130,
    mode: "100% Online with Live & Recorded Sessions",
    eligibility: "10+2 / 12th Pass from any stream from a recognized board",
    feeSummary: {
      applicationFee: "₹1,000",
      perSemester: "Contact Admissions",
      totalFee: "View Fee Structure",
    },
    highlights: ["Generative AI & Computer Vision", "4 Tech Specializations", "Practical Coding Labs"],
    careerRoles: [
      "Software & Web Developer",
      "Cloud & Mobile App Developer",
      "Cyber Security Analyst",
      "Data & BI Analyst",
      "Junior AI / ML Engineer",
      "Database Administrator",
    ],
    curriculum: [
      {
        semester: "Semester 1",
        subjects: [
          { name: "Programming for Problem Solving (With Lab)", credits: 5 },
          { name: "Introduction to Web Technology (With Lab)", credits: 5 },
          { name: "Fundamentals of Computer Applications", credits: 3 },
          { name: "Digital Electronics", credits: 3 },
          { name: "Mathematics for Computer Applications", credits: 3 },
          { name: "Fundamentals of Management", credits: 2 },
        ],
      },
      {
        semester: "Semester 2",
        subjects: [
          { name: "Data Structures (With Lab)", credits: 5 },
          { name: "Database Management Systems (With Lab)", credits: 5 },
          { name: "Computer Networks", credits: 3 },
          { name: "Computer Organization and Architecture", credits: 3 },
          { name: "Fundamentals of Probability and Statistics", credits: 3 },
          { name: "Functional English", credits: 2 },
        ],
      },
      {
        semester: "Semester 3",
        subjects: [
          { name: "Design and Analysis of Algorithms", credits: 3 },
          { name: "Object Oriented Programming Paradigm in JAVA (With Lab)", credits: 5 },
          { name: "Operating System", credits: 3 },
          { name: "Fundamentals of Discrete Mathematics", credits: 3 },
          { name: "Logical Reasoning for Computer Science", credits: 2 },
          { name: "Environmental Studies", credits: 2 },
          { name: "Programme Elective I", credits: 3 },
        ],
      },
      {
        semester: "Semester 4",
        subjects: [
          { name: "Basics of Python Programming (With Lab)", credits: 5 },
          { name: "Big Data Analysis", credits: 4 },
          { name: "Software Engineering", credits: 3 },
          { name: "Data Visualization", credits: 3 },
          { name: "Introduction to Computer Graphics", credits: 3 },
          { name: "Quantitative Aptitude for Computer Science", credits: 2 },
          { name: "Programme Elective II", credits: 3 },
        ],
      },
      {
        semester: "Semester 5",
        subjects: [
          { name: "Advanced Application Development (With Lab)", credits: 4 },
          { name: "Generative AI", credits: 3 },
          { name: "Project I", credits: 10 },
          { name: "Programme Elective III", credits: 3 },
        ],
      },
      {
        semester: "Semester 6",
        subjects: [
          { name: "Computer Vision", credits: 3 },
          { name: "Digital Image Processing", credits: 3 },
          { name: "Project II", credits: 12 },
          { name: "Programme Electives IV & V", credits: 6 },
        ],
      },
    ],
    specializations: [
      {
        name: "Cloud & Mobile Computing",
        electivesBySemester: [
          { semester: "Sem 3", electives: ["Introduction to Cloud Computing"] },
          { semester: "Sem 4", electives: ["Fundamentals of Mobile Computing"] },
          { semester: "Sem 5", electives: ["Principles of Virtualization"] },
          { semester: "Sem 6", electives: ["Security in Mobile and Cloud Environments", "Serverless Computing in the Cloud"] },
        ],
      },
      {
        name: "Cyber Security",
        electivesBySemester: [
          { semester: "Sem 3–6", electives: ["Network Defense, Ethical Hacking, Cryptography & Security Audits"] },
        ],
      },
      {
        name: "Data Science",
        electivesBySemester: [
          { semester: "Sem 3–6", electives: ["Statistical Modeling, Data Mining, Predictive Analytics & Big Data"] },
        ],
      },
      {
        name: "AI / ML",
        electivesBySemester: [
          { semester: "Sem 3–6", electives: ["Machine Learning Foundations, Neural Networks & NLP"] },
        ],
      },
    ],
  },
];

export function getProgrammeBySlug(slug: string): ProgrammeData | undefined {
  return programmes.find((p) => p.slug === slug);
}
