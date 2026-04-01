import { useRef, useEffect, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { posts } from "@/data/posts";
import type { LogPost } from "@/data/posts";
import SectionHeading from "@/components/ui/SectionHeading";

gsap.registerPlugin(ScrollTrigger);

const TAG_COLORS: Record<string, string> = {
  CAREER: "text-green-400",
  AI_DEV: "text-cyan-400",
  SHIPPED: "text-yellow-400",
  OPEN_SRC: "text-purple-400",
  LEARNING: "text-blue-400",
  REFLECT: "text-orange-400",
};

function LogFileRow({
  post,
  isOpen,
  onToggle,
}: {
  post: LogPost;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const contentRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const content = contentRef.current;
    const inner = innerRef.current;
    if (!content || !inner) return;

    if (isOpen) {
      const height = inner.offsetHeight;
      gsap.fromTo(
        content,
        { height: 0, opacity: 0 },
        { height, opacity: 1, duration: 0.5, ease: "power3.out" }
      );
    } else {
      gsap.to(content, {
        height: 0,
        opacity: 0,
        duration: 0.35,
        ease: "power3.inOut",
      });
    }
  }, [isOpen]);

  const tagColor = TAG_COLORS[post.tag] ?? "text-accent-dim";

  return (
    <div className="log-row border-b border-white/[0.04] last:border-b-0">
      {/* File row — clickable */}
      <button
        onClick={onToggle}
        className="w-full flex items-center gap-3 md:gap-4 px-4 md:px-5 py-3 md:py-3.5 text-left hover:bg-white/[0.02] transition-colors group"
      >
        {/* Chevron */}
        <svg
          className={`w-3 h-3 text-text-muted shrink-0 transition-transform duration-300 ${
            isOpen ? "rotate-90" : ""
          }`}
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M8.25 4.5l7.5 7.5-7.5 7.5"
          />
        </svg>

        {/* File icon */}
        <svg
          className="w-4 h-4 text-text-muted shrink-0"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.5}
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z"
          />
        </svg>

        {/* Filename */}
        <span className="font-mono text-xs md:text-sm text-text-bright group-hover:text-white transition-colors truncate">
          {post.filename}
        </span>

        {/* Spacer */}
        <span className="flex-1" />

        {/* Tag */}
        <span
          className={`hidden sm:inline font-mono text-[10px] md:text-xs ${tagColor} opacity-70`}
        >
          [{post.tag}]
        </span>

        {/* Size */}
        <span className="hidden md:inline font-mono text-[10px] text-text-muted w-16 text-right">
          {post.size}
        </span>

        {/* Date */}
        <span className="font-mono text-[10px] md:text-xs text-text-muted shrink-0">
          {post.date}
        </span>
      </button>

      {/* Expanded report content */}
      <div ref={contentRef} className="overflow-hidden h-0 opacity-0">
        <div ref={innerRef}>
          <div className="px-4 md:px-5 pb-5 pt-1">
            <div className="bg-black/60 border border-white/[0.06] rounded-md p-4 md:p-5 relative overflow-hidden">
              {/* Scanline decoration */}
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

              {/* Report header */}
              <div className="flex items-center gap-2 mb-4 pb-3 border-b border-white/[0.06]">
                <div className="w-2 h-2 rounded-full bg-green-500/60" />
                <span className="font-mono text-[10px] text-text-muted">
                  cat {post.filename}
                </span>
                <span className="flex-1" />
                <a
                  href={post.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-[10px] text-text-muted hover:text-white transition-colors flex items-center gap-1"
                >
                  view on linkedin
                  <svg
                    className="w-3 h-3"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.5}
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M13.5 6H5.25A2.25 2.25 0 0 0 3 8.25v10.5A2.25 2.25 0 0 0 5.25 21h10.5A2.25 2.25 0 0 0 18 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25"
                    />
                  </svg>
                </a>
              </div>

              {/* Log content */}
              <pre className="font-mono text-xs md:text-sm text-white/60 leading-relaxed whitespace-pre-wrap break-words">
                {post.content}
              </pre>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Posts() {
  const sectionRef = useRef<HTMLElement>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate the bucket container
      gsap.from(".s3-bucket", {
        y: 50,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
      });

      // Stagger log rows
      gsap.from(".log-row", {
        x: -20,
        opacity: 0,
        duration: 0.5,
        stagger: 0.08,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".s3-bucket",
          start: "top 80%",
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  if (posts.length === 0) return null;

  const handleToggle = (i: number) => {
    setOpenIndex((prev) => (prev === i ? null : i));
  };

  return (
    <section
      ref={sectionRef}
      id="posts"
      className="relative py-24 md:py-32 xl:py-40"
    >
      <div className="absolute top-0 left-0 right-0 bloom-divider" />

      <div className="section-container">
        <SectionHeading title="Posts" subtitle="// thoughts & updates" />

        {/* S3 Bucket container */}
        <div className="s3-bucket bg-bg-card border border-border rounded-lg overflow-hidden relative noise-overlay">
          <div className="relative z-10">
            {/* Bucket header bar */}
            <div className="flex items-center gap-3 px-4 md:px-5 py-3 border-b border-white/[0.06] bg-white/[0.01]">
              {/* Dots */}
              <div className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-white/10" />
                <div className="w-2.5 h-2.5 rounded-full bg-white/10" />
                <div className="w-2.5 h-2.5 rounded-full bg-white/10" />
              </div>

              {/* Bucket path */}
              <div className="flex items-center gap-1.5 font-mono text-xs overflow-hidden">
                <svg
                  className="w-4 h-4 text-warm shrink-0"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.5}
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M20.25 6.375c0 2.278-3.694 4.125-8.25 4.125S3.75 8.653 3.75 6.375m16.5 0c0-2.278-3.694-4.125-8.25-4.125S3.75 4.097 3.75 6.375m16.5 0v11.25c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125V6.375m16.5 0v3.75m-16.5-3.75v3.75m16.5 0v3.75C20.25 16.153 16.556 18 12 18s-8.25-1.847-8.25-4.125v-3.75m16.5 0c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125"
                  />
                </svg>
                <span className="text-text-muted truncate">
                  s3://
                  <span className="text-warm">bhavya-posts</span>
                  /2026/
                </span>
              </div>

              <span className="flex-1" />

              {/* File count */}
              <span className="font-mono text-[10px] text-text-muted shrink-0">
                {posts.length} objects
              </span>
            </div>

            {/* Column header */}
            <div className="flex items-center gap-3 md:gap-4 px-4 md:px-5 py-2 border-b border-white/[0.04] bg-white/[0.005]">
              <span className="w-3" />
              <span className="w-4" />
              <span className="font-mono text-[10px] text-text-muted uppercase tracking-wider">
                Name
              </span>
              <span className="flex-1" />
              <span className="hidden sm:inline font-mono text-[10px] text-text-muted uppercase tracking-wider">
                Tag
              </span>
              <span className="hidden md:inline font-mono text-[10px] text-text-muted uppercase tracking-wider w-16 text-right">
                Size
              </span>
              <span className="font-mono text-[10px] text-text-muted uppercase tracking-wider">
                Modified
              </span>
            </div>

            {/* Log file rows */}
            {posts.map((post, i) => (
              <LogFileRow
                key={post.filename}
                post={post}
                isOpen={openIndex === i}
                onToggle={() => handleToggle(i)}
              />
            ))}
          </div>
        </div>

        {/* LinkedIn CTA */}
        <div className="mt-8 text-center">
          <a
            href="https://linkedin.com/in/bhavyap12"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-mono text-sm text-text-muted hover:text-white transition-all group"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
            </svg>
            ls -la /linkedin/bhavyap12/*
            <svg
              className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.5}
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
              />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
