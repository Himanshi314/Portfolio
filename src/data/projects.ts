export interface Project {
  id: string;
  title: string;
  subtitle: string;
  problem: string;
  description: string;
  impact: string;
  tech: string[];
  featured: boolean;
  link: string;
}

export const projects: Project[] = [
  {
    id: "orivo",
    title: "ORIVO",
    subtitle: "The Future of Networking",
    problem: "Students, startups, and investors lack a unified platform to discover and connect with each other meaningfully.",
    description: "A platform bridging the gap between students, startups, and investors — built to foster innovation and collaboration in the modern tech ecosystem.",
    impact: "Connecting 500+ users across the startup ecosystem",
    tech: ["React", "Node.js", "Firebase", "Tailwind CSS"],
    featured: true,
    link: "#",
  },

  {
    id: "finwise-ai",
    title: "FinWise",
    subtitle: "AI-Driven Financial Analysis",
    problem: "Manual financial statement analysis is slow, error-prone, and inaccessible to most individuals.",
    description: "A full-stack financial analysis platform that ingests statements (CSV/PDF/image/text), extracts transactions, performs anomaly detection and forecasting, and provides AI-driven recommendations.",
    impact: "Automated analysis of 10K+ transactions with 94% accuracy",
    tech: ["FastAPI", "React", "TypeScript", "TensorFlow", "PostgreSQL"],
    featured: true,
    link: "https://finwiseai.vercel.app",
  },
  {
    id: "oneiros-26",
    title: "ONEIROS 26",
    subtitle: "College Fest Website",
    problem: "College fests lack a centralized, visually immersive digital platform for event discovery and engagement.",
    description: "A cinematic, interactive website for a college cultural fest featuring an immersive 3D dome gallery, dynamic event schedules, sponsor showcases, and a cosmic-themed UI.",
    impact: "Served as the official digital hub for the fest, driving event registrations and attendee engagement",
    tech: ["React", "TypeScript", "Vite", "CSS Animations", "Three.js"],
    featured: true,
    link: "https://oneiros26.vercel.app",
  },

  {
    id: "vision-ai",
    title: "Vision AI Assistant",
    subtitle: "Multi-Modal Perception",
    problem: "real-time, voice-based understanding of the surroundings.",
    description: "An advanced multi-modal AI system that perceives objects in real-time and interacts via voice, providing an immersive assistive experience with TRUE, FALSE and reasoning.",
    impact: "Real-time object detection at 30fps with voice feedback",
    tech: ["Python", "YOLOv8", "OpenCV", "Whisper AI"],
    featured: false,
    link: "https://github.com/Himanshi314/explainable-vision-ai",
  },
  {
    id: "low-light",
    title: "Low-Light Enhancement",
    subtitle: "Deep Learning Model",
    problem: "Images captured in low-light conditions suffer from noise, poor contrast, and color degradation.",
    description: "A specialized neural network designed to enhance visual quality in extremely low-light conditions while maintaining natural color fidelity.",
    impact: "35% improvement in PSNR over baseline methods",
    tech: ["Python", "PyTorch", "Computer Vision"],
    featured: false,
    link: "https://github.com/Himanshi314/Low-light-enhancement",
  },
  {
    id: "ocr-review",
    title: "OCR Review Paper",
    subtitle: "Optimizing Text Detection",
    problem: "Existing OCR systems struggle with accuracy in complex and noisy environments.",
    description: "Review paper focusing on improving the accuracy of optical character recognition in complex and noisy environments.",
    impact: "Published academic research contribution",
    tech: ["Deep Learning", "CNN", "Academic Research"],
    featured: false,
    link: "https://www.canva.com/design/DAGaR_jzt6c/ByKRpkjFpYYyOCfr8hmS8Q/view?utm_content=DAGaR_jzt6c&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=h169247f411",
  },
  {
    id: "DETECTIFY",
    title: "Detectify",
    subtitle: "AI-Powered Assistive Vision for the Visually Impaired",
    problem: "Visually impaired and elderly individuals struggle with daily tasks like identifying medications, recognizing currency, and navigating safely — with no affordable, unified tool to assist them.",
    description: "A full-stack assistive AI platform built for visually impaired and senior citizens. It uses YOLOv8 for real-time object detection, ML + OCR pipelines for Indian currency recognition and medication identification (with dosage, batch, and expiry extraction), and includes a caregiver ecosystem with GPS-based safe-zone tracking, medicine reminders, and spoken feedback via text-to-speech — all through a voice-interactive, accessibility-first interface.",
    impact: "End-to-end assistive pipeline covering currency, medicine, object detection, and caregiver coordination with real-time voice feedback",
    tech: ["Flask", "YOLOv8", "OpenCV", "Tesseract OCR", "OpenAI Whisper", "SQLite", "Python"],
    featured: false,
    link: "https://github.com/Himanshi314/DETECTIFY",
  },


];