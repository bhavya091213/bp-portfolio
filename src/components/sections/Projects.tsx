import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { projects } from "@/data/projects";
import SectionHeading from "@/components/ui/SectionHeading";
import TechTag from "@/components/ui/TechTag";

gsap.registerPlugin(ScrollTrigger);

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const track = trackRef.current;
    if (!wrapper || !track) return;

    // Wait a tick for layout
    const raf = requestAnimationFrame(() => {
      const scrollAmount = track.scrollWidth - wrapper.offsetWidth;

      const ctx = gsap.context(() => {
        gsap.to(track, {
          x: () => -scrollAmount,
          ease: "none",
          scrollTrigger: {
            trigger: wrapper,
            start: "top top",
            end: () => `+=${scrollAmount}`,
            pin: true,
            scrub: 0.5,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });
      });

      return () => ctx.revert();
    });

    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <section ref={sectionRef} id="projects" className="relative">
      <div className="absolute top-0 left-0 right-0 bloom-divider z-10" />

      {/* Pinned wrapper — this is what gets pinned, must be 100vh */}
      <div ref={wrapperRef} className="h-screen overflow-hidden relative">
        {/* Dot grid background */}
        <div className="absolute inset-0 dot-pattern opacity-[0.03] pointer-events-none" />

        {/* Heading — top of pinned area */}
        <div
          className="pb-4 section-container relative z-10"
          style={{ paddingTop: "7rem" }}
        >
          <SectionHeading title="Projects" subtitle="// scroll to browse" />
        </div>

        {/* Horizontal track */}
        <div
          ref={trackRef}
          className="flex items-start gap-4 md:gap-5 px-6 md:px-12 xl:px-16 will-change-transform absolute top-[26%] md:top-[max(24%,14.5rem)]"
        >
          {projects.map((project) => (
            <div
              key={project.title}
              className="group relative bg-bg-card border border-border rounded-xl overflow-hidden hover:border-white/20 transition-all duration-500 hover:glow shrink-0 w-[80vw] sm:w-[60vw] md:w-[420px] lg:w-[440px] xl:w-[480px] h-[68vh] md:h-[clamp(26rem,64vh,36rem)] flex flex-col"
            >
              {/* Project image — compact */}
              {project.image && (
                <div className="h-24 md:h-32 overflow-hidden border-b border-border shrink-0">
                  <img
                    src={project.image}
                    alt={project.imageAlt ?? project.title}
                    className="w-full h-full object-cover opacity-70 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                    loading="lazy"
                  />
                </div>
              )}

              <div className="relative z-10 p-5 xl:p-6 flex flex-col flex-1 min-h-0">
                {/* Header */}
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h3 className="font-heading text-lg xl:text-xl font-bold text-white group-hover:text-glow transition-all duration-300">
                    {project.title}
                  </h3>
                  {project.metric && (
                    <span className="text-[10px] font-mono text-white bg-white/5 px-2 py-0.5 rounded-full border border-white/15 shrink-0 whitespace-nowrap">
                      {project.metric}
                    </span>
                  )}
                </div>

                <p className="text-[11px] font-mono text-warm mb-2 tracking-wide">
                  {project.subtitle}
                </p>

                <p className="text-sm text-white/50 leading-relaxed mb-3 line-clamp-2">
                  {project.description}
                </p>

                {/* Bullets — scrollable overflow */}
                <ul className="space-y-1.5 mb-3 flex-1 overflow-y-auto min-h-0">
                  {project.bullets.map((bullet, i) => (
                    <li key={i} className="text-xs text-white/35 leading-relaxed flex gap-2">
                      <span className="text-white/45 mt-0.5 shrink-0">▸</span>
                      {bullet}
                    </li>
                  ))}
                </ul>

                {/* Tags */}
                <div className="flex flex-wrap gap-1 mb-3 shrink-0">
                  {project.tags.slice(0, 5).map((tag) => (
                    <TechTag key={tag} label={tag} />
                  ))}
                  {project.tags.length > 5 && (
                    <span className="text-[10px] font-mono text-white/25 self-center">
                      +{project.tags.length - 5}
                    </span>
                  )}
                </div>

                {/* Links */}
                {project.links && (
                  <div className="flex items-center gap-4 pt-3 border-t border-white/5 shrink-0">
                    {project.links.github && (
                      <a
                        href={project.links.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-xs font-mono text-white/40 hover:text-white transition-colors"
                      >
                        <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                        </svg>
                        Source
                      </a>
                    )}
                    {project.links.demo && (
                      <a
                        href={project.links.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-xs font-mono text-white/40 hover:text-white transition-colors"
                      >
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                        </svg>
                        Demo
                      </a>
                    )}
                  </div>
                )}
              </div>
            </div>
          ))}

          {/* End spacer */}
          <div className="shrink-0 w-[20vw]" />
        </div>
      </div>
    </section>
  );
}
