import Link from "next/link";
import { ArrowRight, ArrowUpRight, BrainCircuit, Cpu, Globe2, HeartPulse, Layers3, Rocket, Sparkles } from "lucide-react";
import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { FlowDiagram } from "@/components/FlowDiagram";
import { Card } from "@/components/Card";
import { Stats } from "@/components/Stats";
import { brand, ecosystem, products, projects, researchAreas } from "@/data/content";
import { ProjectCard } from "@/components/ProjectCard";

const capabilities = [
  ["Research", "Scientific discovery, applied research, publications, datasets and intellectual property."],
  ["R&D", "Hardware, software, AI, IoT, robotics, sensing and emerging technologies."],
  ["Innovation", "Turning research into functional prototypes and technology demonstrators."],
  ["Product Development", "Transforming validated prototypes into usable and scalable products."],
  ["Ventures", "Building commercial ventures around high-potential technologies."],
  ["Impact", "Deploying technologies that address real-world challenges."],
];

export default function Home() {
  return <>
    <section className="relative overflow-hidden grid-bg">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(54,168,255,.16),transparent_42%)]"/>
      <Container className="relative py-28 md:py-36">
        <div className="max-w-6xl">
          <div className="kicker">{brand.positioning}</div>
          <h1 className="mt-6 max-w-5xl text-6xl md:text-[clamp(72px,10vw,132px)] font-semibold leading-[.9] tracking-[-.055em]">Research.<br/><span className="text-gradient">Engineer.</span><br/>Innovate. Impact.</h1>
          <p className="mt-8 max-w-2xl text-base md:text-xl leading-8 text-white/55">We transform emerging research and engineering innovation into technologies, products, and ventures designed to solve real-world problems.</p>
          <div className="mt-9 flex flex-wrap gap-3"><Link href="/research" className="rounded-full bg-white text-black px-5 py-3 text-sm font-semibold hover:bg-cyan-100 transition">Explore Our Research <ArrowRight className="inline ml-2" size={15}/></Link><Link href="/innovation" className="rounded-full border border-white/15 px-5 py-3 text-sm hover:border-cyan-200/40 transition">Discover Our Innovations <ArrowUpRight className="inline ml-2" size={15}/></Link></div>
        </div>
        <Reveal className="mt-20"><div className="glass rounded-[32px] p-6 md:p-10"><div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between"><div><div className="kicker">Signature system</div><h2 className="mt-3 text-2xl md:text-4xl font-semibold">The research-to-market engine</h2></div><div className="text-sm text-white/45 max-w-sm">A continuous path from knowledge to technology, product, venture and impact.</div></div><div className="mt-10 grid gap-2 md:grid-cols-8"><div className="md:col-span-7 h-1 rounded-full bg-gradient-to-r from-cyan-300 via-blue-300 to-violet-400"/><div className="md:col-span-1 h-1 rounded-full bg-white/10"/></div><div className="mt-4 flex flex-wrap justify-between gap-4 text-[10px] uppercase tracking-[.2em] text-white/30"><span>Knowledge</span><span>Technology</span><span>Prototype</span><span>Validation</span><span>Product</span><span>Venture</span><span>Impact</span></div></div></Reveal>
      </Container>
    </section>

    <section className="section"><Container><SectionHeading eyebrow="What we do" title="A full-stack innovation ecosystem." text="NextGen is structured to move ideas across the development lifecycle instead of leaving research at publication."/><div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-4">{capabilities.map(([title,text],i)=><Reveal key={title} delay={i*.05}><Card title={title} text={text} href={`/${title.toLowerCase().replaceAll(' ','-').replace('product-development','products')}`}/></Reveal>)}</div></Container></section>

    <section className="section bg-white/[.02] border-y border-white/8"><Container><SectionHeading eyebrow="Research" title="We research what comes next." text="Our research ecosystem explores emerging technologies, scientific questions, and interdisciplinary challenges with the goal of turning knowledge into meaningful innovation."/><div className="mt-10 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">{researchAreas.map((area,i)=><Reveal key={area.name} delay={i*.03}><div className="glass rounded-2xl p-4 min-h-24"><div className="text-sm font-medium">{area.name}</div><div className="mt-2 text-[9px] uppercase tracking-[.18em] text-cyan-200/55">{area.label}</div></div></Reveal>)}</div><div className="mt-8"><Link href="/research" className="text-sm text-cyan-200">View research ecosystem →</Link></div></Container></section>

    <section className="section"><Container><SectionHeading eyebrow="Pipeline" title="Research → Product → Impact" text="The pipeline is designed as an interactive operating model for moving ideas through engineering and validation."/><div className="mt-12"><FlowDiagram steps={ecosystem}/></div></Container></section>

    <section className="section bg-white/[.02] border-y border-white/8"><Container><div className="grid gap-10 lg:grid-cols-[1.1fr_.9fr] lg:items-end"><SectionHeading eyebrow="Product ecosystem" title="Research becomes a product system." text="Validated technologies can evolve into products, product families, or future ventures under the broader NextGen ecosystem."/><Link href="/products" className="text-sm text-cyan-200">Explore the portfolio →</Link></div><div className="mt-10 grid md:grid-cols-2 lg:grid-cols-5 gap-4">{products.map((product,i)=><Reveal key={product.slug} delay={i*.05}><Card eyebrow={product.eyebrow} title={product.name} text={product.description} href={`/products/${product.slug}`}/></Reveal>)}</div></Container></section>

    <section className="section"><Container><div className="grid gap-10 lg:grid-cols-[.85fr_1.15fr] lg:items-end"><SectionHeading eyebrow="Projects" title="Build, test, learn, iterate." text="The portfolio is designed for projects spanning healthcare, IoT, robotics, AI, sustainability, space, smart systems and other future technology areas."/><Link href="/projects" className="text-sm text-cyan-200">Open project portfolio →</Link></div><div className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-4">{projects.map((project,i)=><Reveal key={project.slug} delay={i*.05}><ProjectCard project={project}/></Reveal>)}</div></Container></section>

    <section className="section bg-white/[.02] border-y border-white/8"><Container><SectionHeading eyebrow="Impact" title="Technology is only valuable when it creates impact." text="Impact can be scientific, human, environmental, industrial, economic or societal—and should be measured with real data as the organization grows."/><div className="mt-10"><Stats/></div></Container></section>

    <section className="section"><Container><div className="glass rounded-[32px] p-8 md:p-14 relative overflow-hidden"><div className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-cyan-300/10 blur-3xl"/><div className="relative grid gap-8 md:grid-cols-[1fr_auto] md:items-end"><div><div className="kicker">Engage with the ecosystem</div><h2 className="mt-4 text-4xl md:text-6xl font-semibold tracking-tight">Let’s build what comes next.</h2><p className="mt-5 max-w-2xl text-white/50 leading-7">Research collaboration, industry partnership, investment, technology licensing and product collaboration can all connect through the NextGen platform.</p></div><Link href="/contact" className="rounded-full bg-white text-black px-5 py-3 text-sm font-semibold hover:bg-cyan-100 transition">Start a conversation <ArrowUpRight className="inline ml-2" size={15}/></Link></div></div></Container></section>
  </>;
}
