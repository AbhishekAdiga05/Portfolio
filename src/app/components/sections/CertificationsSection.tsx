import { motion } from "motion/react";
import { Trophy, Medal, Award, ExternalLink, Sparkles } from "lucide-react";
import { certifications, achievements } from "../../../data/portfolio-data";
import { SectionHeading } from "../ui/SectionHeading";

const listContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08 },
  },
};

const listItem = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

function AchievementCard({ item, index }: { item: (typeof achievements)[0]; index: number }) {
  const isFirstPlace = item.award.includes("1st");
  const isPlaceholder =
    !item.certificateUrl ||
    item.certificateUrl === "[Add Certificate Link Here]" ||
    item.certificateUrl === "#";

  return (
    <motion.div
      variants={listItem}
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 350, damping: 22 }}
      className="group relative rounded-2xl sm:rounded-3xl p-6 sm:p-7 flex flex-col justify-between border border-white/[0.08] bg-white/[0.025] hover:border-primary/40 hover:bg-white/[0.04] transition-colors duration-300 overflow-hidden"
      style={{
        boxShadow: "0 10px 30px -10px rgba(0,0,0,0.35)",
      }}
    >
      {/* Subtle radial ambient background glow */}
      <div
        className="pointer-events-none absolute -top-24 -right-24 w-56 h-56 rounded-full blur-3xl opacity-60 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background: isFirstPlace
            ? "radial-gradient(circle, rgba(245, 158, 11, 0.18), transparent 70%)"
            : "radial-gradient(circle, rgba(124, 108, 244, 0.2), transparent 70%)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10">
        {/* Header row: Award Badge & Event/Category */}
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div
            className={`font-mono-label text-[11px] font-semibold px-3 py-1 rounded-full flex items-center gap-1.5 ${
              isFirstPlace
                ? "border border-amber-500/30 bg-amber-500/10 text-amber-300"
                : "border border-violet-500/30 bg-violet-500/10 text-violet-300"
            }`}
          >
            {isFirstPlace ? <Trophy size={13} className="text-amber-400" /> : <Medal size={13} className="text-violet-400" />}
            <span>{item.award}</span>
          </div>

          <span
            className="font-mono-label text-[11px] px-2.5 py-1 rounded-full border border-white/[0.08] bg-white/[0.03]"
            style={{ color: "var(--foreground-secondary)" }}
          >
            {item.event}
          </span>
        </div>

        {/* Title */}
        <h3
          className="text-lg sm:text-xl font-bold mt-4 mb-2.5 leading-snug text-foreground group-hover:text-white transition-colors"
          style={{ fontFamily: "Archivo" }}
        >
          {item.title}
        </h3>

        {/* Description */}
        <p className="text-sm sm:text-[14.5px] leading-relaxed text-foreground-secondary mb-6">
          {item.description}
        </p>
      </div>

      {/* Footer row: Organization & Certificate Link */}
      <div className="relative z-10 pt-4 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 text-xs font-mono-label text-foreground-muted">
          <Sparkles size={13} style={{ color: "var(--primary)" }} />
          <span>{item.category}</span>
        </div>

        {isPlaceholder ? (
          <a
            href={item.certificateUrl}
            onClick={(e) => {
              // Graceful placeholder handling to prevent broken navigation
              e.preventDefault();
            }}
            title="Certificate link placeholder — update in src/data/portfolio-data.ts"
            className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-xl transition-all duration-200 bg-white/[0.03] border border-dashed border-white/[0.18] hover:border-primary/50 text-foreground-secondary hover:text-white group/btn"
          >
            <Award size={13} style={{ color: "var(--primary)" }} className="group-hover/btn:scale-110 transition-transform" />
            <span className="font-mono-label text-[11px]">
              Certificate: <code className="text-primary/90">[Add Certificate Link Here]</code>
            </span>
            <ExternalLink size={11} className="opacity-60" />
          </a>
        ) : (
          <a
            href={item.certificateUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs font-semibold px-3.5 py-1.5 rounded-xl transition-all duration-200 bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] hover:border-primary/40 text-foreground hover:text-white"
          >
            <Award size={13} style={{ color: "var(--primary)" }} />
            <span>View Certificate</span>
            <ExternalLink size={12} style={{ color: "var(--primary)" }} />
          </a>
        )}
      </div>
    </motion.div>
  );
}

function CertRow({ cert }: { cert: typeof certifications[0] }) {
  return (
    <motion.div
      variants={listItem}
      className="group"
      whileHover={{ y: -3 }}
      transition={{ type: "spring", stiffness: 400, damping: 20 }}
    >
      <motion.div
        className="flex items-center gap-4 p-4 rounded-2xl border border-white/[0.06] bg-white/[0.02] transition-colors duration-300 hover:border-primary/25 hover:bg-white/[0.04]"
        whileHover={{ boxShadow: "0 8px 20px rgba(0,0,0,0.25)" }}
      >
        <motion.div
          className="w-11 h-11 rounded-xl flex items-center justify-center bg-background border border-border flex-shrink-0"
          whileHover={{ scale: 1.1, rotate: 5 }}
          transition={{ type: "spring", stiffness: 400, damping: 15 }}
        >
          <span className="text-xl leading-none">
            {cert.logo ? (
              <img src={cert.logo} alt={cert.issuer} className="h-6 w-6 object-contain max-w-full" loading="lazy" />
            ) : (
              "🎓"
            )}
          </span>
        </motion.div>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold leading-snug truncate" style={{ color: "var(--foreground)", fontFamily: "Archivo" }}>
            {cert.name}
          </p>
          <p className="text-xs mt-0.5" style={{ color: "var(--foreground-muted)" }}>
            {cert.issuer}
          </p>
        </div>
        <span
          className="font-mono-label text-[11px] px-2.5 py-1 rounded-full border border-white/[0.08] bg-white/[0.03] whitespace-nowrap"
          style={{ color: "var(--foreground-secondary)" }}
        >
          {cert.date}
        </span>
      </motion.div>
    </motion.div>
  );
}

export function CertificationsSection() {
  return (
    <section id="certifications" className="py-24 sm:py-32 px-5 sm:px-6 relative">
      <div className="max-w-5xl mx-auto">
        <SectionHeading
          title="Certifications & Achievements"
          description="Competitive recognitions, technical paper presentation honors, and industry certifications earned along my journey."
        />

        {/* Featured Achievements */}
        <div className="mb-14">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-1.5 h-1.5 rounded-full" style={{ background: "var(--primary)" }} />
            <h4
              className="font-mono-label text-xs uppercase tracking-widest font-semibold"
              style={{ color: "var(--foreground-muted)" }}
            >
              Honors & Achievements
            </h4>
          </div>

          <motion.div
            variants={listContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15, margin: "-60px" }}
            className="grid grid-cols-1 md:grid-cols-2 gap-5"
          >
            {achievements.map((item, index) => (
              <AchievementCard key={item.id} item={item} index={index} />
            ))}
          </motion.div>
        </div>

        {/* Course Certifications */}
        <div>
          <div className="flex items-center gap-2 mb-6">
            <div className="w-1.5 h-1.5 rounded-full" style={{ background: "var(--primary)" }} />
            <h4
              className="font-mono-label text-xs uppercase tracking-widest font-semibold"
              style={{ color: "var(--foreground-muted)" }}
            >
              Course Certifications
            </h4>
          </div>

          <motion.div
            variants={listContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15, margin: "-60px" }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-3"
          >
            {certifications.map((cert) => (
              <CertRow key={`${cert.name}-${cert.issuer}`} cert={cert} />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
