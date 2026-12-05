import { motion } from "motion/react";
import { ExternalLink, ArrowRight, Github } from "lucide-react";
import { aiProjects, fullStackProjects, type Project } from "../../../data/portfolio-data";
import { SectionHeading } from "../ui/SectionHeading";
import { Button } from "../ui/Button";

function EditorialRow({ p, i, emphasis = false }: { p: Project; i: number; emphasis?: boolean }) {
  const reversed = i % 2 === 1;

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`grid md:grid-cols-2 gap-8 md:gap-14 items-center border-t pt-12 sm:pt-16 ${
        emphasis ? "border-[rgba(124,108,244,0.18)]" : "border-white/[0.06]"
      }`}
    >
      {/* Image */}
      <div className={`relative group ${reversed ? "md:order-2" : ""}`}>
        <div
          className="relative overflow-hidden rounded-2xl border aspect-[16/10] bg-surface"
          style={{
            borderColor: emphasis ? "rgba(124,108,244,0.22)" : "rgba(255,255,255,0.06)",
            boxShadow: emphasis ? "0 20px 50px rgba(124,108,244,0.08)" : undefined,
          }}
        >
          <span
            className="absolute -top-7 -left-2 z-[1] pointer-events-none select-none font-mono-label text-[64px] sm:text-[84px] font-semibold leading-none"
            style={{ color: "var(--foreground)", opacity: 0.05 }}
            aria-hidden="true"
          >
            {p.number}
          </span>
          <img
            src={p.image}
            alt={p.title}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
          />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.04)" }}
          />
        </div>
      </div>

      {/* Content */}
      <div className={`flex flex-col items-start gap-4 ${reversed ? "md:order-1" : ""}`}>
        <p className="font-mono-label text-[11px] uppercase tracking-[0.2em] font-semibold" style={{ color: "var(--primary)" }}>
          {p.category} — {String(i + 1).padStart(2, "0")}
        </p>

        <h3
          className="text-3xl sm:text-4xl font-extrabold tracking-tight"
          style={{ color: "var(--foreground)", lineHeight: 1.08 }}
        >
          {p.title}
        </h3>

        <p className="text-base font-medium" style={{ color: "var(--primary)" }}>
          {p.subtitle}
        </p>

        <p className="text-[15px] sm:text-base leading-[1.7]" style={{ color: "var(--foreground-secondary)" }}>
          {p.description}
        </p>

        <div className="flex flex-wrap gap-2 mt-1">
          {p.tags.map((t) => (
            <span
              key={t}
              className="font-mono-label text-[11px] px-2.5 py-1 rounded-full"
              style={{
                background: "rgba(255,255,255,0.035)",
                color: "var(--foreground-muted)",
                border: "1px solid rgba(255,255,255,0.07)",
              }}
            >
              {t}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap gap-3 mt-2">
          <Button variant="primary" href={p.live} target="_blank" rel="noreferrer" icon={<ExternalLink size={14} />} className="text-[13px] h-11 px-5">
            Live Demo
          </Button>
          <Button variant="secondary" href={p.github} target="_blank" rel="noreferrer" icon={<Github size={14} />} className="text-[13px] h-11 px-5">
            Source Code
          </Button>
        </div>
      </div>
    </motion.div>
  );
}

export function FeaturedProjectsSection() {
  const featuredAI = aiProjects.filter((p) => p.featured).slice(0, 2);
  const featuredFullStack = fullStackProjects.filter((p) => p.featured).slice(0, 2);

  return (
    <section id="projects" className="py-24 sm:py-32 px-5 sm:px-6 relative">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12 sm:mb-16">
          <SectionHeading
            eyebrow="03 · Selected Work"
            title={<>Selected <span className="font-serif-accent">Projects</span></>}
            description="Highlighted AI systems and full-stack applications — centered on RAG, LLM workflows, and agentic architectures."
            className="mb-0"
            showRule
          />
          <Button
            variant="secondary"
            to="/projects"
            iconRight
            icon={<ArrowRight size={16} />}
            className="self-start sm:self-auto"
          >
            View All Projects
          </Button>
        </div>

        {/* AI Projects — Primary Focus */}
        <div
          className="mb-20 sm:mb-24 rounded-3xl p-6 sm:p-10 border"
          style={{
            background: "linear-gradient(180deg, rgba(124,108,244,0.045) 0%, rgba(124,108,244,0.01) 100%)",
            borderColor: "rgba(124,108,244,0.16)",
          }}
        >
          <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
            <div className="flex items-center gap-3">
              <span className="font-mono-label text-[11px] font-semibold uppercase tracking-[0.2em]" style={{ color: "var(--primary)" }}>
                01
              </span>
              <h3 className="text-xl sm:text-2xl font-bold tracking-tight" style={{ color: "var(--foreground)" }}>
                AI Projects
              </h3>
            </div>
            <span
              className="font-mono-label text-[11px] uppercase tracking-[0.14em] px-3 py-1 rounded-full"
              style={{
                background: "rgba(124,108,244,0.12)",
                color: "var(--primary)",
                border: "1px solid rgba(124,108,244,0.28)",
              }}
            >
              Primary Focus · Agents & RAG
            </span>
          </div>

          <div className="flex flex-col gap-12 sm:gap-20">
            {featuredAI.map((p, i) => (
              <EditorialRow key={p.title} p={p} i={i} emphasis />
            ))}
          </div>
        </div>

        {/* Full-Stack Projects */}
        <div>
          <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
            <div className="flex items-center gap-3">
              <span className="font-mono-label text-[11px] font-semibold uppercase tracking-[0.2em]" style={{ color: "var(--foreground-muted)" }}>
                02
              </span>
              <h3 className="text-xl sm:text-2xl font-bold tracking-tight" style={{ color: "var(--foreground)" }}>
                Full-Stack Projects
              </h3>
            </div>
            <span
              className="font-mono-label text-[11px] uppercase tracking-[0.14em] px-3 py-1 rounded-full"
              style={{
                background: "rgba(255,255,255,0.035)",
                color: "var(--foreground-muted)",
                border: "1px solid rgba(255,255,255,0.08)",
              }}
            >
              Web Engineering Foundation
            </span>
          </div>

          <div className="flex flex-col gap-12 sm:gap-20">
            {featuredFullStack.map((p, i) => (
              <EditorialRow key={p.title} p={p} i={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}