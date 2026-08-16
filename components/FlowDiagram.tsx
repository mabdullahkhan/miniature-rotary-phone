"use client";
import { motion } from "framer-motion";

export function FlowDiagram({ steps }: { steps: readonly (readonly [string, string, string])[] }) {
  return <div className="grid gap-3 lg:grid-cols-11">
    {steps.map(([num, title, desc], i) => <motion.div key={num} initial={{ opacity: 0, scale: .96 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * .04 }} className="glass rounded-2xl p-4 lg:col-span-1 min-h-28">
      <div className="text-[10px] uppercase tracking-widest text-cyan-200/70">{num}</div>
      <div className="mt-3 text-sm font-semibold">{title}</div>
      <div className="mt-2 text-[11px] leading-5 text-white/45">{desc}</div>
    </motion.div>)}
  </div>;
}
