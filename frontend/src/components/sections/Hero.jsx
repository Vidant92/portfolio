import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, Download } from "lucide-react";
import { profile, socials } from "../../data/profile.js";
import { MagneticButton } from "../shared/MagneticButton.jsx";

export function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-24 bg-paper"
    >
      {/* Structural grid lines */}
      <div className="absolute inset-x-0 top-[80px] h-[1px] bg-line/50" />
      <div className="absolute left-[20%] top-0 bottom-0 w-[1px] bg-line/30 hidden lg:block" />
      <div className="absolute left-[80%] top-0 bottom-0 w-[1px] bg-line/30 hidden lg:block" />

      <div className="dot-field absolute inset-0 opacity-30 [mask-image:radial-gradient(ellipse_65%_55%_at_50%_20%,#000_20%,transparent_80%)]" />

      <div className="shell relative py-12 w-full">
        <div className="grid gap-12 lg:grid-cols-[1fr_250px] lg:items-end">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="log-label"
            >
              Entry 01 — Introduction
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="mt-6 flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-ink-muted bg-accent-soft border border-accent/15 px-3 py-1.5 rounded-full w-fit"
            >
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-success" />
              </span>
              {profile.status}
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="font-body font-extrabold text-ink mt-8 text-[12vw] sm:text-[80px] lg:text-[105px] leading-[0.9] tracking-tighter"
            >
              Vidant
              <br />
              <span className="font-display italic font-light text-accent">Bhardwaj</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.32 }}
              className="mt-8 max-w-xl text-pretty text-sm leading-relaxed text-ink-muted sm:text-base"
            >
              {profile.heroIntro}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.42 }}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <MagneticButton>
                <a href="#projects" className="btn-primary">
                  View My Work
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </MagneticButton>
              <MagneticButton>
                <a href="/resume.pdf" download className="btn-secondary">
                  <Download className="h-3.5 w-3.5" />
                  Download Résumé
                </a>
              </MagneticButton>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.55 }}
              className="mt-12 flex items-center gap-3"
            >
              {socials.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-line bg-paper-raised text-ink-muted transition-all duration-300 hover:-translate-y-0.5 hover:border-accent hover:text-accent shadow-sm"
                >
                  <social.icon className="h-3.5 w-3.5" />
                </a>
              ))}
            </motion.div>
          </div>

          <div className="lg:border-l lg:border-line/60 lg:pl-8">
            <LiveClock />
          </div>
        </div>
      </div>

      <motion.div
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 sm:flex"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-ink-muted/70">
          Scroll
        </span>
        <ArrowDown className="h-3 w-3 text-ink-muted/70" />
      </motion.div>
    </section>
  );
}

function LiveClock() {
  const [time, setTime] = useState("");

  useEffect(() => {
    function update() {
      const options = { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false };
      setTime(new Intl.DateTimeFormat("en-US", options).format(new Date()) + " IST");
    }
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.5 }}
      className="flex flex-col gap-6 border-t border-line/60 pt-8 font-mono text-[11px] text-ink-muted lg:border-t-0 lg:pt-0"
    >
      <div className="space-y-1">
        <span className="block text-[9px] uppercase tracking-wider text-ink-muted/50">Location</span>
        <span className="block font-medium text-ink">Ghaziabad, IN</span>
      </div>
      <div className="space-y-1">
        <span className="block text-[9px] uppercase tracking-wider text-ink-muted/50">Timezone</span>
        <span className="block font-medium text-ink">{time || "Loading..."}</span>
      </div>
      <div className="space-y-1">
        <span className="block text-[9px] uppercase tracking-wider text-ink-muted/50">Build Status</span>
        <span className="block font-medium text-success">Compiled Cleanly</span>
      </div>
    </motion.div>
  );
}
