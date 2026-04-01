export interface LogPost {
  filename: string;
  date: string;
  tag: string;
  size: string;
  content: string;
  url: string;
}

export const posts: LogPost[] = [
  {
    filename: "salesforce-offer-accepted.log",
    date: "2026-03-15",
    tag: "CAREER",
    size: "1.2 KB",
    url: "https://linkedin.com/in/bhavyap12",
    content: `[INFO] event: offer_accepted
[INFO] company: Salesforce
[INFO] role: Summer 2026 - Software Engineering Intern
[INFO] org: Analytics Org
[INFO] location: Seattle, WA

Thrilled to share that I've accepted an offer as a Software Engineering Intern at Salesforce this summer, joining the Analytics Org in Seattle.

This wouldn't have been possible without the incredible people who supported me along the way — Pallavi Sebastian, Amanda Larson, Molly Quinn, Christina Lalor, Stacy S., Nina Evangelista, Ryan Kang, and Mrudula Yelamanchi.

Looking forward to learning and building this summer!

#Futureforce #Salesforce #SalesforceIntern`,
  },
  {
    filename: "ai-dev-workflows-claude.log",
    date: "2026-03-17",
    tag: "AI_DEV",
    size: "2.4 KB",
    url: "https://linkedin.com/in/bhavyap12",
    content: `[INFO] topic: AI-assisted development workflows
[INFO] tools: Claude 4.6, 1M context window, multi-agent

Just came across an awesome resource that has genuinely improved how I work with AI while building software. I usually love writing my own code and prefer to use AI for small repetitive tasks, however this has been game changing.

I've been using these workflows while developing at Arka, and the difference has been huge. By leveraging Claude 4.6 with the 1M context window, structured planning prompts, and multi-agent workflows, I've been able to dramatically improve one-shot accuracy when generating code.

Instead of constant reprompting, debugging, and patching small issues, I can structure the problem once, let the agents plan properly, and get much closer to production-ready output on the first pass. The manual bug fixing and code reading I have to do becomes much easier and less of a maze.

The real shift for me wasn't just using AI tools, but learning how to orchestrate them better:

  • Breaking problems into planning → execution stages
  • Using multi-agent roles for reasoning and implementation
  • Leveraging long context to maintain system architecture awareness

As a result, development for Arka has sped up dramatically. Tasks that previously took multiple iterations now often land correctly in a single pass.

If you're building with AI-assisted development, I highly recommend checking this out. Learning how to structure workflows around these models is becoming just as important as writing the code itself.`,
  },
  {
    filename: "portfolio-v2-launch.log",
    date: "2026-03-16",
    tag: "SHIPPED",
    size: "0.8 KB",
    url: "https://linkedin.com/in/bhavyap12",
    content: `[INFO] event: deployment_complete
[INFO] url: https://www.bhavya.ink/
[INFO] status: LIVE

Just shipped a new version of my portfolio!

I tried to make it more than just a typical portfolio site. There are a bunch of little easter eggs hidden around:

  • There's an interactive terminal where you can poke around
  • You can actually hear some of my old music in the hero section
  • You can even interact with a chatbot directly on the site

Had a lot of fun building this one. If you find any of the hidden stuff, let me know.`,
  },
  {
    filename: "notty-ai-notetaker.log",
    date: "2026-03-10",
    tag: "OPEN_SRC",
    size: "2.1 KB",
    url: "https://linkedin.com/in/bhavyap12",
    content: `[INFO] project: Notty
[INFO] repo: github.com/bhavya091213/Notty
[INFO] stack: Python, Gemini Flash, Markdown

Everyone says AI note-takers are cliche… so I made one.

My friend Eric Loebs and I kept running into the same problem during lectures — either you listen to the professor or you write notes fast enough to keep up. And when the professor mentioned unfamiliar terms? You either paused your notes to Google it… or missed the next few minutes entirely.

We wanted something that let us write at our own pace, without losing context. So we built Notty.

Instead of another AI "note-taking app" or web wrapper, we kept it simple and system-level:

  local markdown notes → saved on machine → pushed to Git

Notty is a lightweight Python script that:
  • Monitors markdown notes in real time
  • Detects file diffs every time the file is saved
  • Uses Gemini Flash models to enhance notes automatically

It expands concepts, clarifies terms, and fills in missing context — all while we focus on actually understanding the lecture.

We also added features like duplicate save detection, spell checking, term clarification, inline Gemini prompting, and several other small "skills" that improve notes automatically.

Instead of replacing note-taking, it augments it. Small project, but it's already made a real impact on how we study.`,
  },
  {
    filename: "aws-free-courses.log",
    date: "2026-02-25",
    tag: "LEARNING",
    size: "0.9 KB",
    url: "https://linkedin.com/in/bhavyap12",
    content: `[INFO] platform: AWS Training
[INFO] goal: Cloud certification prep
[INFO] timeline: First week of March 2026

Just found out AWS offers free courses!

With my internship ending and my time freeing up, I was looking for courses and skills to advance. I've grown to love working with cloud infrastructure and I really wanted to get my AWS chops down.

I've always heard about AWS certs and how beneficial they can be, but didn't know they offered tons of free courses!

Safe to say I booked out the first week of March to attend as many of these courses as I can and refine my basics and understanding of AWS.

Let me know if any of you are also taking similar certifications or courses or if anyone is looking to hire someone who would love to grow in the cloud space!`,
  },
  {
    filename: "four-square-constitution.log",
    date: "2026-02-20",
    tag: "REFLECT",
    size: "1.6 KB",
    url: "https://linkedin.com/in/bhavyap12",
    content: `[INFO] type: reflection
[INFO] origin: sixth grade, New Jersey
[INFO] published_by: NJEA

Funny how some of our earliest experiences quietly shape who we become.

Long before I knew what computer science was, I was drawn to building things that made life a little better. Even if it was just for a 20-minute recess game that we would barely remember years later.

When I was in sixth grade, a few friends and I noticed a problem on the playground. We were spending more time arguing about the rules of Four Square than actually playing. So we decided to solve it.

Looking back, I didn't realize it then, but that was one of my first experiences identifying a problem, building a solution, and bringing people together around it. We collaborated on what we called the "Four Square Constitution," creating a shared document with clear rules so everyone could play fairly and spend more time having fun.

It's a reminder that no accomplishment is too small to matter. You never know which moments will spark a lifelong passion.

A sincere thank you to the New Jersey Education Association (NJEA) archival team for taking the time to send over a copy of this article. Revisiting it was both nostalgic and deeply motivating.

Today, that same mindset continues to motivate me. Whether the challenge is big or small, the drive to create, improve, and solve problems is something I've carried with me ever since.`,
  },
];
