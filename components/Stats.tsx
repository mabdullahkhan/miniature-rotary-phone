import { Reveal } from "@/components/Reveal";
import { stats } from "@/data/content";
export function Stats() { return <div className="grid grid-cols-2 md:grid-cols-3 gap-3">{stats.map(([value,label],i) => <Reveal key={label} delay={i*.05}><div className="glass rounded-2xl p-5"><div className="text-3xl font-semibold text-gradient">{value}</div><div className="mt-2 text-xs uppercase tracking-wider text-white/40">{label}</div></div></Reveal>)}</div>; }
