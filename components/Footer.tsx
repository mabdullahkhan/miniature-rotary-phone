import Link from "next/link";
import { nav } from "@/data/nav";

export function Footer() {
  return <footer className="border-t border-white/8 bg-black/20">
    <div className="shell py-16">
      <div className="grid gap-12 md:grid-cols-[1.3fr_2fr]">
        <div>
          <div className="kicker">NextGen Research Lab</div>
          <h2 className="mt-4 max-w-lg text-3xl md:text-5xl font-semibold tracking-tight">Research. Engineer. Innovate. Impact.</h2>
          <p className="mt-5 max-w-lg text-sm leading-7 muted">A research-driven technology venture transforming emerging research and engineering innovation into practical technologies, scalable products, and ventures.</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-3">
          {nav.map((item) => <Link key={item.href} href={item.href} className="text-sm text-white/55 hover:text-white transition">{item.label}</Link>)}
        </div>
      </div>
      <div className="mt-12 flex flex-col gap-4 border-t border-white/8 pt-6 text-xs text-white/35 md:flex-row md:items-center md:justify-between">
        <div>© {new Date().getFullYear()} NextGen Research Lab. All rights reserved.</div>
        <div className="flex gap-4"><span>[LINKEDIN]</span><span>[YOUTUBE]</span><span>[X/TWITTER]</span></div>
      </div>
    </div>
  </footer>;
}
