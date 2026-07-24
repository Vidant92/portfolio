import { motion } from "framer-motion";
import { skillCategories } from "../../data/skills.js";
import { RevealOnScroll } from "../shared/RevealOnScroll.jsx";

export function Skills() {
  return (
    <section id="skills" className="shell section-pad bg-paper">
      <RevealOnScroll>
        <span className="log-label">Entry 04 — Skills</span>
        <h2 className="heading-display mt-4 text-4xl sm:text-5xl lg:text-6xl leading-tight">
          The <span className="font-display italic font-light text-accent">toolkit</span>
        </h2>
      </RevealOnScroll>

      <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {skillCategories.map((cat, i) => (
          <motion.div
            key={cat.category}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
            className="card card-hover p-8 border border-line bg-paper-raised"
          >
            <p className="font-mono text-[9px] uppercase tracking-widest text-accent font-semibold">{cat.framing}</p>
            <h3 className="mt-2 font-display text-xl font-medium tracking-tight text-ink">{cat.category}</h3>
            <div className="mt-6 flex flex-wrap gap-2">
              {cat.skills.map((skill) => (
                <span key={skill} className="rounded-md border border-line/60 bg-paper/30 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-ink-muted transition-colors hover:border-accent/30 hover:text-accent">
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
