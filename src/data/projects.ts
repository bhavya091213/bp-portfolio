export interface Project {
  title: string;
  subtitle: string;
  description: string;
  bullets: string[];
  tags: string[];
  metric?: string;
  image?: string;
  links?: { github?: string; demo?: string };
}

export const projects: Project[] = [
  {
    title: "SignSense",
    subtitle: "RU-IEEE Hackathon ML/AI Winners",
    description:
      "ASL to Speech AI chain addressing the lack of accessibility tools for the deaf community in online meetings. Real-time gesture capture to spoken audio.",
    bullets: [
      "Custom LSTM neural network trained on 21+ gestures extracted via MediaPipe",
      "Grammar-checking LLM integration improving text accuracy by ~25%",
      "Best AI Hack award among 20+ teams at 24-hour IEEE hackathon",
    ],
    tags: ["React", "Node.js", "Python", "MediaPipe", "LSTM", "LLM", "WebSocket"],
    metric: "Best AI Hack",
    image: "https://d112y698adiu2z.cloudfront.net/photos/production/software_photos/003/348/961/datas/original.png",
    links: {
      github: "https://github.com/bhavya091213/SignSense",
    },
  },
  {
    title: "Seis to Seven",
    subtitle: "HackRU Fall '25 Hackathon",
    description:
      "Real-time bidirectional speech translation supporting 25 languages with sub-2-second delivery. Built for breaking language barriers.",
    bullets: [
      "React UI + Spring Boot API + Python services, reducing response time by 1,500ms",
      "WebSocket streaming with chunked audio frames — ~150ms time to first translation",
      "End-to-end latency cut by ~35% through optimized audio pipeline",
    ],
    tags: ["React", "Spring Boot", "Python", "WebSocket", "TypeScript"],
    metric: "~150ms latency",
    links: {
      github: "https://github.com/bhavya091213/seis-to-seven",
    },
  },
  {
    title: "Sleepr",
    subtitle: "AI Sleep Assistant",
    description:
      "Sleep tracking and journaling app with AI-powered insights. Mood analysis, personalized recommendations, and weekly trend visualization.",
    bullets: [
      "AI sentiment analysis on journal entries with personalized activity suggestions",
      "Interactive weekly sleep graphs and monthly calendar view",
      "Guided journaling with prompts and weekly reviews",
    ],
    tags: ["React", "TypeScript", "Tailwind CSS", "AI/ML", "Vercel"],
    metric: "Live on Vercel",
    links: {
      github: "https://github.com/bhavya091213/sleepr-frontend",
      demo: "https://sleepr.vercel.app/",
    },
  },
  {
    title: "Pullframe",
    subtitle: "Motion Extraction Service — Nov 2024",
    description:
      "Video motion extraction and stabilization service for security surveillance and biological research. Full pipeline from upload to processed output.",
    bullets: [
      "Built video stabilization algorithm in C++ using OpenCV, consistently reducing camera shakes by 15%",
      "Building a CNN for video processing to further strengthen stabilization, targeting 30% more reduction",
      "Optimized video processing pipeline, cutting computational cost and improving render times by 13%",
      "React + Express full-stack with TypeScript — upload, process, and download stabilized footage",
      "30-second videos process in under 1 minute even on low-performance systems",
    ],
    tags: ["Python", "C++", "OpenCV", "CNN", "TypeScript", "React", "Express"],
    metric: "15% shake reduction",
    links: {
      github: "https://github.com/bhavya091213/pullframe",
    },
  },
];
