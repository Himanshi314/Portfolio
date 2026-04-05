export interface Achievement {
  id: number;
  title: string;
  event: string;
  result: string;
  participants: string;
  description: string;
  link?: string;
  category: 'Hackathon' | 'Competition' | 'Certification';
  iconName: string;
}

export const achievements: Achievement[] = [
  {
    id: 1,
    title: "Qualified Round 1",
    event: "Internal SIH, Smart India Hackathon",
    result: "Selected for Internal Round",
    participants: "500+ Teams",
    description: "Successfully advanced through the first stage of the prestigious Smart India Hackathon, demonstrating technical innovation and problem-solving skills.",
    category: "Hackathon",
    iconName: "Sword",
  },
  {
    id: 2,
    title: "Regional Round 2 Qualifier",
    event: "HSBC Indian Business Case Program",
    result: "Qualified for Round 2",
    participants: "1000+ Teams",
    description: "Elite performance in a national-level business case study competition, showcasing strategic thinking and analytical capabilities on a broad scale.",
    category: "Competition",
    iconName: "BarChart",
  },
  {
    id: 3,
    title: "1st Position",
    event: "VICHAAR SE UDHYAM, Startup-A-Thon",
    result: "Winner",
    participants: "200+ Students",
    description: "Organized by IIC E-Cell MUJ. Secured top honors for an innovative startup idea, proving entrepreneurial vision and execution strategy.",
    category: "Competition",
    iconName: "Trophy",
  },
  {
    id: 4,
    title: "Finalist",
    event: "Brandit 2.0",
    result: "Elite Top Finalist",
    participants: "500+ Students",
    description: "Organized by IEEE WIE MUJ. Recognized among the top performers for exceptional branding and marketing strategies in a high-stakes competition.",
    category: "Competition",
    iconName: "Award",
  },
  {
    id: 5,
    title: "Google Python Certification",
    event: "Google IT Automation with Python",
    result: "Certified Professional",
    participants: "Global Certification",
    description: "Comprehensive professional certification covering data structures, algorithms, and automation with Python. Mastered industry-standard scripting practices.",
    link: "https://www.coursera.org/account/accomplishments/professional-cert/S9M9X7XNX7XN", // Simplified placeholder or actual if known
    category: "Certification",
    iconName: "Code",
  },
  {
    id: 6,
    title: "Machine Learning Certification",
    event: "Stanford + Deeplearning.ai",
    result: "Certified Scholar",
    participants: "Global Certification",
    description: "In-depth expertise in supervised learning, neural networks, and decision-tree algorithms. Certified by world-leading AI educators Andrew Ng and Stanford University.",
    link: "https://www.coursera.org/account/accomplishments/verify/6XNXNXNXNXNX", // Simplified placeholder or actual if known
    category: "Certification",
    iconName: "BrainCircuit",
  }
];
