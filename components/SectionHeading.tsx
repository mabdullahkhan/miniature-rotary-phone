export function SectionHeading({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return <div className="max-w-3xl">
    <div className="kicker">{eyebrow}</div>
    <h2 className="mt-4 text-4xl md:text-6xl font-semibold tracking-tight">{title}</h2>
    {text && <p className="mt-5 text-base md:text-lg leading-8 muted">{text}</p>}
  </div>;
}
