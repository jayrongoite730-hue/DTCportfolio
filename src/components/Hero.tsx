"use client";

import { motion } from "framer-motion";
import { site } from "@/data/site";

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[92svh] items-center overflow-hidden pt-16"
    >
      {/* Ambient glow — lightweight CSS/SVG, no video weight in the critical path */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 grain-overlay"
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-[70vh] w-[70vh] -translate-x-1/2 -translate-y-1/2 rounded-full bg-wine blur-[120px]"
        initial={{ opacity: 0.5, scale: 0.9 }}
        animate={{ opacity: [0.5, 0.75, 0.5], scale: [0.9, 1, 0.9] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-canvas"
      />

      <div className="container-edit relative">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="label-eyebrow mb-6"
        >
          {site.hero.eyebrow}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-4xl text-balance font-sans text-[2.5rem] font-medium leading-[1.08] tracking-tight text-ink sm:text-6xl lg:text-7xl"
        >
          Pretty edits don&apos;t sell.{" "}
          <span className="font-display italic text-accent">
            Conversions do.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 max-w-xl text-balance text-lg text-muted sm:text-xl"
        >
          {site.hero.subhead}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <a
            href={site.hero.primaryCta.href}
            target="_blank"
            rel="noopener noreferrer"
            className="focus-ring group relative overflow-hidden rounded-full bg-accent-solid px-7 py-3.5 text-sm font-semibold text-ink transition-transform duration-300 ease-edit hover:-translate-y-0.5"
          >
            {site.hero.primaryCta.label}
          </a>
          <a
            href={site.hero.secondaryCta.href}
            className="focus-ring rounded-full border border-line-strong px-7 py-3.5 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
          >
            {site.hero.secondaryCta.label}
          </a>
        </motion.div>
      </div>
    </section>
  );
}
