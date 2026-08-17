"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import type { VideoSample } from "@/data/videos";
import { useCanHover } from "@/lib/hooks";
import { youtubeThumb } from "@/lib/utils";
import { cn } from "@/lib/utils";

export function WorkCard({
  video,
  onOpen,
}: {
  video: VideoSample;
  onOpen: () => void;
}) {
  const canHover = useCanHover();
  const [previewing, setPreviewing] = useState(false);
  const hoverTimer = useRef<ReturnType<typeof setTimeout>>();

  const startPreview = () => {
    if (!canHover) return;
    hoverTimer.current = setTimeout(() => setPreviewing(true), 180);
  };
  const stopPreview = () => {
    clearTimeout(hoverTimer.current);
    setPreviewing(false);
  };

  return (
    <motion.button
      type="button"
      onClick={onOpen}
      onMouseEnter={startPreview}
      onMouseLeave={stopPreview}
      whileHover={{ scale: 1.015 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "focus-ring group relative block w-full overflow-hidden rounded-xl bg-surface text-left",
        video.orientation === "vertical" ? "aspect-[9/16]" : "aspect-video",
      )}
      aria-label={`Play ${video.client} — ${video.tag} video sample`}
    >
      {previewing ? (
        <iframe
          className="absolute inset-0 h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&mute=1&controls=0&loop=1&playlist=${video.youtubeId}&modestbranding=1&rel=0&playsinline=1`}
          title={`${video.client} preview`}
          allow="autoplay; encrypted-media"
          loading="lazy"
        />
      ) : (
        <Image
          src={youtubeThumb(video.youtubeId)}
          alt={`${video.client} — video sample thumbnail`}
          fill
          sizes="(max-width: 768px) 90vw, (max-width: 1200px) 45vw, 380px"
          className="object-cover transition-transform duration-500 ease-edit group-hover:scale-[1.03]"
        />
      )}

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

      {!previewing && (
        <span className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-ink/90 text-canvas shadow-lg backdrop-blur transition-transform duration-300 ease-edit group-hover:scale-110">
            <svg viewBox="0 0 24 24" className="ml-1 h-5 w-5" fill="currentColor">
              <path d="M8 5v14l11-7z" />
            </svg>
          </span>
        </span>
      )}

      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-4">
        <div>
          <p className="text-sm font-medium text-ink">{video.client}</p>
        </div>
        {video.tag !== "TBD" && (
          <span className="label-eyebrow rounded-full border border-line-strong bg-canvas/60 px-2.5 py-1 text-[10px] text-ink">
            {video.tag}
          </span>
        )}
      </div>
    </motion.button>
  );
}
