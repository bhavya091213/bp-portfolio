import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { personal } from "@/data/personal";
import SectionHeading from "@/components/ui/SectionHeading";
import InteractiveTerminal from "@/components/ui/InteractiveTerminal";

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".about-anim", {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative py-24 md:py-32 xl:py-40"
    >
      <div className="absolute top-0 left-0 right-0 bloom-divider" />

      <div className="section-container">
        <SectionHeading title="About" subtitle="// who I am" />

        <div className="grid md:grid-cols-5 gap-12 md:gap-16 xl:gap-20 items-start">
          {/* Bio — takes 3 of 5 cols for readability */}
          <div className="md:col-span-3">
            <div className="about-anim flex flex-wrap items-center gap-3 mb-6">
              <span className="inline-flex items-center gap-2 px-3 py-1 text-xs font-mono border border-white/15 rounded-full text-white/60 bg-white/5">
                <span className="w-1.5 h-1.5 bg-green-400 rounded-full" />
                {personal.availability}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-mono border border-white/15 rounded-full text-white/60 bg-white/5">
                {personal.location}
              </span>
            </div>

            <div className="about-anim text-white/80 text-lg xl:text-xl leading-[1.8] mb-6 space-y-4">
              <p>
                Full stack engineer based out of <strong className="text-white">New Jersey</strong> with a startup-scrappy mindset.
                Studied Computer Science at <strong className="text-white">Rutgers University</strong>, where I've maintained a
                {" "}<strong className="text-white">3.7 GPA</strong> on the Dean's List.
              </p>
              <p>
                Right now I'm an <strong className="text-white">AI Engineering Intern at Prophet</strong> in New York,
                building <strong className="text-white">Copilot agents and LLM-integrated applications</strong> for brand and
                marketing clients. I pair decision models with LLMs instead of sending everything to an LLM, and back it
                with <strong className="text-white">gold sets, model benchmarks, and Claude-driven Playwright regression suites</strong> in CI.
              </p>
              <p>
                In February 2027 I'm joining <strong className="text-white">Salesforce full-time as an Associate Member of
                Technical Staff (AMTS)</strong>. I interned there in Summer 2026 on the Analytics org in Seattle, WA, where I
                migrated legacy C++ and C# UI code into a shared
                {" "}<strong className="text-white">TypeScript + React</strong> module and used <strong className="text-white">Claude Code</strong> to
                run agentic multi-file refactors across a legacy codebase.
              </p>
              <p>
                Before that, I worked at <strong className="text-white">Arka (YC W15, formerly Pakible)</strong>, where I led the development
                of <strong className="text-white">Arbiter</strong>, a Department of War-facing Cargo Optimization suite that
                {" "}<strong className="text-white">secured contracts with INDOPACOM and MSC</strong>, projected to save over
                {" "}<strong className="text-white">$500K annually</strong>. I bring full stack, DevOps, and Agentic AI
                experience to every team I join.
              </p>
              <p>
                I'm a <strong className="text-white">RU-IEEE Hackathon ML/AI Winner</strong> and deeply fluent in AI
                tooling: <strong className="text-white">Claude, Codex, and AWS Bedrock</strong> are part of my daily
                workflow. AWS certified (Cloud Practitioner Foundational &amp; Essentials). I thrive in fast-moving
                environments where I can learn, build, and ship.
              </p>
              <p>
                On the side I build <strong className="text-white">local-first AI tools</strong>: live Gujarati captioning,
                voice cloning, and computer vision for volleyball. My focus is on <strong className="text-white">AI engineering</strong>, making AI an
                integral, seamless part of how we live and work. I want to be where the future is being built.
              </p>
            </div>

            {/* Certs */}
            <div className="about-anim flex flex-wrap gap-3">
              {personal.certifications.map((cert) => (
                <span
                  key={cert}
                  className="inline-flex items-center gap-2 px-3 py-1.5 text-xs font-mono border border-white/10 rounded bg-white/5 text-white/50"
                >
                  <svg className="w-3.5 h-3.5 text-white/40" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  {cert}
                </span>
              ))}
            </div>
          </div>

          {/* Interactive terminal — takes 2 of 5 cols */}
          <div className="about-anim md:col-span-2">
            <InteractiveTerminal />
          </div>
        </div>
      </div>
    </section>
  );
}
