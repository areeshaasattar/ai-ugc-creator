"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import {
  ChartColumn,
  Gem,
  Pause,
  Play,
  Volume2,
  VolumeX,
  Zap,
} from "lucide-react";
import { siteConfig, siteImages } from "@/config/site";
import type { AssetAvailability } from "@/lib/assets";
import { LuxLink } from "@/components/ui/LuxLink";
import { BrandMark } from "@/components/ui/BrandMark";
import { cn } from "@/lib/cn";
import {
  lineRevealVariants,
  revealVariants,
  staggerVariants,
} from "@/lib/motion";

const STAT_ICONS = {
  zap: Zap,
  chart: ChartColumn,
  gem: Gem,
} as const;

/** Cross-fade duration between the hero still and the inline video (ms). */
const VIDEO_FADE_MS = 700;

/**
 * Left-to-right feather for the desktop still so the copy sits on solid ink at rest.
 * The video itself plays unmasked, edge to edge, while the clip is playing.
 */
const DESKTOP_MASK = {
  maskImage: "linear-gradient(to right, transparent 24%, black 60%)",
  WebkitMaskImage: "linear-gradient(to right, transparent 24%, black 60%)",
} as const;

/** Glass treatment shared by the hero play, pause/resume and mute controls. */
const GLASS_CONTROL =
  "group flex items-center justify-center rounded-full border border-white/45 bg-black/25 text-white shadow-[0_16px_40px_-12px_rgba(0,0,0,0.65)] backdrop-blur-md transition-[transform,border-color,background-color,scale] duration-500 ease-lux hover:scale-105 hover:border-gold-light/80 hover:bg-black/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-light focus-visible:ring-offset-4 focus-visible:ring-offset-transparent";

/** Video layers cross-fade over the still and never take layout space. */
const VIDEO_LAYER =
  "pointer-events-none absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ease-lux motion-reduce:transition-none";

const DESKTOP_QUERY = "(min-width: 960px)";

type HeroProps = {
  images: AssetAvailability;
};

type Surface = "desktop" | "mobile";
type PlaybackStatus = "idle" | "starting" | "playing" | "paused";

