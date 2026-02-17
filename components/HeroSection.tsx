"use client";

import { motion } from "framer-motion";
import AssetTicker from "./AssetTicker";

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col justify-center pt-20 overflow-hidden"
    >
      {/* Background gradient accents */}
      <div className="pointer-events-none absolute -top-40 -left-40 h-[500px] w-[500px] rounded-full bg-blue-600/20 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-40 -right-40 h-[500px] w-[500px] rounded-full bg-violet-600/20 blur-[120px]" />

      {/* Hero text — centered */}
      <div className="relative z-10 mx-auto w-full max-w-4xl px-6 pt-12 pb-10 lg:pt-20 lg:pb-14">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="flex flex-col items-center gap-6 text-center"
        >
          {/* Social proof badge */}
          <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5">
            <div className="flex -space-x-1.5">
              {[
                "bg-blue-500",
                "bg-violet-500",
                "bg-pink-500",
                "bg-emerald-500",
              ].map((color, i) => (
                <div
                  key={i}
                  className={`h-5 w-5 rounded-full ${color} ring-2 ring-[#0a0a0f]`}
                />
              ))}
            </div>
            <p className="text-xs text-gray-400">
              Trusted by{" "}
              <span className="font-semibold text-white">10,000+</span> Users
            </p>
          </div>

          <h1 className="text-balance text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            Create{" "}
            <span className="bg-gradient-to-r from-blue-500 to-violet-500 bg-clip-text text-transparent">
              Motion Assets
            </span>{" "}
            in Seconds
          </h1>

          <p className="max-w-lg text-lg text-gray-400 sm:text-xl">
            Design, animate, and export stunning motion graphics — no
            experience needed.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <motion.a
              href="#pricing"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-blue-600 to-violet-500 px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition-shadow hover:shadow-blue-600/40"
            >
              Try for Free
            </motion.a>
            <a
              href="#animations"
              className="inline-flex items-center justify-center rounded-full border border-white/10 px-8 py-3.5 text-sm font-semibold text-gray-300 transition-colors hover:border-white/25 hover:text-white"
            >
              See Animations
            </a>
          </div>
        </motion.div>
      </div>

      {/* Asset carousel — full width */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.25, ease: "easeOut" }}
        className="relative z-10 w-full pb-12 lg:pb-20"
      >
        <AssetTicker />
      </motion.div>
    </section>
  );
}
