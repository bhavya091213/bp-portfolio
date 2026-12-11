import { useRef, useEffect, type CSSProperties } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { experiences, type BrandColors } from "@/data/experience";
import SectionHeading from "@/components/ui/SectionHeading";
import TechTag from "@/components/ui/TechTag";
import AnimatedCounter from "@/components/ui/AnimatedCounter";

gsap.registerPlugin(ScrollTrigger);

/** Seconds each card's glow animation is offset by, so neighbouring cards never drift in step. */
const AURA_STAGGER_SECONDS = 3.7;

/** Exposes a company's palette (and a per-card animation offset) to the `.exp-aura` styles. */
function auraStyle([a, b, c]: BrandColors, index: number): CSSProperties {
  return {
    "--aura-a": a,
    "--aura-b": b,
    "--aura-c": c,
    "--aura-delay": `${-index * AURA_STAGGER_SECONDS}s`,
  } as CSSProperties;
}

/** "Uncork Digital" -> "UD". Used as the watermark when a company has no logo file. */
function companyInitials(company: string): string {
  return company
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => word[0].toUpperCase())
    .join("");
}

/** CSS mask that turns a logo file into a silhouette, pinned to the top-right of the watermark box. */
function logoMaskStyle(logoUrl: string): CSSProperties {
  const image = `url("${logoUrl}")`;
  return {
    maskImage: image,
    WebkitMaskImage: image,
    maskRepeat: "no-repeat",
    WebkitMaskRepeat: "no-repeat",
    maskPosition: "right top",
    WebkitMaskPosition: "right top",
    maskSize: "contain",
    WebkitMaskSize: "contain",
  };
}

export default function Experience() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".exp-card", {
        x: (i) => (i % 2 === 0 ? -60 : 60),
        opacity: 0,
        duration: 0.8,
        stagger: 0.25,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="relative py-24 md:py-32 xl:py-40 overflow-x-clip"
    >
      {/* Bloom divider top */}
      <div className="absolute top-0 left-0 right-0 bloom-divider" />

      <div className="section-container">
        <SectionHeading title="Experience" subtitle="// where I've built" />

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-accent-muted to-transparent md:-translate-x-px" />

          <div className="space-y-12 md:space-y-20 xl:space-y-24">
            {experiences.map((exp, i) => (
              <div key={`${exp.company}-${exp.period}`} className="exp-card relative">
                {/* Timeline dot with glow */}
                <div className="absolute left-0 md:left-1/2 w-3 h-3 bg-white rounded-full -translate-x-[5px] md:-translate-x-1.5 mt-2 z-10 ring-4 ring-bg" style={{ boxShadow: "0 0 12px rgba(255,255,255,0.3)" }} />

                <div
                  className={`md:w-[calc(50%-2.5rem)] xl:w-[calc(50%-3rem)] ${
                    i % 2 === 0
                      ? "md:mr-auto pl-8 md:pl-0"
                      : "md:ml-auto pl-8 md:pl-0"
                  }`}
                >
                  <div className="group relative">
                  {/* Brand-colour glow hugging the card's edges, drifting slowly */}
                  {exp.brandColors && (
                    <div aria-hidden="true" className="exp-aura" style={auraStyle(exp.brandColors, i)}>
                      <span />
                      <span />
                      <span />
                    </div>
                  )}

                  <div className="bg-bg-card border border-border rounded-lg p-6 xl:p-8 hover:border-accent-muted transition-colors duration-300 noise-overlay relative overflow-hidden">
                    {/* Large logo silhouette that fades out where it passes behind the text */}
                    <div aria-hidden="true" className="exp-watermark">
                      {exp.logo ? (
                        <div className="h-full w-full bg-white" style={logoMaskStyle(exp.logo)} />
                      ) : (
                        <span className="block text-right font-heading font-bold text-[9rem] leading-[0.8] tracking-tight text-white select-none">
                          {companyInitials(exp.company)}
                        </span>
                      )}
                    </div>

                    <div className="relative z-10">
                      {/* Header */}
                      <div className="mb-4">
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <h3 className="font-heading text-xl xl:text-2xl font-bold text-text-heading">
                            {exp.company}
                          </h3>
                          {exp.badge && (
                            <span className="text-[10px] font-mono px-2 py-0.5 bg-white/5 text-accent-dim border border-accent-muted rounded-full">
                              {exp.badge}
                            </span>
                          )}
                        </div>
                        <p className="text-text-bright text-sm xl:text-base">{exp.role}</p>
                        <p className="font-mono text-xs text-accent-dim mt-1">
                          {[exp.period, exp.location].filter(Boolean).join(" · ")}
                        </p>
                      </div>

                      {/* Bullets */}
                      <ul className="space-y-2 mb-4">
                        {exp.bullets.map((bullet, j) => (
                          <li
                            key={j}
                            className="text-sm xl:text-base text-text leading-relaxed flex gap-2"
                          >
                            <span className="text-accent-dim mt-1 shrink-0">▸</span>
                            {bullet}
                          </li>
                        ))}
                      </ul>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-1.5">
                        {exp.tags.map((tag) => (
                          <TechTag key={tag} label={tag} />
                        ))}
                      </div>

                      {/* Highlight (link + metrics) */}
                      {exp.highlight && (
                        <div className="mt-6 pt-6 border-t border-border">
                          <a
                            href={exp.highlight.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 font-mono text-sm text-white hover:text-glow transition-all mb-6 group/link"
                          >
                            <span className="w-2 h-2 bg-white rounded-full" style={{ boxShadow: "0 0 8px rgba(255,255,255,0.5)" }} />
                            {exp.highlight.label}
                            <svg className="w-4 h-4 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                            </svg>
                          </a>

                          <div className="grid grid-cols-2 gap-4 xl:gap-6">
                            {exp.highlight.metrics.map((metric) => (
                              <AnimatedCounter
                                key={metric.label}
                                value={metric.value}
                                label={metric.label}
                              />
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
