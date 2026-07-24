import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { codingProfiles } from "../../data/codingProfiles.js";
import { RevealOnScroll } from "../shared/RevealOnScroll.jsx";
import { StatImage } from "../shared/StatImage.jsx";

export function CodingProfiles() {
  return (
    <section id="coding-profiles" className="shell section-pad bg-paper">
      <RevealOnScroll>
        <span className="log-label">Entry 05 — Coding Profiles</span>
        <h2 className="heading-display mt-4 text-4xl sm:text-5xl lg:text-6xl leading-tight">
          Where the <span className="font-display italic font-light text-accent">contest history</span> lives
        </h2>
      </RevealOnScroll>

      <div className="mt-16 grid gap-6 lg:grid-cols-2">
        {codingProfiles.map((profileItem, i) => (
          <motion.a
            key={profileItem.name}
            href={profileItem.href}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="card card-hover group block p-6 sm:p-8 border border-line/85 bg-paper-raised shadow-sm"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3.5">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-soft border border-accent/10">
                  <profileItem.icon className="h-5 w-5 text-accent" />
                </span>
                <div>
                  <p className="font-display text-base font-semibold text-ink leading-none">{profileItem.name}</p>
                  <p className="font-mono text-[10px] text-ink-muted/80 mt-1.5">@{profileItem.handle}</p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-ink-muted transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
            </div>

            {profileItem.statCardSrc && (
              <div className="mt-6 p-1 border border-line/60 bg-paper/20 rounded-xl">
                <StatImage src={profileItem.statCardSrc} alt={`${profileItem.name} stats`} className="border border-line/40 rounded-lg" />
              </div>
            )}
            {profileItem.streakCardSrc && (
              <div className="mt-3.5 p-1 border border-line/60 bg-paper/20 rounded-xl">
                <StatImage src={profileItem.streakCardSrc} alt={`${profileItem.name} streak`} className="border border-line/40 rounded-lg" />
              </div>
            )}
          </motion.a>
        ))}
      </div>

      <RevealOnScroll delay={0.15} className="mt-8">
        <div className="card p-6 sm:p-8 border border-line/85 bg-paper-raised shadow-sm">
          <p className="font-mono text-[9px] uppercase tracking-widest text-accent font-semibold">GitHub contribution activity</p>
          <div className="mt-5 p-1.5 border border-line/60 bg-paper/20 rounded-xl">
            <StatImage
              src="https://ghchart.rshah.org/216e39/Vidant92"
              alt="Vidant Bhardwaj GitHub contribution graph"
              className="border border-line/45 rounded-lg bg-white/70 p-2"
            />
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
}
