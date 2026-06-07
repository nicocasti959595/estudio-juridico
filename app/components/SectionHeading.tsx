import Reveal from "./Reveal";

export default function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "center",
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  align?: "center" | "left";
}) {
  const centered = align === "center";
  return (
    <Reveal
      className={
        centered ? "mx-auto max-w-2xl text-center" : "max-w-2xl text-left"
      }
    >
      <span className={`eyebrow ${centered ? "eyebrow-center" : ""}`}>
        {eyebrow}
      </span>
      <h2 className="mt-5 text-balance font-display text-3xl leading-[1.1] sm:text-4xl md:text-[2.9rem]">
        {title}
      </h2>
      {intro ? (
        <p className="mt-5 text-pretty text-base leading-relaxed text-muted sm:text-lg">
          {intro}
        </p>
      ) : null}
    </Reveal>
  );
}
