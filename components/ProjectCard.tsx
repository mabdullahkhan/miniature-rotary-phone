import Link from "next/link";
import type { Project } from "@/lib/types";
export function ProjectCard({ project }: { project: Project }) {
  return <Link href={`/projects#${project.slug}`} className="group block glass overflow-hidden rounded-3xl">
    <div className="aspect-[16/9] grid-bg bg-white/[.02] relative overflow-hidden"><div className="absolute inset-0 grid place-items-center text-[10px] tracking-widest text-white/25">[UPLOAD PROJECT IMAGE]</div><div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"/></div>
    <div className="p-6"><div className="flex items-center justify-between gap-4"><span className="kicker">{project.category}</span><span className="text-[10px] rounded-full border border-white/10 px-2 py-1 text-white/45">{project.status}</span></div><h3 className="mt-3 text-xl font-semibold group-hover:text-cyan-100 transition">{project.title}</h3><p className="mt-3 text-sm leading-6 text-white/55">{project.description}</p></div>
  </Link>;
}
