import { useRef, useEffect, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { skillCategories } from "@/data/skills";
import SectionHeading from "@/components/ui/SectionHeading";

gsap.registerPlugin(ScrollTrigger);

const JOB_LABELS = ["build", "test", "deploy"] as const;
const JOB_ICONS: Record<string, string> = {
  build: "M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z",
  test: "M9 11l3 3L22 4M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11",
  deploy: "M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z",
};

function CheckIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

function JobIcon({ job }: { job: string }) {
  const paths = JOB_ICONS[job];
  if (!paths) return null;
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d={paths} />
    </svg>
  );
}

export default function Skills() {
  const sectionRef = useRef<HTMLElement>(null);
  const [triggered, setTriggered] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      // Trigger the cascading animation
      ScrollTrigger.create({
        trigger: el,
        start: "top 80%",
        once: true,
        onEnter: () => setTriggered(true),
      });

      // Animate the workflow header
      gsap.from(".wf-header", {
        y: -20,
        opacity: 0,
        duration: 0.5,
        ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 80%" },
      });

      // Animate jobs sequentially
      gsap.from(".pipeline-job", {
        y: 40,
        opacity: 0,
        duration: 0.6,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 75%" },
      });

      // Animate connector lines
      gsap.from(".pipeline-connector", {
        scaleY: 0,
        opacity: 0,
        duration: 0.4,
        stagger: 0.2,
        delay: 0.3,
        ease: "power2.out",
        transformOrigin: "top center",
        scrollTrigger: { trigger: el, start: "top 75%" },
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="relative py-24 md:py-32 xl:py-40"
    >
      {/* Grid background */}
      <div className="absolute inset-0 grid-pattern opacity-30 pointer-events-none" />
      <div className="absolute top-0 left-0 right-0 bloom-divider" />

      <div className="section-container relative z-10">
        <SectionHeading title="Skills" subtitle="// tech stack" />

        {/* Workflow file header */}
        <div className="wf-header mb-8 md:mb-10">
          <div className="flex items-center gap-3 mb-4">
            <div className="flex items-center gap-2 px-3 py-1.5 bg-emerald-500/10 border border-emerald-500/20 rounded-full">
              <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-emerald-400 font-mono text-xs">All checks passed</span>
            </div>
            <span className="text-white/20 font-mono text-xs hidden sm:inline">3 jobs completed in 26s</span>
          </div>

          {/* YAML-style header */}
          <div className="font-mono text-xs text-white/25 leading-relaxed hidden md:block">
            <span className="text-white/40">name:</span> bhavya_skillset.yml
            <span className="text-white/15 ml-4"># last updated: continuously</span>
          </div>
        </div>

        {/* Pipeline visualization */}
        <div className="space-y-0">
          {skillCategories.map((category, i) => (
            <div key={category.id}>
              {/* Connector line between jobs */}
              {i > 0 && (
                <div className="pipeline-connector flex justify-start ml-4.75 md:ml-5.75">
                  <div className="w-px h-6 bg-linear-to-b from-emerald-500/30 to-emerald-500/10" />
                </div>
              )}

              {/* Job block */}
              <div className="pipeline-job group">
                <div className="bg-bg-card border border-border rounded-lg overflow-hidden hover:border-emerald-500/20 transition-all duration-500">
                  {/* Job header */}
                  <div className="flex items-center gap-3 px-4 md:px-6 py-3 md:py-4 border-b border-border bg-white/1">
                    {/* Status icon */}
                    <div
                      className={`w-5 h-5 md:w-6 md:h-6 rounded-full flex items-center justify-center shrink-0 transition-all duration-500 ${
                        triggered
                          ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                          : "bg-white/5 text-white/20 border border-white/10"
                      }`}
                      style={triggered ? { transitionDelay: `${i * 400 + 600}ms` } : {}}
                    >
                      <CheckIcon />
                    </div>

                    {/* Job name */}
                    <div className="flex items-center gap-2 flex-1 min-w-0">
                      <span className="text-white/30 group-hover:text-emerald-400/50 transition-colors">
                        <JobIcon job={JOB_LABELS[i]} />
                      </span>
                      <h3 className="font-heading text-base md:text-lg font-semibold text-text-heading truncate">
                        {category.title}
                      </h3>
                    </div>

                    {/* Job meta */}
                    <div className="hidden sm:flex items-center gap-3 shrink-0">
                      <span className="font-mono text-[11px] text-white/20">
                        {category.items.length} steps
                      </span>
                      <span
                        className={`font-mono text-[11px] transition-all duration-500 ${
                          triggered ? "text-emerald-400/50" : "text-white/15"
                        }`}
                        style={triggered ? { transitionDelay: `${i * 400 + 600}ms` } : {}}
                      >
                        {i === 0 ? "8s" : i === 1 ? "12s" : "6s"}
                      </span>
                    </div>
                  </div>

                  {/* Steps (skills) */}
                  <div className="px-4 md:px-6 py-3 md:py-4">
                    <div className="flex flex-wrap gap-x-0 gap-y-0">
                      {category.items.map((skill, j) => (
                        <div
                          key={skill.name}
                          className="flex items-center gap-2 px-3 py-1.5 group/step"
                        >
                          {/* Step status dot */}
                          <div
                            className={`w-1.5 h-1.5 rounded-full shrink-0 transition-all duration-300 ${
                              triggered
                                ? "bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.4)]"
                                : "bg-white/15"
                            }`}
                            style={triggered ? { transitionDelay: `${i * 400 + j * 60 + 800}ms` } : {}}
                          />
                          <span className="font-mono text-xs md:text-sm text-white/50 group-hover/step:text-white/90 transition-colors duration-200 whitespace-nowrap">
                            {skill.name}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Pipeline summary footer */}
        <div className="mt-6 md:mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[11px] text-white/20">
          <span>
            <span className="text-emerald-400/50">
              {skillCategories.reduce((sum, c) => sum + c.items.length, 0)}
            </span>{" "}
            skills loaded
          </span>
          <span className="hidden sm:inline">
            runner: <span className="text-white/30">self-hosted</span>
          </span>
          <span className="hidden sm:inline">
            triggered by: <span className="text-white/30">scroll</span>
          </span>
        </div>
      </div>
    </section>
  );
}
