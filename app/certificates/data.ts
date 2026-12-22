export type Certificate = {
  title: string;
  issuer: string;
  date: string;
  image: string;
  category?: string;
  issuerUrl?: string;
  courseUrl?: string;
  credentialUrl?: string;
};

export const certificates: Certificate[] = [
  {
    title: "Net Zero 101: What, Why and How",
    issuer: "United Nations University – Institute for the Advanced Study of Sustainability (UNU-IAS)",
    date: "May 5, 2026",
    image: "/assets/certificates/Certificate_of_Completion_261101_100259_1.jpg",
    category: "Sustainability",
    issuerUrl: "https://unu.edu/ias/certificate-programmes/net-zero-101-what-why-and-how",
    courseUrl: "https://unccelearn.org/course/view.php?id=185&lang=en&page=overview",
  },
  {
    title: "How to Report Emissions under the Convention on Long-range Transboundary Air Pollution",
    issuer: "United Nations Economic Commission for Europe (UNECE)",
    date: "May 6, 2026",
    image: "/assets/certificates/Certificate_of_Completion_261101_100259_2.jpg",
    category: "Environmental Studies",
    issuerUrl: "https://unece.org/environment-policy/air",
    courseUrl: "https://unccelearn.org/course/view.php?id=166&lang=en&page=overview",
  },
  {
    title: "Climate Change International Legal Regime",
    issuer: "United Nations Environment Programme (UNEP) & United Nations Institute for Training and Research (UNITAR)",
    date: "May 6, 2026",
    image: "/assets/certificates/Certificate_of_Completion_261101_100259_4.jpg",
    category: "Climate & Environment",
    issuerUrl: "https://unitar.org/",
    courseUrl: "https://unitar.org/courses/climate-change-international-legal-regime-5955",
  },
  {
    title: "E-learning Course on the Convention on Long-range Transboundary Air Pollution",
    issuer: "United Nations Economic Commission for Europe (UNECE)",
    date: "May 6, 2026",
    image: "/assets/certificates/Certificate_of_Completion_261101_100259_5.jpg",
    category: "Environmental Studies",
    issuerUrl: "https://unece.org/environment-policy/air",
    courseUrl: "https://unccelearn.org/course/view.php?id=150&page=overview",
  },
  {
    title: "Young SDG Fellow",
    issuer: "Commonwealth Students' Association",
    date: "May 15, 2026",
    image: "/assets/certificates/Certificate_of_Completion_261101_100259_6.jpg",
    category: "Fellowship",
  },
  {
    title: "Zero Olympiad – 1st Round Appreciation of Achievement",
    issuer: "Zero Olympiad",
    date: "May 15, 2026",
    image: "/assets/certificates/Certificate_of_Completion_261101_100259_8.jpg",
    category: "Achievement",
  },
  {
    title: "Skill-Based Learning Course–1: Information and Communication Technology (ICT)",
    issuer: "Muktopaath e-Learning Platform",
    date: "November 1, 2026",
    image: "/assets/certificates/Certificate_of_Completion_261101_100259_9.jpg",
    category: "Information Technology",
  },
  {
    title: "AI Interview Simulator",
    issuer: "Grameenphone Academy",
    date: "December 9, 2026",
    image: "/assets/certificates/certificate-ai-interview-simulator_261209_214627.jpg",
    category: "Artificial Intelligence",
    issuerUrl: "https://www.grameenphone.academy/",
  },
  {
    title: "Content Creation with 2D Animation",
    issuer: "Grameenphone Academy – Animation with Shinchan",
    date: "December 9, 2026",
    image: "/assets/certificates/certificate-content-creation-with-2d-animation_261209_225300.jpg",
    category: "Content Creation",
    issuerUrl: "https://www.grameenphone.academy/",
  },
];

export const learningPlatforms = [
  { name: "UN CC:Learn", label: "United Nations climate learning", url: "https://unccelearn.org/" },
  { name: "Grameenphone Academy", label: "Digital and future-skills learning", url: "https://www.grameenphone.academy/" },
  { name: "National University", label: "Academic institution", url: "https://www.nu.ac.bd/" },
  { name: "Coursera", label: "Online courses and credentials", url: "https://www.coursera.org/" },
];
