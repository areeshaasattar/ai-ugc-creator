"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";
import { cn } from "@/lib/cn";
import { EASE_LUX } from "@/lib/motion";
import { useLockBodyScroll } from "@/lib/useLockBodyScroll";

export type ModalVideo = {
  src: string;
  poster?: string;
  title: string;
  category?: string;
  aspect?: "portrait" | "landscape";
};

type VideoModalProps = {
  open: boolean;
  onClose: () => void;
  video: ModalVideo | null;
};

const FOCUSABLE =
  'a[href], button:not([disabled]), video[controls], input, select, textarea, [tabindex]:not([tabindex="-1"])';

/**
 * Accessible, portal-rendered video lightbox.
 * Handles Escape, backdrop click, focus trap, focus restore and scroll lock.
 */
export function VideoModal({ open, onClose, video }: VideoModalProps) {
  const reduceMotion = useReducedMotion() ?? false;
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Keep the last video around so the exit animation can play after `open` flips.
  const lastVideoRef = useRef<ModalVideo | null>(null);
  if (video) lastVideoRef.current = video;
  const shown = video ?? lastVideoRef.current;

  // Track if video is playing
  const [isPlaying, setIsPlaying] = useState(false);

  useLockBodyScroll(open);

  // Handle video play/pause events
  useEffect(() => {
    const videoElement = videoRef.current;
    if (!videoElement) return;

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);
    const handleEnded = () => setIsPlaying(false);

    videoElement.addEventListener("play", handlePlay);
    videoElement.addEventListener("pause", handlePause);
    videoElement.addEventListener("ended", handleEnded);

    return () => {
      videoElement.removeEventListener("play", handlePlay);
      videoElement.removeEventListener("pause", handlePause);
      videoElement.removeEventListener("ended", handleEnded);
    };
  }, [open, shown]);

  const handleKeyDown = useCallback(
    (event: KeyboardEvent) => {
      if (!open) return;

      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== "Tab") return;
      const dialog = dialogRef.current;
      if (!dialog) return;

      const focusable = Array.from(dialog.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
        (el) => el.offsetParent !== null,
      );
      if (focusable.length === 0) {
        event.preventDefault();
        dialog.focus();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;

      if (event.shiftKey && (active === first || active === dialog)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    },
    [open, onClose],
  );

  useEffect(() => {
    if (!open) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    document.addEventListener("keydown", handleKeyDown);
    const focusTimer = window.setTimeout(() => closeButtonRef.current?.focus(), 80);

    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener("keydown", handleKeyDown);
      previouslyFocused?.focus?.({ preventScroll: true });
    };
  }, [open, handleKeyDown]);

  if (typeof document === "undefined") return null;

  const isPortrait = shown?.aspect !== "landscape";

  return createPortal(
    <AnimatePresence>
      {open && shown ? (
        <motion.div
          key="video-modal"
          className="fixed inset-0 z-[110] flex items-center justify-center p-4 sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.3 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="video-modal-title"
        >
          <motion.div
            aria-hidden="true"
            className="absolute inset-0 bg-black/85 backdrop-blur-md"
            onClick={onClose}
            initial={{ opacity: 1 }}
            animate={{ 
              opacity: isPlaying ? 0 : 1,
              pointerEvents: isPlaying ? 'none' : 'auto'
            }}
            transition={{ duration: 0.3 }}
            style={{ pointerEvents: isPlaying ? 'none' : 'auto' }}
          />

          <motion.div
            ref={dialogRef}
            tabIndex={-1}
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 10 }}
            transition={{ duration: reduceMotion ? 0.2 : 0.45, ease: EASE_LUX }}
            className={cn(
              "relative z-10 flex max-h-[94svh] flex-col outline-none",
              isPortrait ? "w-[min(92vw,400px,37svh)]" : "w-full max-w-[min(92vw,900px)]",
            )}
          >
            <motion.div 
              className="mb-4 flex items-start justify-between gap-4"
              initial={{ opacity: 1 }}
              animate={{ opacity: isPlaying ? 0 : 1 }}
              transition={{ duration: 0.3 }}
            >
              <div className="min-w-0">
                {shown.category ? (
                  <p className="text-[10.5px] font-semibold uppercase tracking-[0.28em] text-gold-light">
                    {shown.category}
                  </p>
                ) : null}
                <h3
                  id="video-modal-title"
                  className="mt-1.5 font-serif text-xl leading-tight text-cream sm:text-2xl"
                >
                  {shown.title}
                </h3>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close video"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold/40 bg-ink/60 text-cream backdrop-blur-md transition-[background-color,color,border-color,transform] duration-500 ease-lux hover:scale-105 hover:border-gold-light hover:bg-gold hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-light focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
              >
                <X aria-hidden="true" className="h-5 w-5" />
              </button>
            </motion.div>

            <div
              className={cn(
                "relative overflow-hidden rounded-[1.6rem] border border-line bg-black shadow-[0_50px_120px_-30px_rgba(0,0,0,0.95),0_0_80px_-30px_rgba(201,164,119,0.4)] sm:rounded-[1.9rem]",
                isPortrait ? "aspect-[9/16] max-h-[76svh] w-full" : "aspect-video w-full",
              )}
            >
              <video
                ref={videoRef}
                key={shown.src}
                src={shown.src}
                poster={shown.poster}
                controls
                autoPlay
                playsInline
                preload="metadata"
                className="h-full w-full bg-black object-contain"
              >
                Your browser does not support embedded video playback.
              </video>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>,
    document.body,
  );
}
