"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface Asset {
  label: string;
  category: string;
  emoji: string;
  borderActive: string;
  borderMuted: string;
  gradient: string;
  glow: string;
}

const assets: Asset[] = [
  {
    label: "Logo Reveal",
    category: "Intros",
    emoji: "🎬",
    borderActive: "border-purple-500/60",
    borderMuted: "border-purple-500/20",
    gradient: "from-purple-600/25 via-purple-900/10 to-transparent",
    glow: "shadow-purple-500/20",
  },
  {
    label: "Best Skillset",
    category: "Finance",
    emoji: "💰",
    borderActive: "border-fuchsia-500/60",
    borderMuted: "border-fuchsia-500/20",
    gradient: "from-fuchsia-600/25 via-fuchsia-900/10 to-transparent",
    glow: "shadow-fuchsia-500/20",
  },
  {
    label: "Timer Display",
    category: "Reviews",
    emoji: "⭐",
    borderActive: "border-yellow-500/60",
    borderMuted: "border-yellow-500/20",
    gradient: "from-yellow-600/25 via-yellow-900/10 to-transparent",
    glow: "shadow-yellow-500/20",
  },
  {
    label: "Hide & Seek",
    category: "Challenges",
    emoji: "🎮",
    borderActive: "border-emerald-500/60",
    borderMuted: "border-emerald-500/20",
    gradient: "from-emerald-600/25 via-emerald-900/10 to-transparent",
    glow: "shadow-emerald-500/20",
  },
  {
    label: "Slide Transition",
    category: "Transitions",
    emoji: "✨",
    borderActive: "border-cyan-500/60",
    borderMuted: "border-cyan-500/20",
    gradient: "from-cyan-600/25 via-cyan-900/10 to-transparent",
    glow: "shadow-cyan-500/20",
  },
  {
    label: "Wave Effect",
    category: "Effects",
    emoji: "🌊",
    borderActive: "border-blue-500/60",
    borderMuted: "border-blue-500/20",
    gradient: "from-blue-600/25 via-blue-900/10 to-transparent",
    glow: "shadow-blue-500/20",
  },
  {
    label: "Zoom Burst",
    category: "Action",
    emoji: "💥",
    borderActive: "border-orange-500/60",
    borderMuted: "border-orange-500/20",
    gradient: "from-orange-600/25 via-orange-900/10 to-transparent",
    glow: "shadow-orange-500/20",
  },
  {
    label: "Social Card",
    category: "Social",
    emoji: "📱",
    borderActive: "border-pink-500/60",
    borderMuted: "border-pink-500/20",
    gradient: "from-pink-600/25 via-pink-900/10 to-transparent",
    glow: "shadow-pink-500/20",
  },
];

const COUNT = assets.length;
const CARD_W = 340;
const GAP = 24;
const UNIT = CARD_W + GAP;

