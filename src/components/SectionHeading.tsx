interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  theme?: "light" | "dark";
  as?: "h1" | "h2";
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  theme = "light",
  as = "h2",
}: SectionHeadingProps) {
  const centered = align === "center";
  const HeadingTag = as;
  return (
    <div className={centered ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <span
        className={`eyebrow ${centered ? "justify-center" : ""} text-gold`}
      >
        {eyebrow}
      </span>
      <HeadingTag
        className={`mt-4 text-[clamp(2.15rem,4.5vw,3.75rem)] font-medium leading-[1.08] tracking-tight ${
          theme === "dark" ? "text-white" : "text-ink"
        }`}
      >
        {title}
      </HeadingTag>
      {description && (
        <p
          className={`mt-5 text-base leading-relaxed sm:text-[1.05rem] ${
            theme === "dark" ? "text-white/65" : "text-stone"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
