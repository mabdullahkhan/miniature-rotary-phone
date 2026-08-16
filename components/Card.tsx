export function Card({ eyebrow, title, text, href }: { eyebrow?: string; title: string; text: string; href?: string }) {
  const inner = <div className="group h-full glass rounded-3xl p-6 transition hover:-translate-y-1 hover:border-cyan-200/25">
    {eyebrow && <div className="kicker">{eyebrow}</div>}
    <h3 className="mt-3 text-xl font-semibold">{title}</h3>
    <p className="mt-3 text-sm leading-7 text-white/55">{text}</p>
    {href && <div className="mt-6 text-xs text-cyan-200">Explore →</div>}
  </div>;
  return href ? <a href={href}>{inner}</a> : inner;
}
