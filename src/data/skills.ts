export interface Skill {
  name: string;
  icon?: string;
}

export interface SkillCategory {
  title: string;
  id: string;
  items: Skill[];
}

export const skillCategories: SkillCategory[] = [
  {
    title: "Languages & Frameworks",
    id: "build",
    items: [
      { name: "TypeScript" },
      { name: "JavaScript" },
      { name: "Python" },
      { name: "Java" },
      { name: "C++" },
      { name: "React" },
      { name: "Next.js" },
      { name: "Node.js" },
      { name: "Express" },
      { name: "NestJS" },
      { name: "Spring Boot" },
      { name: "Tailwind CSS" },
      { name: "HTML/CSS" },
    ],
  },
  {
    title: "AI & Data",
    id: "test",
    items: [
      { name: "PyTorch" },
      { name: "Keras/TensorFlow" },
      { name: "OpenCV" },
      { name: "Agentic AI" },
      { name: "LLMs" },
      { name: "Graph-RAG" },
      { name: "AWS Bedrock" },
      { name: "MediaPipe" },
      { name: "Machine Learning" },
    ],
  },
  {
    title: "Infrastructure & Tools",
    id: "deploy",
    items: [
      { name: "AWS" },
      { name: "Google Cloud" },
      { name: "Vercel" },
      { name: "PostgreSQL" },
      { name: "MongoDB" },
      { name: "Firestore" },
      { name: "Git" },
      { name: "Docker" },
      { name: "Linux/Unix" },
      { name: "CI/CD" },
      { name: "Terraform" },
    ],
  },
];
