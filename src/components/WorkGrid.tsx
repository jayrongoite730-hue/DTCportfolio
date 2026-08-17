"use client";

import { useMemo, useState } from "react";
import { adTags, videos, type AdTag } from "@/data/videos";
import { WorkCard } from "@/components/WorkCard";
import { Lightbox } from "@/components/Lightbox";
import { SectionReveal } from "@/components/SectionReveal";
import { cn } from "@/lib/utils";

type Filter = "All" | AdTag;

export function WorkGrid() {
  const [filter, setFilter] = useState<Filter>("All");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const filtered = useMemo(
    () => (filter === "All" ? videos : videos.filter((v) => v.tag === filter)),
    [filter],
  );

  const activeVideo = activeIndex !== null ? filtered[activeIndex] : null;

  return (
    <section id="work" className="container-edit py-24 sm:py-32">
      <SectionReveal>
        <p className="label-eyebrow">Selected work</p>
        <h2 className="mt-4 max-w-xl text-balance text-3xl font-medium tracking-tight text-ink sm:text-4xl">
          Ads built to be judged on performance.
        </h2>
      </SectionReveal>

      <SectionReveal delay={0.05} className="mt-8 flex flex-wrap gap-2">
        {(["All", ...adTags] as Filter[]).map((tag) => (
          <button
            key={tag}
            type="button"
            onClick={() => setFilter(tag)}
            className={cn(
              "focus-ring rounded-full border px-4 py-2 text-sm transition-colors",
              filter === tag
                ? "border-accent bg-accent/10 text-accent"
                : "border-line-strong text-muted hover:text-ink",
            )}
          >
            {tag}
          </button>
        ))}
      </SectionReveal>

      <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((video, i) => (
          <SectionReveal key={video.id} delay={Math.min(i, 4) * 0.04}>
            <WorkCard video={video} onOpen={() => setActiveIndex(i)} />
          </SectionReveal>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="mt-10 text-muted">No samples tagged &ldquo;{filter}&rdquo; yet.</p>
      )}

      <Lightbox
        video={activeVideo}
        onClose={() => setActiveIndex(null)}
        onPrev={() =>
          setActiveIndex((i) => (i === null ? null : (i - 1 + filtered.length) % filtered.length))
        }
        onNext={() =>
          setActiveIndex((i) => (i === null ? null : (i + 1) % filtered.length))
        }
      />
    </section>
  );
}
