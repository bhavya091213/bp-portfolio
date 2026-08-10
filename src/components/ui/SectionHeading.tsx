interface SectionHeadingProps {
  title: string;
  subtitle?: string;
}

export default function SectionHeading({ title, subtitle }: SectionHeadingProps) {
  return (
    <div className="mb-12 md:mb-16 xl:mb-20">
      <div className="flex items-center gap-4 mb-3">
        <div className="h-px flex-1 max-w-16 bg-gradient-to-r from-transparent to-accent-muted" />
        <h2 className="font-section text-4xl md:text-5xl xl:text-6xl leading-[1.3] tracking-wide text-text-heading text-glow">
          {title}
        </h2>
        <div className="h-px flex-1 max-w-16 bg-gradient-to-l from-transparent to-accent-muted" />
      </div>
      {subtitle && (
        <p className="text-center text-text-muted font-mono text-sm">{subtitle}</p>
      )}
    </div>
  );
}
