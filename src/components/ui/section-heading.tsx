type SectionHeadingProps = {
  title: string;
  intro: string;
  as?: "h1" | "h2";
  tone?: "day" | "night";
};

export function SectionHeading({
  title,
  intro,
  as: Heading = "h2",
  tone = "day",
}: SectionHeadingProps) {
  return (
    <div className="flex flex-col gap-4">
      <Heading className="max-w-180 text-heading font-bold text-balance">
        {title}
      </Heading>
      <p
        className={`max-w-145 text-xl/relaxed text-pretty ${tone === "night" ? "text-night-muted" : "text-muted"}`}
      >
        {intro}
      </p>
    </div>
  );
}
