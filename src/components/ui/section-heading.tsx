type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  tone?: "light" | "dark";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  tone = "light",
}: SectionHeadingProps) {
  const titleColor = tone === "dark" ? "text-white" : "text-neutral-950";
  const bodyColor = tone === "dark" ? "text-neutral-300" : "text-neutral-600";
  const eyebrowColor = tone === "dark" ? "text-teal-300" : "text-accent-strong";

  return (
    <div className="max-w-3xl">
      {eyebrow ? (
        <p
          className={`mb-4 text-xs font-semibold uppercase tracking-[0.2em] ${eyebrowColor}`}
        >
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={`text-3xl font-semibold leading-tight tracking-[-0.03em] sm:text-5xl ${titleColor}`}
      >
        {title}
      </h2>
      {description ? (
        <p className={`mt-5 text-lg leading-8 ${bodyColor}`}>{description}</p>
      ) : null}
    </div>
  );
}
