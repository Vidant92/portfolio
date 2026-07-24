import { profile, milestones } from "../../data/profile.js";
import { RevealOnScroll, Stagger, staggerItem } from "../shared/RevealOnScroll.jsx";
import { Counter } from "../shared/Counter.jsx";
import { ImageOrPlaceholder } from "../shared/Placeholder.jsx";
import { motion } from "framer-motion";
import { GraduationCap, Trophy } from "lucide-react";

export function About() {
  return (
    <section id="about" className="shell section-pad bg-paper">
      <RevealOnScroll>
        <span className="log-label">Entry 02 — About</span>
        <h2 className="heading-display mt-4 text-4xl sm:text-5xl lg:text-6xl leading-tight">
          The person <span className="font-display italic font-light text-accent">behind</span> the log
        </h2>
      </RevealOnScroll>

      <div className="mt-16 grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
        <RevealOnScroll direction="right">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-xs p-3 border border-line rounded-[32px] bg-paper-raised shadow-sm">
            <ImageOrPlaceholder
              src="/images/profile.jpg"
              alt="Vidant Bhardwaj"
              kind="portrait"
              note="Portrait · 1200×1500 recommended"
              className="h-full w-full rounded-[24px] object-cover border border-line/60"
            />
          </div>
        </RevealOnScroll>

        <div>
          <RevealOnScroll delay={0.1}>
            <p className="font-display text-2xl italic font-light text-ink leading-relaxed sm:text-3xl">
              &ldquo;{profile.aboutQuote}&rdquo;
            </p>
          </RevealOnScroll>

          <RevealOnScroll delay={0.15} className="mt-6 space-y-5">
            {profile.about.map((para, i) => (
              <p key={i} className="text-pretty text-sm sm:text-base leading-relaxed text-ink-muted">
                {para}
              </p>
            ))}
          </RevealOnScroll>

          <RevealOnScroll delay={0.2} className="mt-8">
            <span className="chip bg-accent-soft border-accent/15 text-accent font-medium">Currently learning: {profile.currentlyLearning}</span>
          </RevealOnScroll>

          <Stagger className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {profile.highlights.map((item) => (
              <motion.div
                key={item.label}
                variants={staggerItem}
                className="card p-5 border border-line/70 hover:border-accent/20 transition-all duration-300"
              >
                <p className="font-display text-3xl font-light text-accent sm:text-4xl">
                  <Counter value={item.value} />
                </p>
                <p className="mt-2 text-xs font-semibold text-ink leading-tight">{item.label}</p>
                <p className="mt-1 font-mono text-[9px] uppercase tracking-wider text-ink-muted/80">{item.caption}</p>
              </motion.div>
            ))}
          </Stagger>
        </div>
      </div>

      {/* Milestones — achievements & education, folded into the About narrative */}
      <div className="mt-24 grid gap-16 md:grid-cols-2">
        <RevealOnScroll>
          <h3 className="flex items-center gap-2 font-display text-xl font-medium text-ink">
            <Trophy className="h-4.5 w-4.5 text-accent" />
            Milestones
          </h3>
          <div className="mt-8 space-y-8 border-l border-line/60 pl-6 relative">
            {milestones.achievements.map((item) => (
              <div key={item.title} className="relative group">
                {/* Bullet node on the left timeline */}
                <span className="absolute -left-[30px] top-1.5 h-1.5 w-1.5 rounded-full bg-line group-hover:bg-accent transition-colors duration-300" />
                <div className="flex items-baseline justify-between gap-3">
                  <p className="text-sm font-semibold text-ink transition-colors duration-300 group-hover:text-accent">{item.title}</p>
                  <span className="shrink-0 font-mono text-[9px] text-ink-muted bg-paper px-2 py-0.5 border border-line/60 rounded-full">
                    {item.date}
                  </span>
                </div>
                <p className="mt-1 font-mono text-[10px] text-ink-muted">{item.org}</p>
              </div>
            ))}
          </div>
        </RevealOnScroll>

        <RevealOnScroll delay={0.1}>
          <h3 className="flex items-center gap-2 font-display text-xl font-medium text-ink">
            <GraduationCap className="h-4.5 w-4.5 text-accent" />
            Education
          </h3>
          <div className="mt-8 space-y-8 border-l border-line/60 pl-6 relative">
            {milestones.education.map((item) => (
              <div key={item.institution + item.degree} className="relative group">
                <span className="absolute -left-[30px] top-1.5 h-1.5 w-1.5 rounded-full bg-line group-hover:bg-accent transition-colors duration-300" />
                <div className="flex items-baseline justify-between gap-3">
                  <p className="text-sm font-semibold text-ink transition-colors duration-300 group-hover:text-accent">{item.institution}</p>
                  <span className="shrink-0 font-mono text-[9px] text-ink-muted bg-paper px-2 py-0.5 border border-line/60 rounded-full">
                    {item.duration}
                  </span>
                </div>
                <p className="mt-1.5 text-xs text-ink-muted">
                  {item.degree}
                </p>
                <p className="mt-0.5 font-mono text-[10px] text-ink-muted/80">{item.grade}</p>
              </div>
            ))}
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
