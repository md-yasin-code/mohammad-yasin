export type Certificate = {
  title: string;
  issuer: string;
  date: string;
  image: string;
  category?: string;
  credentialUrl?: string;
};

export const certificates: Certificate[] = [
  {
    title: "Net Zero 101: What, Why and How",
    issuer: "United Nations University – Institute for the Advanced Study of Sustainability (UNU-IAS)",
    date: "May 5, 2026",
    image: "/assets/certificates/Certificate_of_Completion_261101_100259_1.jpg",
    category: "Sustainability",
  },
  {
    title: "How to Report Emissions under the Convention on Long-range Transboundary Air Pollution",
    issuer: "United Nations Economic Commission for Europe (UNECE)",
    date: "May 6, 2026",
    image: "/assets/certificates/Certificate_of_Completion_261101_100259_2.jpg",
    category: "Environmental Studies",
  },
  {
    title: "Climate Change International Legal Regime",
    issuer: "United Nations Institute for Training and Research (UNITAR) & UN Environment Programme",
    date: "May 6, 2026",
    image: "/assets/certificates/Certificate_of_Completion_261101_100259_4.jpg",
    category: "Climate & Environment",
  },
  {
    title: "E-learning Course on the Convention on Long-range Transboundary Air Pollution",
    issuer: "United Nations Economic Commission for Europe (UNECE)",
    date: "May 6, 2026",
    image: "/assets/certificates/Certificate_of_Completion_261101_100259_5.jpg",
    category: "Environmental Studies",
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
  },
  {
    title: "Content Creation with 2D Animation",
    issuer: "Grameenphone Academy – Animation with Shinchan",
    date: "December 9, 2026",
    image: "/assets/certificates/certificate-content-creation-with-2d-animation_261209_225300.jpg",
    category: "Content Creation",
  },
];