export default function AssetTicker() {
  const [isPaused, setIsPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = useState(0);
  const touchRef = useRef({ x: 0, t: 0 });
  const animationRef = useRef<number | null>(null);

  const tripled = useRef([...assets, ...assets, ...assets]).current;

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      setContainerWidth(entry.contentRect.width);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Smooth continuous animation
  useEffect(() => {
    if (isPaused) {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
        animationRef.current = null;
      }
      return;
    }

    const animate = () => {
      // Move 0.005 units per frame (adjust this for speed)
      setProgress((prev) => {
        const next = prev + 0.005;
        // Reset when we've moved one full cycle
        if (next >= COUNT) return next - COUNT;
        return next;
      });

      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isPaused]);

  const offset = containerWidth / 2 - CARD_W / 2 - (progress + COUNT) * UNIT;

  const prev = useCallback(() => {
    setProgress((p) => p - 1);
  }, []);

  const next = useCallback(() => {
    setProgress((p) => p + 1);
  }, []);

  const onTouchStart = (e: React.TouchEvent) => {
    touchRef.current = { x: e.touches[0].clientX, t: Date.now() };
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    const dx = e.changedTouches[0].clientX - touchRef.current.x;
    const dt = Date.now() - touchRef.current.t;
    const velocity = Math.abs(dx / dt);
    if (dx < -40 || (dx < 0 && velocity > 0.3)) next();
    else if (dx > 40 || (dx > 0 && velocity > 0.3)) prev();
  };

  return (
    <div className="w-full">
      {/* Section label */}
      <p className="mb-8 text-center text-sm tracking-widest text-gray-500 uppercase">
        350+ Custom Made Animations
      </p>

      {/* Carousel area */}
      <div className="relative">
        {/* Overflow track */}
        <div
          ref={containerRef}
          className="overflow-hidden py-6"
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Fade edges */}
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 sm:w-24 bg-gradient-to-r from-[#0a0a0f] to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 sm:w-24 bg-gradient-to-l from-[#0a0a0f] to-transparent" />

          {/* Sliding track */}
          <motion.div
            className="flex"
            style={{ gap: GAP, x: offset }}
          >
            {tripled.map((asset, index) => {
              const centerIndex = progress + COUNT;
              const distance = Math.abs(index - centerIndex);
              const isActive = distance < 0.5;

              return (
                <motion.button
                  key={`${asset.label}-${index}`}
                  onClick={() => {
                    setProgress(index - COUNT);
                  }}
                  animate={{
                    scale: isActive ? 1.06 : 0.88,
                    opacity: isActive ? 1 : 0.45,
                  }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                  className="flex-shrink-0 flex flex-col items-center gap-4 cursor-pointer outline-none focus-visible:outline-none"
                  style={{ width: CARD_W }}
                >
                  {/* Card */}
                  <div
                    className={`relative w-full aspect-[16/11] rounded-2xl border-2 overflow-hidden bg-[#111118] transition-colors duration-300 ${
                      isActive
                        ? `${asset.borderActive} shadow-xl ${asset.glow}`
                        : asset.borderMuted
                    }`}
                  >
                    {/* Gradient background */}
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${asset.gradient}`}
                    />

                    {/* Subtle grid dots */}
                    <div
                      className="absolute inset-0 opacity-[0.04]"
                      style={{
                        backgroundImage:
                          "radial-gradient(circle, white 1px, transparent 1px)",
                        backgroundSize: "20px 20px",
                      }}
                    />

                    {/* Preview content */}
                    <div className="relative z-10 flex h-full flex-col items-center justify-center gap-3 p-5">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 backdrop-blur-sm">
                        <svg
                          className="h-5 w-5 text-white/80"
                          fill="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </div>
                      <span className="text-base font-semibold text-white/80 whitespace-nowrap">
                        {asset.label}
                      </span>
                    </div>
                  </div>

                  {/* Category label */}
                  <span className="flex items-center gap-1.5 text-sm font-medium text-white/60">
                    <span>{asset.emoji}</span>
                    {asset.category}
                  </span>
                </motion.button>
              );
            })}
          </motion.div>
        </div>

        {/* Navigation arrows — always enabled for infinite carousel */}
        <button
          onClick={prev}
          aria-label="Previous animation"
          className="absolute left-2 sm:left-4 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/10 bg-[#0a0a0f]/80 backdrop-blur-sm text-gray-400 transition-all hover:border-white/20 hover:text-white active:scale-95"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          onClick={next}
          aria-label="Next animation"
          className="absolute right-2 sm:right-4 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/10 bg-[#0a0a0f]/80 backdrop-blur-sm text-gray-400 transition-all hover:border-white/20 hover:text-white active:scale-95"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      {/* View all link */}
      <div className="mt-8 text-center">
        <a
          href="#animations"
          className="inline-flex items-center gap-1.5 rounded-full border border-white/10 px-5 py-2.5 text-sm font-medium text-gray-400 transition-colors hover:border-white/25 hover:text-white"
        >
          View All Animations
          <span aria-hidden="true">&rarr;</span>
        </a>
      </div>
    </div>
  );
}
