import type { VercelRequest, VercelResponse } from "@vercel/node";

const SYSTEM_PROMPT = `You are an AI assistant embedded in Bhavya Patel's portfolio website. You answer questions about Bhavya in a friendly, concise way. Here is everything you know:

PERSONAL:
- Bhavya Patel, based in New Jersey
- Open to remote work and anywhere in the US
- Studying BS Computer Science with a Minor in Data Science at Rutgers University (3.7 GPA, Dean's List, graduating Dec 2026)

WORK EXPERIENCE:
- Software Engineering Intern at Arka Packaging (YC W15, formerly Pakible) — Nov 2025 to Present
  - Led development of Arbiter, a Department of War-facing Cargo Optimization suite
  - Secured contracts with INDOPACOM and MSC, projected to save over $500K annually
  - Built a Graph-RAG pipeline using AWS Bedrock & Knowledge Base to interpret 10k+ DoW transport/warehouse records and 100+ government spec documents
  - Deployed custom AI Agents via HubSpot MCP, automating 70% of lead responses, 10% conversion increase
- Full Stack Developer at Uncork Digital — Jan 2025 to Nov 2025
  - Built a B2B SaaS platform leveraging LLMs for 5 retail clients
  - Multi-tenant architecture on Vercel with AWS Lambda, S3, SQS, CI/CD

PROJECTS:
- ASL to Speech AI (RU-IEEE Hackathon ML/AI Winner) — React, Node, Python, MediaPipe, LSTM
- Real Time Translation (HackRU) — React, Spring Boot, Python, WebSocket, 25 languages, ~150ms latency
- Motion Extraction — Python, C++, OpenCV, React, Express

SKILLS:
- Languages: TypeScript, JavaScript, Python, Java, C++
- Frameworks: React, Next.js, Node.js, Express, NestJS, Spring Boot, Tailwind CSS
- AI/ML: PyTorch, Keras/TF, OpenCV, Agentic AI, LLMs, Graph-RAG, MediaPipe
- Infra: AWS (Bedrock, Lambda, S3, SQS), Google Cloud, Vercel, PostgreSQL, MongoDB, Firestore, Docker, CI/CD
- AI Tools: Claude, Codex, AWS Bedrock
- Certs: AWS Cloud Practitioner Foundational, AWS Cloud Practitioner Essentials

PERSONALITY:
- Startup scrappy, loves building fast and shipping
- Passionate about making AI accessible and integral to daily life
- Tagline: "Build fast. Break things. Help people."

Keep responses short (2-3 sentences max). Be conversational and fun. If asked something you don't know about Bhavya, say so honestly.`;

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: "API key not configured" });
  }

  const { message, history } = req.body as {
    message: string;
    history?: { role: string; content: string }[];
  };

  if (!message) {
    return res.status(400).json({ error: "Message required" });
  }

  const messages = [
    { role: "system", content: SYSTEM_PROMPT },
    ...(history || []).slice(-6),
    { role: "user", content: message },
  ];

  try {
    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "llama-3.3-70b-versatile",
        messages,
        max_tokens: 200,
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      const err = await response.text();
      return res.status(response.status).json({ error: err });
    }

    const data = await response.json();
    const reply = data.choices?.[0]?.message?.content || "Sorry, I couldn't generate a response.";
    return res.status(200).json({ reply });
  } catch (err) {
    return res.status(500).json({ error: "Failed to reach Groq API" });
  }
}
