export default function TechTag({ label }: { label: string }) {
  return (
    <span className="inline-block px-3 py-1 text-xs font-mono bg-white/[0.03] border border-border rounded text-text-muted hover:text-white hover:border-accent-muted transition-all duration-200">
      {label}
    </span>
  );
}
