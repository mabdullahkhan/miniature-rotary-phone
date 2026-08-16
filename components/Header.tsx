"use client";
import Link from "next/link";
import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { nav } from "@/data/nav";

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-white/8 bg-[#07090d]/80 backdrop-blur-xl">
      <div className="shell flex h-18 items-center justify-between">
        <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <span className="grid h-10 w-10 place-items-center rounded-xl border border-cyan-300/30 bg-cyan-300/8 text-cyan-200 font-bold">N</span>
          <span className="leading-tight"><span className="block text-[11px] uppercase tracking-[.28em] text-cyan-200">NextGen</span><span className="block text-sm font-semibold">Research Lab</span></span>
        </Link>
        <nav className="hidden xl:flex items-center gap-4 text-[12px] text-white/70">
          {nav.map((item) => <Link key={item.href} href={item.href} className="hover:text-white transition">{item.label}</Link>)}
        </nav>
        <Link href="/contact" className="hidden md:flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-xs hover:border-cyan-200/40 hover:text-cyan-100 transition">Collaborate <ArrowUpRight size={14}/></Link>
        <button aria-label="Toggle navigation" className="xl:hidden grid place-items-center h-10 w-10 rounded-lg border border-white/10" onClick={() => setOpen(!open)}>{open ? <X size={20}/> : <Menu size={20}/>}</button>
      </div>
      {open && <div className="xl:hidden border-t border-white/8 bg-[#07090d]">
        <nav className="shell py-4 grid grid-cols-2 gap-2">
          {nav.map((item) => <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className="rounded-lg px-3 py-3 text-sm text-white/75 hover:bg-white/5 hover:text-white">{item.label}</Link>)}
        </nav>
      </div>}
    </header>
  );
}
