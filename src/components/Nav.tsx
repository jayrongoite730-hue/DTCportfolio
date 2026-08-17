"use client";

import { site } from "@/data/site";
import { ThemeToggle } from "@/components/ThemeToggle";

const links = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
];

export function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-line bg-canvas/70 backdrop-blur-md">
      <nav className="container-edit flex h-16 items-center justify-between">
        <a
          href="#top"
          className="focus-ring -my-2.5 inline-flex items-center rounded py-2.5 font-display text-xl italic tracking-tight text-ink"
        >
          {site.name}.
        </a>

        <div className="hidden items-center gap-6 sm:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="focus-ring -my-2.5 inline-flex items-center rounded px-1 py-2.5 text-sm text-muted transition-colors hover:text-ink"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <a
            href={site.hero.primaryCta.href}
            target="_blank"
            rel="noopener noreferrer"
            className="focus-ring rounded-full border border-line-strong px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent sm:px-5"
          >
            Book a call
          </a>
        </div>
      </nav>
    </header>
  );
}
