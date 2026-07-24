import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, ExternalLink, Github, Users } from "lucide-react";
import { projects } from "../../data/projects.js";
import { RevealOnScroll } from "../shared/RevealOnScroll.jsx";
import { ImageOrPlaceholder } from "../shared/Placeholder.jsx";

export function Projects() {
  const allTags = useMemo(() => {
    const tags = new Set();
    projects.forEach((p) => p.stack.forEach((s) => tags.add(s)));
    return ["All", ...Array.from(tags)];
  }, []);

  const [filter, setFilter] = useState("All");
  const filtered = filter === "All" ? projects : projects.filter((p) => p.stack.includes(filter));

  return (
    <section id="projects" className="shell section-pad bg-paper">
      <RevealOnScroll>
        <span className="log-label">Entry 03 — Projects</span>
        <h2 className="heading-display mt-4 text-4xl sm:text-5xl lg:text-6xl leading-tight">
          Six builds, <span className="font-display italic font-light text-accent">logged</span>
        </h2>
        <p className="mt-4 max-w-xl text-sm sm:text-base text-ink-muted leading-relaxed">
          Each one taught me something specific — noted below rather than smoothed over.
        </p>
      </RevealOnScroll>

      <RevealOnScroll delay={0.1} className="mt-10 flex flex-wrap gap-2">
        {allTags.map((tag) => (
          <button
            key={tag}
            onClick={() => setFilter(tag)}
            className={`rounded-full px-4 py-1.5 font-mono text-[10px] uppercase tracking-wider transition-all duration-300 ${
              filter === tag
                ? "bg-accent text-white border border-accent shadow-sm"
                : "border border-line bg-paper-raised text-ink-muted hover:border-ink/20 hover:text-ink"
            }`}
          >
            {tag}
          </button>
        ))}
      </RevealOnScroll>

      <div className="mt-12 space-y-8">
        <AnimatePresence mode="popLayout">
          {filtered.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </AnimatePresence>
      </div>
    </section>
  );
}

function ProjectCard({ project }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="card card-hover overflow-hidden border border-line/80 bg-paper-raised"
    >
      <div className="grid gap-0 lg:grid-cols-[0.9fr_1.1fr]">
        {/* Left blueprint image frame */}
        <div className="p-4 sm:p-6 bg-paper/40 flex items-center justify-center border-b lg:border-b-0 lg:border-r border-line/60">
          <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden border border-line/65 bg-paper shadow-sm">
            <ImageOrPlaceholder
              src={project.imagePath}
              alt={`${project.name} screenshot`}
              kind="project"
              note={project.imageNote}
              className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
            />
          </div>
        </div>

        {/* Right content details */}
        <div className="p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-accent">{project.tag}</span>
              {project.team && (
                <span className="flex items-center gap-1 rounded-full border border-accent/15 bg-accent-soft/30 px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-wide text-accent">
                  <Users className="h-2.5 w-2.5" />
                  Team
                </span>
              )}
            </div>

            <h3 className="mt-3 font-display text-2xl font-medium tracking-tight text-ink sm:text-3xl">{project.name}</h3>
            <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-ink-muted/70">{project.tagline}</p>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-ink-muted">{project.overview}</p>

            <div className="mt-6 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span key={tech} className="chip">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-line/45 pt-6">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary !px-4 !py-2 text-[10px]"
              >
                <Github className="h-3 w-3" />
                Code
              </a>
            )}
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary !px-4 !py-2 text-[10px]"
              >
                <ExternalLink className="h-3 w-3" />
                Live Demo
              </a>
            )}
            <button
              onClick={() => setExpanded((v) => !v)}
              className="ml-auto flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-ink-muted transition-colors hover:text-accent"
            >
              {expanded ? "Less detail" : "More detail"}
              <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-300 ${expanded ? "rotate-180" : ""}`} />
            </button>
          </div>

          <AnimatePresence>
            {expanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="overflow-hidden"
              >
                <div className="mt-6 space-y-6 border-t border-line/60 pt-6">
                  {project.team && project.teamNote && (
                    <div className="rounded-xl border border-line bg-paper/50 px-4 py-3">
                      <p className="text-xs leading-relaxed text-ink-muted">{project.teamNote}</p>
                    </div>
                  )}
                  <div>
                    <p className="font-mono text-[9px] uppercase tracking-wider text-ink-muted/60">Key Features</p>
                    <ul className="mt-3 space-y-2">
                      {project.features.map((f) => (
                        <li key={f} className="flex gap-2.5 text-xs sm:text-sm text-ink-muted">
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="font-mono text-[9px] uppercase tracking-wider text-ink-muted/60">Challenges</p>
                    <p className="mt-2 text-xs sm:text-sm leading-relaxed text-ink-muted">{project.challenges}</p>
                  </div>
                  <div>
                    <p className="font-mono text-[9px] uppercase tracking-wider text-ink-muted/60">My Contribution</p>
                    <p className="mt-2 text-xs sm:text-sm leading-relaxed text-ink-muted">{project.contribution}</p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}
