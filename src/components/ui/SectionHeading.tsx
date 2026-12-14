export default function SectionHeading({
  id,
  eyebrow,
  title,
  text,
  center,
}: {
  id?: string;
  eyebrow: string;
  title: React.ReactNode;
  text?: string;
  center?: boolean;
}) {
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p data-reveal className="eyebrow">{eyebrow}</p>
      <h2 id={id} data-split className="mt-4 font-display text-4xl font-semibold leading-[1.1] text-balance md:text-5xl">
        {title}
      </h2>
      {text && <p data-scrub className="mt-5 text-lg leading-relaxed text-white/80">{text}</p>}
    </div>
  );
}
