type VisualPlaceholderProps = {
  label: string;
  className?: string;
};

export function VisualPlaceholder({
  label,
  className = "",
}: VisualPlaceholderProps) {
  return (
    <div
      className={`technical-grid relative overflow-hidden border border-line bg-[#dfe7e4] ${className}`}
      role="img"
      aria-label={`${label}. Approved imagery pending.`}
    >
      <div className="absolute inset-[12%] border border-white/80 bg-white/25 backdrop-blur-[2px]" />
      <div className="absolute bottom-[8%] right-[8%] h-[48%] w-[46%] border border-accent/50 bg-teal-100/30" />
      <p className="absolute left-4 top-4 max-w-[70%] text-[0.65rem] font-semibold uppercase leading-5 tracking-[0.18em] text-neutral-600">
        {label}
      </p>
      <p className="absolute bottom-4 left-4 text-[0.65rem] uppercase tracking-[0.15em] text-neutral-500">
        Approved imagery pending
      </p>
    </div>
  );
}
