interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  text?: string;
  align?: "left" | "center";
  tone?: "dark" | "light";
  as?: "h1" | "h2";
  id?: string;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  text,
  align = "left",
  tone = "dark",
  as: Tag = "h2",
  id,
  className = "",
}: SectionHeadingProps) {
  const center = align === "center";
  return (
    <div className={`${center ? "mx-auto text-center" : ""} max-w-3xl ${className}`}>
      {eyebrow ? (
        <p className={`eyebrow ${tone === "light" ? "eyebrow-light" : ""} ${center ? "justify-center" : ""}`}>{eyebrow}</p>
      ) : null}
      <Tag
        id={id}
        className={`mt-4 text-3xl leading-[1.15] font-semibold sm:text-4xl lg:text-[2.75rem] ${
          tone === "light" ? "text-white" : "text-navy-900"
        }`}
      >
        {title}
      </Tag>
      {text ? (
        <p className={`mt-5 text-lg leading-relaxed ${tone === "light" ? "text-navy-100" : "text-muted"}`}>{text}</p>
      ) : null}
    </div>
  );
}
