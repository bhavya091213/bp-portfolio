import { personal } from "@/data/personal";

export default function Footer() {
  return (
    <footer id="contact" className="relative py-16 md:py-24 xl:py-32">
      {/* Bloom divider top */}
      <div className="absolute top-0 left-0 right-0 bloom-divider" />

      {/* Dot pattern fading up */}
      <div
        className="absolute inset-0 dot-pattern-fine opacity-[0.04] pointer-events-none"
        style={{ maskImage: "linear-gradient(to top, black 20%, transparent 80%)" }}
        aria-hidden
      />

      <div className="section-container relative z-10 text-center">
        <h2 className="font-heading text-3xl md:text-4xl xl:text-5xl font-bold text-text-heading mb-4 text-glow">
          Get in touch<span className="text-accent-dim">.</span>
        </h2>
        <p className="text-text-muted font-mono text-sm xl:text-base mb-8 max-w-md mx-auto">
          Always open to new opportunities, collaborations, and interesting conversations about AI & tech.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-6 mb-12">
          <a
            href={`mailto:${personal.email}`}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/5 border border-accent-muted rounded-lg text-white font-mono text-sm hover:bg-white/10 hover:glow transition-all duration-300"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
            </svg>
            {personal.email}
          </a>
          <a
            href={personal.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-text-muted hover:text-white transition-colors font-mono text-sm"
          >
            GitHub
          </a>
          <a
            href={personal.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-text-muted hover:text-white transition-colors font-mono text-sm"
          >
            LinkedIn
          </a>
        </div>

        <div className="pt-8 border-t border-border">
          <p className="font-mono text-xs text-accent-dim tracking-widest uppercase">
            {personal.tagline}
          </p>
          <p className="font-mono text-xs text-text-muted/40 mt-2">
            &copy; {new Date().getFullYear()} Bhavya Patel
          </p>
        </div>
      </div>
    </footer>
  );
}
