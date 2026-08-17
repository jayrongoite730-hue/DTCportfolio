"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { VideoSample } from "@/data/videos";

export function Lightbox({
  video,
  onClose,
  onPrev,
  onNext,
}: {
  video: VideoSample | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}) {
  useEffect(() => {
    if (!video) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [video, onClose, onPrev, onNext]);

  return (
    <AnimatePresence>
      {video && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${video.client} video`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-canvas/95 p-4 backdrop-blur-sm sm:p-8"
          onClick={onClose}
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="focus-ring absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-line-strong text-ink transition-colors hover:border-accent hover:text-accent sm:right-8 sm:top-8"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.5}>
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            </svg>
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onPrev();
            }}
            aria-label="Previous video"
            className="focus-ring absolute left-2 top-1/2 hidden -translate-y-1/2 rounded-full p-3 text-ink/70 transition-colors hover:text-accent sm:left-4 sm:block"
          >
            <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth={1.5}>
              <path d="M15 6l-6 6 6 6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onNext();
            }}
            aria-label="Next video"
            className="focus-ring absolute right-2 top-1/2 hidden -translate-y-1/2 rounded-full p-3 text-ink/70 transition-colors hover:text-accent sm:right-4 sm:block"
          >
            <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth={1.5}>
              <path d="M9 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className={`grid w-full max-w-5xl gap-6 ${
              video.orientation === "vertical"
                ? "grid-cols-1 sm:grid-cols-[minmax(0,340px)_1fr]"
                : "grid-cols-1"
            }`}
          >
            <div
              className={`relative overflow-hidden rounded-xl bg-surface ${
                video.orientation === "vertical" ? "aspect-[9/16]" : "aspect-video"
              }`}
            >
              <iframe
                key={video.id}
                className="absolute inset-0 h-full w-full"
                src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
                title={`${video.client} — full video`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>

            <div className="flex flex-col justify-center gap-4 text-ink">
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-lg font-medium">{video.client}</span>
                {video.tag !== "TBD" && (
                  <span className="label-eyebrow rounded-full border border-line-strong px-2.5 py-1 text-[10px]">
                    {video.tag}
                  </span>
                )}
              </div>
              <p className="max-w-md text-balance text-muted">{video.description}</p>
              {video.metric && (
                <p className="font-display text-xl italic text-accent">{video.metric}</p>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
