"use client";

import { motion } from "framer-motion";

interface Feature {
  title: string;
  borderColor: string;
  gradient: string;
  glow: string;
}

const features: Feature[] = [
  {
    title: "Simplified & Fun Editing",
    borderColor: "border-purple-400/80 hover:border-purple-300",
    gradient: "from-purple-600/20 via-purple-900/10 to-transparent",
    glow: "hover:shadow-purple-400/25",
  },
  {
    title: "Efficient Drag & Drop Workflow",
    borderColor: "border-fuchsia-400/80 hover:border-fuchsia-300",
    gradient: "from-fuchsia-600/20 via-fuchsia-900/10 to-transparent",
    glow: "hover:shadow-fuchsia-400/25",
  },
  {
    title: "One Click Exports",
    borderColor: "border-yellow-400/80 hover:border-yellow-300",
    gradient: "from-yellow-600/20 via-yellow-900/10 to-transparent",
    glow: "hover:shadow-yellow-400/25",
  },
  {
    title: "Custom Easy To Use Presets",
    borderColor: "border-emerald-400/80 hover:border-emerald-300",
    gradient: "from-emerald-600/20 via-emerald-900/10 to-transparent",
    glow: "hover:shadow-emerald-400/25",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

function FeatureCard({
  feature,
  className,
}: {
  feature: Feature;
  className?: string;
}) {
  return (
    <motion.div
      variants={cardVariants}
      className={`group relative overflow-hidden rounded-xl border-2 ${feature.borderColor} bg-[#111118] transition-all duration-300 hover:shadow-xl ${feature.glow} ${className ?? ""}`}
    >
      {/* Gradient overlay on hover */}
      <div
        className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 transition-opacity duration-300 group-hover:opacity-100`}
      />

      {/* Dot pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "radial-gradient(circle, white 1px, transparent 1px)",
          backgroundSize: "20px 20px",
        }}
      />

      {/* Placeholder for video/GIF */}
      <div className="relative flex h-full w-full items-center justify-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-white/[0.04]">
          <svg
            className="h-5 w-5 text-white/25"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M8 5v14l11-7z" />
          </svg>
        </div>
      </div>
    </motion.div>
  );
}

export default function FeatureBlocks() {
  return (
    <section
      id="animations"
      className="relative py-16 lg:py-24 overflow-hidden"
    >
      {/* Subtle background accent */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 h-[500px] w-[800px] -translate-x-1/2 bg-gradient-to-b from-violet-500/[0.04] to-transparent blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-6xl px-6">
        {/* Heading row — left-aligned with CTA on the right */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mb-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between"
        >
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl">
            Meet Your All-In-One{" "}
            <span className="text-gradient">Web Editor</span>
          </h2>
          <a
            href="#pricing"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-gradient-to-r from-blue-600 to-violet-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition-all hover:scale-105 hover:shadow-blue-600/40"
          >
            Get Started
            <span aria-hidden="true">&rarr;</span>
          </a>
        </motion.div>

        {/* Asymmetric grid matching reference:
            Row 1: [Card1  1col] [Card2  1col] [Card3  1col row-span-2]
            Row 2: [Card4       2col          ] [Card3 continues       ] */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 gap-1.5 sm:grid-cols-2 md:grid-cols-3 md:grid-rows-[clamp(160px,18vw,240px)_clamp(160px,18vw,240px)]"
        >
          {/* Card 1 — top left */}
          <FeatureCard feature={features[0]} className="aspect-[4/3] md:aspect-auto" />

          {/* Card 2 — top center */}
          <FeatureCard feature={features[1]} className="aspect-[4/3] md:aspect-auto" />

          {/* Card 3 — right, spans both rows (tall) */}
          <FeatureCard
            feature={features[3]}
            className="aspect-[4/3] sm:aspect-[2/1] md:aspect-auto sm:col-span-2 md:col-span-1 md:row-span-2 md:row-start-1 md:col-start-3"
          />

          {/* Card 4 — bottom left, spans 2 columns (wide) */}
          <FeatureCard
            feature={features[2]}
            className="aspect-[4/3] sm:aspect-[2/1] md:aspect-auto sm:col-span-2"
          />
        </motion.div>
      </div>
    </section>
  );
}
