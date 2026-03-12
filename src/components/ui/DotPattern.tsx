export default function DotPattern({ className = "" }: { className?: string }) {
  return (
    <div
      className={`absolute inset-0 dot-pattern opacity-[0.06] pointer-events-none ${className}`}
      aria-hidden
    />
  );
}