export function Hero({ images }: HeroProps) {
  const section = siteConfig.hero;
  const reduceMotion = useReducedMotion() ?? false;
  const hasBackground = images.heroBackground;
  const videoUrl = section.videoUrl;
  const hasVideo = Boolean(videoUrl);

  const [status, setStatus] = useState<PlaybackStatus>("idle");
  const [revealed, setRevealed] = useState(false);
  const [muted, setMuted] = useState(true);
  const [videoFailed, setVideoFailed] = useState(false);

  const desktopVideoRef = useRef<HTMLVideoElement>(null);
  const mobileVideoRef = useRef<HTMLVideoElement>(null);
  const desktopPlayRef = useRef<HTMLButtonElement>(null);
  const mobilePlayRef = useRef<HTMLButtonElement>(null);
  const desktopPrimaryControlRef = useRef<HTMLButtonElement>(null);
  const mobilePrimaryControlRef = useRef<HTMLButtonElement>(null);

  /** The single video element that currently owns playback (or is about to). */
  const activeVideoRef = useRef<HTMLVideoElement | null>(null);
  const activeSurfaceRef = useRef<Surface | null>(null);
  const resetTimerRef = useRef<number | null>(null);
  const pendingFocusRef = useRef(false);
  const controlFocusedRef = useRef(false);

  const getVideo = (surface: Surface) =>
    surface === "desktop" ? desktopVideoRef.current : mobileVideoRef.current;

  /** Only seek once metadata exists; before that the start position is already 0. */
  const rewind = (video: HTMLVideoElement) => {
    if (video.readyState > 0) video.currentTime = 0;
  };

  const clearResetTimer = useCallback(() => {
    if (resetTimerRef.current !== null) {
      window.clearTimeout(resetTimerRef.current);
      resetTimerRef.current = null;
    }
  }, []);

  /** Graceful fallback: back to the still, and the play button scrolls to the portfolio. */
  const failPlayback = useCallback(() => {
    if (resetTimerRef.current !== null) {
      window.clearTimeout(resetTimerRef.current);
      resetTimerRef.current = null;
    }
    const active = activeVideoRef.current;
    activeVideoRef.current = null;
    pendingFocusRef.current = false;
    if (active) active.pause();
    setStatus("idle");
    setRevealed(false);
    setVideoFailed(true);
  }, []);

  /** Abort any in-flight playback and reset both surfaces (e.g. desktop <-> mobile). */
  const resetPlayback = useCallback(() => {
    if (resetTimerRef.current !== null) {
      window.clearTimeout(resetTimerRef.current);
      resetTimerRef.current = null;
    }
    activeVideoRef.current = null;
    activeSurfaceRef.current = null;
    pendingFocusRef.current = false;
    controlFocusedRef.current = false;
    [desktopVideoRef.current, mobileVideoRef.current].forEach((video) => {
      if (!video) return;
      video.pause();
      if (video.readyState > 0) video.currentTime = 0;
    });
    setStatus("idle");
    setRevealed(false);
    setMuted(true);
  }, []);

  const scrollToPortfolio = () => {
    document
      .getElementById("portfolio")
      ?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
  };

  const requestPlay = (video: HTMLVideoElement) => {
    try {
      const playPromise = video.play();
      if (playPromise) {
        playPromise.catch((error: DOMException) => {
          // AbortError only means pause() interrupted a pending play().
          if (error?.name === "AbortError") return;
          if (activeVideoRef.current === video) failPlayback();
        });
      }
    } catch {
      if (activeVideoRef.current === video) failPlayback();
    }
  };

  /** Play icon: start the inline video, or fall back to the portfolio. */
  const handlePlay = (surface: Surface) => {
    if (!hasVideo || videoFailed) {
      scrollToPortfolio();
      return;
    }
    const video = getVideo(surface);
    if (!video) {
      scrollToPortfolio();
      return;
    }

    clearResetTimer();
    activeVideoRef.current = video;
    activeSurfaceRef.current = surface;
    video.muted = muted;
    rewind(video);
    setStatus("starting");
    pendingFocusRef.current = true;
    requestPlay(video);
  };

  /** Pause / resume / cancel control shown in place of the play icon. */
  const handlePrimaryControl = (surface: Surface) => {
    const video = getVideo(surface);
    if (!video || video !== activeVideoRef.current) return;

    if (status === "starting") {
      // Playback was requested but has not started yet: go back to the still.
      clearResetTimer();
      activeVideoRef.current = null;
      activeSurfaceRef.current = null;
      pendingFocusRef.current = false;
      video.pause();
      rewind(video);
      setStatus("idle");
      setRevealed(false);
      return;
    }

    if (status === "paused") {
      requestPlay(video);
      return;
    }

    video.pause();
  };

  const handlePlaying = (surface: Surface) => {
    const video = getVideo(surface);
    if (!video || video !== activeVideoRef.current) return;
    setStatus("playing");
    setRevealed(true);
  };

  const handlePause = (surface: Surface) => {
    const video = getVideo(surface);
    if (!video || video !== activeVideoRef.current || video.ended) return;
    setStatus((previous) =>
      previous === "playing" || previous === "starting" ? "paused" : previous,
    );
  };

  const handleEnded = (surface: Surface) => {
    const video = getVideo(surface);
    if (!video || video !== activeVideoRef.current) return;

    activeVideoRef.current = null;
    setStatus("idle");
    setRevealed(false);
    clearResetTimer();
    // Let the clip fade back to the still before rewinding, so the last frame
    // does not jump to the opening frame mid-transition.
    resetTimerRef.current = window.setTimeout(
      () => {
        resetTimerRef.current = null;
        if (activeVideoRef.current !== video) rewind(video);
      },
      reduceMotion ? 0 : VIDEO_FADE_MS,
    );
  };

  const handleVideoError = () => {
    failPlayback();
  };

  // Sync the mute state (default muted so playback may start under autoplay policies).
  useEffect(() => {
    [desktopVideoRef.current, mobileVideoRef.current].forEach((video) => {
      if (video) video.muted = muted;
    });
  }, [muted]);

  // A media error can fire before hydration attaches onError; catch that case on mount.
  useEffect(() => {
    if (!hasVideo) return;
    const errored = [desktopVideoRef.current, mobileVideoRef.current].some(
      (video) => video?.error,
    );
    if (errored) failPlayback();
  }, [hasVideo, failPlayback]);

  // Crossing the desktop/mobile breakpoint swaps which surface is visible, so
  // stop and reset rather than leaving a hidden element playing.
  useEffect(() => {
    if (!hasVideo) return;
    const query = window.matchMedia(DESKTOP_QUERY);
    const onChange = () => resetPlayback();
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, [hasVideo, resetPlayback]);

  // Release the media resources when the hero really leaves the page. StrictMode
  // re-runs effects on the same nodes, so only clean up detached elements.
  useEffect(() => {
    if (!hasVideo) return;
    const videos = [desktopVideoRef.current, mobileVideoRef.current].filter(
      (video): video is HTMLVideoElement => video !== null,
    );
    return () => {
      videos.forEach((video) => {
        if (video.isConnected) return;
        video.pause();
        video.removeAttribute("src");
        video.load();
      });
    };
  }, [hasVideo]);

  const showControls = hasVideo && !videoFailed && status !== "idle";
  // Overlays are removed only while the clip is actually playing. Pausing, stopping
  // or finishing brings them back over the video frame (or the restored still).
  const isPlaying = status === "playing";

  // Move focus between the play icon and the playback controls as they swap.
  useEffect(() => {
    if (showControls) {
      if (!pendingFocusRef.current) return;
      pendingFocusRef.current = false;
      const surface = activeSurfaceRef.current;
      const target =
        surface === "desktop"
          ? desktopPrimaryControlRef.current
          : mobilePrimaryControlRef.current;
      target?.focus({ preventScroll: true });
      return;
    }
    if (!controlFocusedRef.current) return;
    controlFocusedRef.current = false;
    const surface =
      activeSurfaceRef.current ??
      (window.matchMedia(DESKTOP_QUERY).matches ? "desktop" : "mobile");
    activeSurfaceRef.current = null;
    const target =
      surface === "desktop" ? desktopPlayRef.current : mobilePlayRef.current;
    target?.focus({ preventScroll: true });
  }, [showControls]);

  const playLabel =
    hasVideo && !videoFailed
      ? `Play the ${siteConfig.brand.shortName} hero video`
      : "Explore the selected AI UGC ads";

  const renderPlayButton = (
    surface: Surface,
    positionClass: string,
    sizeClass: string,
  ) => (
    <button
      ref={surface === "desktop" ? desktopPlayRef : mobilePlayRef}
      type="button"
      onClick={() => handlePlay(surface)}
      aria-label={playLabel}
      className={cn(
        GLASS_CONTROL,
        "pointer-events-auto absolute z-20 -translate-x-1/2 -translate-y-1/2",
        sizeClass,
        positionClass,
      )}
    >
      <Play
        aria-hidden="true"
        className="ml-0.5 h-[18px] w-[18px] fill-current transition-transform duration-500 ease-lux group-hover:scale-110"
        strokeWidth={0}
      />
    </button>
  );

  const renderControls = (
    surface: Surface,
    positionClass: string,
    primarySizeClass: string,
    muteSizeClass: string,
  ) => (
    <div
      role="group"
      aria-label="Hero video controls"
      onFocus={() => {
        controlFocusedRef.current = true;
      }}
      onBlur={(event) => {
        const next = event.relatedTarget as Node | null;
        if (!next || !event.currentTarget.contains(next)) {
          controlFocusedRef.current = false;
        }
      }}
      className={cn("absolute z-20 -translate-x-1/2 -translate-y-1/2", positionClass)}
    >
      <button
        ref={surface === "desktop" ? desktopPrimaryControlRef : mobilePrimaryControlRef}
        type="button"
        onClick={() => handlePrimaryControl(surface)}
        aria-label={
          status === "paused"
            ? "Resume video"
            : status === "starting"
              ? "Cancel video"
              : "Pause video"
        }
        className={cn(GLASS_CONTROL, "relative", primarySizeClass)}
      >
        {status === "paused" ? (
          <Play
            aria-hidden="true"
            className="ml-0.5 h-[18px] w-[18px] fill-current transition-transform duration-500 ease-lux group-hover:scale-110"
            strokeWidth={0}
          />
        ) : (
          <Pause
            aria-hidden="true"
            className="h-[18px] w-[18px] fill-current transition-transform duration-500 ease-lux group-hover:scale-110"
            strokeWidth={0}
          />
        )}
      </button>
      <button
        type="button"
        onClick={() => setMuted((previous) => !previous)}
        aria-label={muted ? "Unmute video" : "Mute video"}
        className={cn(
          GLASS_CONTROL,
          "absolute bottom-0 left-full top-0 my-auto ml-2.5",
          muteSizeClass,
        )}
      >
        {muted ? (
          <VolumeX aria-hidden="true" className="h-4 w-4" strokeWidth={1.8} />
        ) : (
          <Volume2 aria-hidden="true" className="h-4 w-4" strokeWidth={1.8} />
        )}
      </button>
    </div>
  );

  const containerVariants: Variants = staggerVariants(reduceMotion ? 0 : 0.09, 0.08);
  const fadeUp: Variants = revealVariants(reduceMotion, 20, 0.8);
  const lineReveal: Variants = lineRevealVariants(reduceMotion);

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      data-hero-playing={isPlaying ? "true" : undefined}
      className="relative isolate overflow-hidden bg-ink"
    >
      {/* Desktop: full-bleed editorial backdrop, exactly like the reference. */}
      {hasBackground ? (
        <div aria-hidden="true" className="absolute inset-0 -z-10 hidden overflow-hidden lg:block">
          <Image
            src={siteImages.heroBackground.src}
            alt={siteImages.heroCreator.alt}
            fill
            priority
            sizes="100vw"
            quality={90}
            style={DESKTOP_MASK}
            className={cn(
              "pointer-events-none object-cover object-[58%_35%] transition-opacity duration-700 ease-lux motion-reduce:transition-none",
              revealed ? "opacity-0" : "opacity-100",
            )}
          />
          {hasVideo && !videoFailed ? (
            <video
              ref={desktopVideoRef}
              src={videoUrl}
              muted
              playsInline
              preload="metadata"
              disablePictureInPicture
              aria-hidden="true"
              onPlaying={() => handlePlaying("desktop")}
              onPause={() => handlePause("desktop")}
              onEnded={() => handleEnded("desktop")}
              onError={handleVideoError}
              className={cn(VIDEO_LAYER, "object-[58%_35%]", revealed ? "opacity-100" : "opacity-0")}
            />
          ) : null}
          {/* Left-to-right blend + top/bottom fades + grain: shown over the still and a
              paused frame, faded out completely while the clip is playing. */}
          <div
            className={cn(
              "pointer-events-none absolute inset-0 transition-opacity duration-700 ease-lux motion-reduce:transition-none",
              isPlaying ? "opacity-0" : "opacity-100",
            )}
          >
            {/* Left-to-right blend so the copy sits on solid ink while the creator stays clear. */}
            <div className="absolute inset-0 bg-[linear-gradient(90deg,#0c0b0a_0%,rgba(12,11,10,0.97)_17%,rgba(12,11,10,0.9)_33%,rgba(12,11,10,0.6)_49%,rgba(12,11,10,0.14)_67%,rgba(12,11,10,0)_82%)]" />
            <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/55 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-ink/85 to-transparent" />
            <div className="grain opacity-50" />
          </div>
        </div>
      ) : null}

      {hasBackground
        ? showControls
          ? renderControls(
              "desktop",
              "left-[67.5%] top-[57.5%] hidden lg:flex",
              "h-[58px] w-[58px] xl:h-[66px] xl:w-[66px]",
              "h-10 w-10 xl:h-11 xl:w-11",
            )
          : renderPlayButton(
              "desktop",
              "left-[67.5%] top-[57.5%] hidden lg:flex",
              "h-[58px] w-[58px] xl:h-[66px] xl:w-[66px]",
            )
        : null}

      <div className="shell relative">
        <motion.div
          variants={containerVariants}
          initial={reduceMotion ? false : "hidden"}
          animate="show"
          className={cn(
            "hero-copy relative z-10 flex flex-col justify-center pb-12 pt-28 sm:pb-14 lg:min-h-[clamp(660px,86svh,920px)] lg:py-24",
            isPlaying && "hero-copy-on-video",
          )}
        >
          <div className="w-full max-w-[610px]">
            {/* Creator badge */}
            <motion.div
              variants={fadeUp}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-3.5 py-1.5 backdrop-blur-md"
            >
              <BrandMark className="h-3 w-3 text-gold-light" />
              <span className="text-[10.5px] font-medium uppercase leading-none tracking-[0.13em] text-cream/90">
                {section.badge}
              </span>
            </motion.div>

            <h1
              id="hero-heading"
              className="mt-5 font-serif text-[length:clamp(2.35rem,11.2vw,3.5rem)] font-medium leading-[0.98] tracking-[-0.022em] text-cream sm:mt-6 sm:text-[length:clamp(3.2rem,5.2vw,4.65rem)]"
            >
              {section.titleLines.map((line) => (
                <span
                  key={line.text}
                  className="-mb-[0.1em] block overflow-hidden pb-[0.1em] pr-[0.06em]"
                >
                  <motion.span
                    variants={lineReveal}
                    className={cn(
                      "block whitespace-nowrap will-change-transform",
                      line.accent &&
                        "text-gold-gradient pr-[0.05em] font-normal italic",
                    )}
                  >
                    {line.text}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p
              variants={fadeUp}
              className="mt-5 max-w-[27rem] text-[15px] leading-[1.55] text-cream/85 sm:mt-6 sm:text-[16px] xl:text-[17px]"
            >
              {section.description}
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="mt-7 flex flex-wrap items-center gap-3 sm:mt-8 sm:gap-3.5"
            >
              <LuxLink
                href={section.primaryCta.href}
                size="lg"
                icon={<Play className="h-3 w-3 fill-current" strokeWidth={0} />}
              >
                {section.primaryCta.label}
              </LuxLink>
              <LuxLink href={section.secondaryCta.href} variant="outline" size="lg">
                {section.secondaryCta.label}
              </LuxLink>
            </motion.div>

            <motion.ul
              variants={fadeUp}
              aria-label="Creator highlights"
              className="mt-8 flex flex-wrap items-start gap-y-3 sm:mt-10"
            >
              {section.stats.map((stat, index) => {
                const Icon = STAT_ICONS[stat.icon];
                return (
                  <li
                    key={stat.label}
                    className={cn(
                      "flex items-center gap-2.5 pr-4 sm:pr-6",
                      index > 0 && "border-l border-white/15 pl-4 sm:pl-6 xl:pr-7",
                    )}
                  >
                    <Icon
                      aria-hidden="true"
                      className="h-[17px] w-[17px] shrink-0 text-gold-light sm:h-[18px] sm:w-[18px]"
                      strokeWidth={1.7}
                    />
                    <span className="flex flex-col">
                      <span className="text-[17px] font-semibold leading-none tracking-[-0.01em] text-cream sm:text-[19px] xl:text-[20px]">
                        {stat.value}
                      </span>
                      <span className="mt-[5px] text-[9.5px] font-medium leading-[1.2] tracking-[0.02em] text-cream/60 sm:text-[10.5px]">
                        {stat.label}
                      </span>
                    </span>
                  </li>
                );
              })}
            </motion.ul>
          </div>

          {/* Mobile / tablet hero visual — native 16:10 crop, no awkward tall cropping. */}
          {hasBackground ? (
            <motion.div
              variants={fadeUp}
              className="relative mt-9 w-full overflow-hidden rounded-[18px] border border-white/10 bg-card shadow-[0_28px_70px_-36px_rgba(0,0,0,0.95)] lg:hidden"
            >
              <div className="relative aspect-[16/10] w-full sm:aspect-[16/9]">
                <Image
                  src={siteImages.heroBackground.src}
                  alt={siteImages.heroCreator.alt}
                  fill
                  priority
                  sizes="100vw"
                  quality={90}
                  className={cn(
                    "object-cover object-[62%_35%] transition-opacity duration-700 ease-lux motion-reduce:transition-none",
                    revealed ? "opacity-0" : "opacity-100",
                  )}
                />
                {hasVideo && !videoFailed ? (
                  <video
                    ref={mobileVideoRef}
                    src={videoUrl}
                    muted
                    playsInline
                    preload="metadata"
                    disablePictureInPicture
                    aria-hidden="true"
                    onPlaying={() => handlePlaying("mobile")}
                    onPause={() => handlePause("mobile")}
                    onEnded={() => handleEnded("mobile")}
                    onError={handleVideoError}
                    className={cn(
                      VIDEO_LAYER,
                      "object-[62%_35%]",
                      revealed ? "opacity-100" : "opacity-0",
                    )}
                  />
                ) : null}
                <div
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/10 transition-opacity duration-700 ease-lux motion-reduce:transition-none",
                    isPlaying ? "opacity-0" : "opacity-100"
                  )}
                />
                {showControls
                  ? renderControls(
                      "mobile",
                      "left-[68%] top-[54%] flex",
                      "h-[52px] w-[52px]",
                      "h-9 w-9",
                    )
                  : renderPlayButton(
                      "mobile",
                      "left-[68%] top-[54%] flex",
                      "h-[52px] w-[52px]",
                    )}
              </div>
            </motion.div>
          ) : null}
        </motion.div>
      </div>

      {hasVideo && videoFailed ? (
        <p className="sr-only" role="status">
          The hero video could not be played. Use the play button to explore the selected AI UGC
          ads instead.
        </p>
      ) : null}
    </section>
  );
}
