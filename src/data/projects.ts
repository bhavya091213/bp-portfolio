export interface Project {
  title: string;
  subtitle: string;
  description: string;
  bullets: string[];
  tags: string[];
  metric?: string;
  /** Banner shown at the top of the card: a path under /public or a full URL. */
  image?: string;
  /** What the banner shows, for screen readers. Falls back to the project title. */
  imageAlt?: string;
  links?: { github?: string; demo?: string };
}

export const projects: Project[] = [
  {
    title: "Guju Sub",
    subtitle: "Live Gujarati Captions · Fully Local",
    description:
      "Live Gujarati speech to on-screen captions with English translation, fully offline, for broadcast feeds.",
    bullets: [
      "Built to key onto a broadcast or projector feed: Silero VAD, IndicConformer-600M ASR with LocalAgreement-2 commit, then IndicTrans2 translation",
      "English path on Parakeet-TDT 0.6B via ONNX, keeping each decode near 325ms on a 4-second window",
      "Optional fast Gujarati model decodes a 5-second window in ~110ms (vs ~210ms) using 0.55GB instead of 2.9GB",
    ],
    tags: ["Python", "ASR", "IndicConformer", "IndicTrans2", "Parakeet", "Silero VAD", "ONNX"],
    metric: "~210ms decode",
    links: {
      github: "https://github.com/bhavya091213/real-time-gujarati",
    },
  },
  {
    title: "Vball Ghost",
    subtitle: "Computer Vision Research · Pro Volleyball",
    description:
      "CV pipeline over pro volleyball broadcasts that models where back-row diggers should stand on each spike.",
    bullets: [
      "Processed 1,265 spike clips into 900 calibrated samples across 54 pro broadcast videos, at ~0.35m median foot-position error",
      "Found arm-swing kinematics predict ball speed (held-out R² 0.30 vs 0.12 for context) about 120ms before contact",
      "Written up as a paper with confidence intervals resampled by video, negative results and stated limitations",
    ],
    tags: ["Python", "Computer Vision", "Pose Estimation", "ONNX Runtime", "Homography", "Statistics"],
    metric: "1,265 clips",
    image: "/projects/vball-ghost.webp",
    imageAlt: "Heatmaps of where attacked balls arrive on the court, by attack zone, with digger positions marked",
    links: {
      github: "https://github.com/bhavya091213/vball-ghost",
    },
  },
  {
    title: "Hound",
    subtitle: "Inventory & Checkout Platform",
    description:
      "Inventory and checkout platform for AV and event teams: assets, kits, borrow requests and custody history.",
    bullets: [
      "Turborepo monorepo with a Next.js app on Postgres, including migrations, seeding and a one-command Docker local setup",
      "QR labels and NFC tap flows for fast check-in and checkout, with full custody history per asset",
      "Playwright end-to-end tests and GitHub Actions CI, deployed on Vercel",
    ],
    tags: ["TypeScript", "Next.js", "PostgreSQL", "Turborepo", "Docker", "Playwright", "NFC"],
    metric: "Live",
    image: "/projects/hound.webp",
    imageAlt: "Hound's asset list showing cameras and audio gear with their location, custodian and checkout status",
    links: {
      demo: "https://www.hound.page",
    },
  },
  {
    title: "VoiceClone",
    subtitle: "Local Voice Cloning Studio + .vcref Format",
    description:
      "Fully local voice cloning with a Studio UI and mastering chain, plus .vcref, an open voice-reference format.",
    bullets: [
      "VoxCPM2 (48kHz) and Qwen3-TTS engines, with Whisper word timestamps picking the best 9–20s reference window",
      "Mastering chain: denoise, de-ess, EQ, multiband compression, LUFS normalization and a -1 dBTP limiter",
      ".vcref spec with zero-dependency Python and JavaScript libraries that read each other's files, checked in CI",
    ],
    tags: ["Python", "PyTorch", "Whisper", "TTS", "ROCm", "JavaScript", "FLAC"],
    metric: "100% local",
    links: {
      github: "https://github.com/bhavya091213/voice-cloning",
    },
  },
  {
    title: "Punch In",
    subtitle: "Pro Tools Shortcut Trainer",
    description:
      "Browser game that teaches Pro Tools shortcuts through missions in a simulated Edit and Mix window.",
    bullets: [
      "74 missions across six rooms, plus Punch by Ear, Patch Bay and Lockout game modes, with stars, badges and ranks",
      "Every sprite, room and lighting effect in the pixel-art game layer is drawn in code",
      "Next.js and TypeScript with Vitest unit tests and Playwright end-to-end coverage, deployed on Vercel",
    ],
    tags: ["TypeScript", "Next.js", "React", "Vitest", "Playwright", "Vercel"],
    metric: "74 missions",
    image: "/projects/punch-in.webp",
    imageAlt: "Pixel-art recording studio at night with a lit Punch In sign and the moth mascot",
    links: {
      demo: "https://punch-in-pearl.vercel.app",
    },
  },
  {
    title: "DDPM vs Rectified Flow",
    subtitle: "Diffusion Sampling Study · Nov 2026",
    description:
      "Controlled DDPM vs rectified flow comparison on MNIST: same UNet, same budget, FID measured against steps.",
    bullets: [
      "Rectified flow wins at low step counts: FID 65 vs 102 at 5 steps",
      "The two converge from 10 steps on (~6.0 FID at 50 steps); 1000-step ancestral DDPM reaches 4.14 against a 2.91 real-data floor",
      "~5.9M-parameter UNet trained on an NVIDIA H100, evaluated on 10,000 samples per setting with one shared noise bank",
    ],
    tags: ["Python", "PyTorch", "Diffusion", "Rectified Flow", "UNet", "FID"],
    metric: "FID 65 @ 5 steps",
    image: "/projects/ddpm-vs-rf.gif",
    imageAlt: "Generated MNIST digits from the DDPM and rectified flow models, improving epoch by epoch",
    links: {
      github: "https://github.com/bhavya091213/mnist-ddpm",
    },
  },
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
    image: "/projects/sleepr.webp",
    imageAlt: "Sleepr's landing page: AI assisted sleep tracking",
    links: {
      github: "https://github.com/bhavya091213/sleepr-frontend",
      demo: "https://sleepr.vercel.app/",
    },
  },
  {
    title: "Pullframe",
    subtitle: "Motion Extraction Service · Nov 2024",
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
