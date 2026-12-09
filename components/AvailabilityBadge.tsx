/**
 * "Available for work" pill with a green pulsing dot.
 * Text comes from config/site.ts so it can be edited in one place.
 */
export default function AvailabilityBadge({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  return (
    <span
      role="status"
      className={`inline-flex items-center gap-2 rounded-full border border-[#3c3c3c] bg-[#252526] px-3 py-1 font-mono text-xs text-[#cccccc] ${className}`}
    >
      <span className="relative flex h-2 w-2" aria-hidden="true">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#28c840] opacity-75" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-[#28c840]" />
      </span>
      {text}
    </span>
  );
}
