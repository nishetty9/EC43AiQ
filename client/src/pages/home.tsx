import { motion } from "framer-motion";
import { 
  Cpu, 
  Network, 
  BarChart3, 
  Terminal, 
  Server, 
  Cloud, 
  Zap,
  Database,
  FlaskConical,
  Compass,
  Layers,
  ArrowRight
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { NeuralNetworkVisual, HoloCoreVisual } from "@/components/hero-visuals";

// Grid layout: 3 cols on lg (two featured cards span 2 → 3 full rows),
// 2 cols on md (first card spans 2 → 4 full rows). Keep featured cards first and last.
type FocusArea = {
  icon: typeof Cpu;
  title: string;
  description: string;
  /** Breakpoint from which the card spans 2 columns and switches to a wide, side-by-side layout. */
  wideFrom?: "sm" | "lg";
};

// Tailwind needs literal class names, so map each layout to full strings.
const cardLayout = {
  normal: { li: "", content: "flex-col", num: "", numWide: "hidden", title: "text-lg", desc: "" },
  sm: {
    li: "md:col-span-2",
    content: "flex-col sm:flex-row sm:items-start",
    num: "sm:hidden",
    numWide: "hidden sm:inline",
    title: "text-lg sm:text-xl md:text-2xl",
    desc: "md:text-lg max-w-xl",
  },
  lg: {
    li: "lg:col-span-2",
    content: "flex-col lg:flex-row lg:items-start",
    num: "lg:hidden",
    numWide: "hidden lg:inline",
    title: "text-lg lg:text-2xl",
    desc: "lg:text-lg max-w-xl",
  },
} as const;

const focusAreas: FocusArea[] = [
  {
    icon: Cpu,
    title: "Foundational AI & ML Research",
    description:
      "Core research into machine learning methods, model architectures, and training techniques that underpin everything else we build.",
    wideFrom: "sm",
  },
  {
    icon: Terminal,
    title: "AI Agents & Automation",
    description: "Internal and experimental agent frameworks for automating research and engineering workflows.",
  },
  {
    icon: BarChart3,
    title: "Market Data & Analytics",
    description: "Platforms for processing, analyzing, and simulating large-scale market data for research.",
  },
  {
    icon: Network,
    title: "Backtesting Environments",
    description: "Reproducible research environments for testing models and hypotheses against historical data.",
  },
  {
    icon: Cloud,
    title: "Cloud & Hybrid Infrastructure",
    description: "Design of cloud, data center, and hybrid environments that scale with research workloads.",
  },
  {
    icon: Zap,
    title: "Low-Latency Systems",
    description: "Performance engineering and optimization for time-sensitive, high-throughput systems.",
  },
  {
    icon: Server,
    title: "HPC & AI-Optimized Architectures",
    description:
      "High-performance computing and GPU-accelerated architectures purpose-built for demanding AI training and inference.",
    wideFrom: "lg",
  },
];

/** Consistent section heading: mono "eyebrow" label + sans-serif title + brand underline. */
function SectionHeading({ index, label, title, id, center = false }: {
  index: string;
  label: string;
  title: string;
  id: string;
  center?: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={center ? "text-center" : ""}
    >
      <p className="font-mono text-sm text-primary mb-3" aria-hidden="true">
        {index} <span className="text-muted-foreground/60">/</span> {label}
      </p>
      <h2 id={id} className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-4">
        {title}
      </h2>
      <div className={`h-1 w-20 rounded-full bg-gradient-to-r from-brand-blue via-brand-teal to-brand-lime ${center ? "mx-auto" : ""}`} />
    </motion.div>
  );
}

const principles = [
  {
    icon: FlaskConical,
    title: "Research-first",
    description: "Work starts with questions and experiments. Ideas are tested and measured before they are built out.",
  },
  {
    icon: Compass,
    title: "Independent",
    description: "Self-directed research and internal systems development, with room to pursue long-horizon problems.",
  },
  {
    icon: Layers,
    title: "Systems-minded",
    description: "Models, data, and infrastructure are designed together, because performance depends on all three.",
  },
];

const techStack = [
  { icon: Database, label: "Data", tags: ["Market & research data", "Distributed pipelines"], accent: "border-brand-blue/50 text-brand-blue" },
  { icon: Server, label: "Compute", tags: ["GPU acceleration", "HPC clusters"], accent: "border-brand-blue/50 text-primary" },
  { icon: Cpu, label: "Models", tags: ["ML research", "AI agents"], accent: "border-brand-teal/50 text-brand-teal" },
  { icon: BarChart3, label: "Insight", tags: ["Analytics", "Simulation", "Backtesting"], accent: "border-brand-lime/50 text-brand-lime" },
];

export default function Home() {
  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <div id="top" className="min-h-screen bg-background text-foreground overflow-x-hidden selection:bg-primary/20">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-md focus:bg-primary focus:text-primary-foreground font-mono text-sm"
      >
        Skip to content
      </a>

      {/* Navigation */}
      <nav aria-label="Main" className="fixed top-0 w-full z-50 glass-panel border-b border-white/5">
        <div className="container mx-auto px-6 h-16 md:h-20 flex items-center justify-between">
          <motion.a
            href="#top"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center"
            aria-label="EC43AIQ home"
          >
            <picture>
              <source srcSet="/logo.webp" type="image/webp" />
              <img
                src="/logo.png"
                alt="EC43AIQ"
                width={520}
                height={173}
                className="h-9 md:h-11 w-auto object-contain"
              />
            </picture>
          </motion.a>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex items-center gap-8"
          >
            <div className="hidden md:flex items-center gap-8 text-sm font-mono text-muted-foreground">
              {[
                { href: "#focus", label: "Focus" },
                { href: "#technology", label: "Technology" },
                { href: "#about", label: "About" },
              ].map((link) => (
                <a key={link.href} href={link.href} className="hover:text-white transition-colors">
                  {link.label}
                </a>
              ))}
            </div>
          </motion.div>
        </div>
      </nav>

      <main id="main">
      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex items-center justify-center pt-28 pb-16 md:pt-20 md:pb-0 overflow-hidden">
        <div className="absolute inset-0 z-0" aria-hidden="true">
          <div className="absolute inset-0 bg-background/80 z-10" />
          <picture>
            <source srcSet="/hero-bg.webp" type="image/webp" />
            <img
              src="/hero-bg.png"
              alt=""
              fetchPriority="high"
              className="w-full h-full object-cover opacity-50"
            />
          </picture>
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent z-20" />
        </div>

        <div className="container mx-auto px-6 relative z-30 xl:grid xl:grid-cols-[minmax(0,1fr)_minmax(0,460px)] xl:gap-12 xl:items-center">
          <motion.div 
            initial="initial"
            animate="animate"
            variants={staggerContainer}
            className="max-w-4xl"
          >
            <motion.div variants={fadeInUp} className="mb-6 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-mono">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              System Online
            </motion.div>
            
            <motion.h1 variants={fadeInUp} className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-8 leading-tight">
              AI Research & <br aria-hidden="true" />
              <span className="brand-gradient-text">
                Systems Engineering
              </span>
            </motion.h1>
            
            <motion.p variants={fadeInUp} className="text-xl md:text-2xl text-muted-foreground leading-relaxed max-w-2xl font-light">
              EC43AIQ, LLC is a research-driven technology organization focused on artificial intelligence systems, analytics, and high-performance infrastructure supporting financial market research.
            </motion.p>

            <motion.div variants={fadeInUp} className="mt-10 flex flex-col sm:flex-row gap-4">
              <a
                href="#focus"
                className="group inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-primary text-primary-foreground font-mono text-sm font-medium hover:bg-primary/90 transition-colors"
              >
                Explore Focus Areas
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </a>
            </motion.div>
          </motion.div>

          {/* Decorative graphic, wide screens only */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="hidden xl:block"
          >
            <HoloCoreVisual />
          </motion.div>
        </div>
      </section>

      {/* Focus Areas */}
      <section id="focus" aria-labelledby="focus-title" className="py-24 bg-background relative tech-grid">
        <div className="container mx-auto px-6">
          <div className="mb-16">
            <SectionHeading index="01" label="Focus" title="Focus Areas" id="focus-title" />
          </div>

          <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {focusAreas.map((item, i) => {
              const layout = cardLayout[item.wideFrom ?? "normal"];
              const num = String(i + 1).padStart(2, "0");
              return (
              <motion.li
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (i % 3) * 0.1 }}
                className={layout.li}
              >
                <Card className="h-full bg-card/50 backdrop-blur-sm border-white/5 hover:border-primary/50 transition-colors group">
                  <CardContent className={`p-6 md:p-8 flex h-full gap-5 ${layout.content}`}>
                    <div className="flex items-center justify-between">
                      <div className="inline-flex p-3 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                        <item.icon className="h-6 w-6" aria-hidden="true" />
                      </div>
                      <span className={`font-mono text-xs text-muted-foreground/70 ${layout.num}`} aria-hidden="true">
                        {num}
                      </span>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-baseline justify-between gap-4 mb-2">
                        <h3 className={`font-semibold text-white ${layout.title}`}>
                          {item.title}
                        </h3>
                        <span className={`font-mono text-xs text-muted-foreground/70 ${layout.numWide}`} aria-hidden="true">
                          {num}
                        </span>
                      </div>
                      <p className={`text-muted-foreground leading-relaxed ${layout.desc}`}>
                        {item.description}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </motion.li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Tech & Infrastructure */}
      <section id="technology" aria-labelledby="technology-title" className="py-24 border-t border-white/5 bg-secondary/20">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="mb-8">
                <SectionHeading index="02" label="Technology" title="Technology & Infrastructure" id="technology-title" />
              </div>
              <div className="space-y-6 text-muted-foreground text-lg leading-relaxed">
                <p>
                  EC43AIQ specializes in designing and experimenting with scalable, high-performance AI systems. Work spans cloud-native platforms, GPU-accelerated computing, distributed data pipelines, and performance-critical architectures.
                </p>
                <p className="pl-4 border-l-2 border-primary/50 italic text-base">
                  References to financial markets or trading are limited to research, modeling, analytics, and internal system development.
                </p>
              </div>
            </motion.div>
            
            <motion.figure
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative rounded-2xl border border-white/10 bg-black/60 p-6 md:p-8 overflow-hidden"
            >
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-brand-teal/10 via-transparent to-transparent pointer-events-none" aria-hidden="true" />
              <figcaption className="relative font-mono text-xs text-muted-foreground mb-6 flex items-center justify-between">
                <span>// research_stack</span>
                <span className="text-primary/80">data → insight</span>
              </figcaption>

              <ol className="relative space-y-3">
                {/* connecting rail */}
                <div className="absolute left-[1.375rem] top-6 bottom-6 w-px bg-gradient-to-b from-brand-blue via-brand-teal to-brand-lime opacity-40" aria-hidden="true">
                  <span className="stack-pulse absolute -left-[3px] h-[7px] w-[7px] rounded-full bg-primary shadow-[0_0_12px_var(--color-primary)]" />
                </div>

                {techStack.map((layer, i) => (
                  <motion.li
                    key={layer.label}
                    initial={{ opacity: 0, x: 16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.15 + i * 0.1 }}
                    className="relative flex items-start gap-4 rounded-lg border border-white/5 bg-card/60 p-3 pr-4"
                  >
                    <div className={`relative z-10 shrink-0 p-2 rounded-md bg-background border ${layer.accent}`}>
                      <layer.icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-mono text-sm font-medium text-white">{layer.label}</p>
                      <ul className="mt-2 flex flex-wrap gap-1.5">
                        {layer.tags.map((tag) => (
                          <li key={tag} className="font-mono text-[11px] leading-none px-2 py-1 rounded bg-white/5 text-muted-foreground">
                            {tag}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.li>
                ))}
              </ol>

              <div className="relative mt-4 pt-4 border-t border-dashed border-white/10 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[11px] text-muted-foreground">
                <Cloud className="h-4 w-4 text-primary/70" aria-hidden="true" />
                <span className="text-white/80">Runs on</span>
                {["Cloud", "Data center", "Hybrid"].map((env) => (
                  <span key={env} className="px-2 py-1 rounded border border-white/10">{env}</span>
                ))}
              </div>
            </motion.figure>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" aria-labelledby="about-title" className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
            <div className="lg:col-span-2">
              <div className="mb-8">
                <SectionHeading index="03" label="About" title="An independent research lab" id="about-title" />
              </div>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-lg text-muted-foreground leading-relaxed"
              >
                EC43AIQ, LLC is an independent technology and research company. Our work centers on experimentation, system design, and long-term research initiatives where AI, infrastructure, and data-intensive computing meet.
              </motion.p>

              {/* Decorative neural-network graphic */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="hidden sm:block mt-10 max-w-md mx-auto lg:mx-0"
              >
                <NeuralNetworkVisual />
              </motion.div>
            </div>

            <ul className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-4 self-center">
              {principles.map((p, i) => (
                <motion.li
                  key={p.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex flex-col lg:flex-row gap-4 rounded-xl border border-white/5 bg-card/50 p-6"
                >
                  <div className="shrink-0 inline-flex h-11 w-11 items-center justify-center rounded-lg bg-brand-lime/10 text-brand-lime">
                    <p.icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-1">{p.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{p.description}</p>
                  </div>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      </main>

      {/* Footer & Disclosures */}
      <footer className="bg-black border-t border-white/10 pt-16 pb-8">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto space-y-12">
            <div>
              <h2 className="text-lg font-semibold text-white mb-4">Disclosures</h2>
              <div className="space-y-4 text-sm text-muted-foreground">
                <p>
                  EC43AIQ, LLC is a technology and research organization. It does not provide investment advice, brokerage services, portfolio management, or trade execution.
                </p>
                <p>
                  Any references to securities, markets, or trading are for research, analytical, and software development purposes only.
                </p>
              </div>
            </div>
            
            <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/10 gap-4">
              <p className="text-sm text-muted-foreground font-mono">
                © {new Date().getFullYear()} EC43AIQ, LLC. All rights reserved.
              </p>
              <a href="mailto:info@ec43aiq.com" className="text-xs text-muted-foreground hover:text-white transition-colors font-mono">
                info@ec43aiq.com
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}