"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { site } from "@/data/site";

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[92svh] items-center overflow-hidden pt-24 pb-16 sm:pt-28"
    >
      {/* Ambient glow — lightweight CSS/SVG, no video weight in the critical path */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 grain-overlay"
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute right-[8%] top-1/2 h-[60vh] w-[60vh] -translate-y-1/2 rounded-full bg-wine blur-[120px]"
        initial={{ opacity: 0.5, scale: 0.9 }}
        animate={{ opacity: [0.5, 0.75, 0.5], scale: [0.9, 1, 0.9] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-canvas"
      />

      <div className="container-edit relative grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
        <div>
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
            className="text-balance font-sans text-[2.25rem] font-medium leading-[1.1] tracking-tight text-ink sm:text-5xl lg:text-6xl"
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
              className="focus-ring group relative overflow-hidden rounded-full bg-accent-solid px-7 py-3.5 text-sm font-semibold text-on-accent transition-transform duration-300 ease-edit hover:-translate-y-0.5"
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

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-sm lg:max-w-none"
        >
          <div className="relative aspect-[3/4] overflow-hidden rounded-3xl border border-line-strong bg-surface shadow-2xl shadow-black/40">
            <Image
              src="/images/jay-headshot.jpg"
              alt={`${site.name}, video editor`}
              fill
              sizes="(max-width: 1024px) 80vw, 420px"
              className="object-cover"
              priority
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
