"use client";

import { motion } from "framer-motion";
import { Check, Sparkles } from "lucide-react";

interface PricingPlan {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  cta: string;
  highlighted: boolean;
}

const plans: PricingPlan[] = [
  {
    name: "Basic",
    price: "$0",
    period: "/mo",
    description: "Perfect for getting started with motion design.",
    features: [
      "5 exports per month",
      "Watermark on exports",
      "Basic templates",
      "Community support",
    ],
    cta: "Get Started",
    highlighted: false,
  },
  {
    name: "Pro",
    price: "$12",
    period: "/mo",
    description: "For creators who need more power and flexibility.",
    features: [
      "Unlimited exports",
      "No watermark",
      "All templates",
      "Priority support",
      "Custom animations",
    ],
    cta: "Try for Free",
    highlighted: true,
  },
  {
    name: "Ultimate",
    price: "$29",
    period: "/mo",
    description: "For teams and professionals with advanced needs.",
    features: [
      "Everything in Pro",
      "Team collaboration",
      "Custom branding",
      "API access",
      "Dedicated account manager",
    ],
    cta: "Contact Sales",
    highlighted: false,
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

export default function PricingSection() {
  return (
    <section id="pricing" className="relative py-24 lg:py-32 overflow-hidden">
      {/* Decorative background glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full bg-blue-600/[0.07] blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6">
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="mb-16 text-center"
        >
          <h2 className="section-heading">
            Simple, Transparent{" "}
            <span className="text-gradient">Pricing</span>
          </h2>
          <p className="section-subheading">
            Start for free, upgrade when you&apos;re ready. No hidden fees.
          </p>
        </motion.div>

        {/* Pricing cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid items-center gap-8 lg:grid-cols-3"
        >
          {plans.map((plan) => (
            <motion.div
              key={plan.name}
              variants={cardVariants}
              whileHover={{ y: -8, transition: { duration: 0.25, ease: "easeOut" } }}
              className={`relative flex w-full max-w-md mx-auto lg:max-w-none flex-col rounded-2xl border p-8 transition-shadow duration-300 ${
                plan.highlighted
                  ? "border-blue-500/50 bg-gradient-to-b from-blue-600/10 via-violet-600/5 to-transparent ring-1 ring-blue-500/20 shadow-2xl shadow-blue-600/10 lg:scale-105 lg:p-10"
                  : "border-white/10 bg-white/[0.02] hover:border-white/20 hover:shadow-lg hover:shadow-white/[0.03]"
              }`}
            >
              {/* Recommended badge for Pro */}
              {plan.highlighted && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-blue-600 to-violet-500 px-4 py-1 text-xs font-semibold text-white shadow-lg shadow-blue-600/30">
                    <Sparkles className="h-3 w-3" />
                    Recommended
                  </span>
                </div>
              )}

              {/* Plan name + description */}
              <div className="mb-6">
                <h3 className={`text-lg font-semibold ${plan.highlighted ? "text-white" : "text-gray-200"}`}>
                  {plan.name}
                </h3>
                <p className="mt-1 text-sm text-gray-400">{plan.description}</p>
              </div>

              {/* Price */}
              <div className="mb-6 flex items-baseline gap-1">
                <span className={`text-5xl font-bold tracking-tight ${plan.highlighted ? "text-gradient" : ""}`}>
                  {plan.price}
                </span>
                <span className="text-gray-400">{plan.period}</span>
              </div>

              {/* Divider */}
              <div className={`mb-6 h-px ${plan.highlighted ? "bg-gradient-to-r from-transparent via-blue-500/30 to-transparent" : "bg-white/10"}`} />

              {/* Features list */}
              <ul className="mb-8 flex-1 space-y-3.5">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-sm">
                    <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                      plan.highlighted
                        ? "bg-blue-500/20 text-blue-400"
                        : "bg-white/[0.06] text-gray-400"
                    }`}>
                      <Check className="h-3 w-3" />
                    </span>
                    <span className="text-gray-300">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA button */}
              <a
                href="#"
                className={`inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition-all duration-200 ${
                  plan.highlighted
                    ? "bg-gradient-to-r from-blue-600 to-violet-500 text-white shadow-lg shadow-blue-600/25 hover:shadow-blue-600/40 hover:scale-105 active:scale-[0.97]"
                    : "border border-white/10 text-gray-300 hover:border-white/25 hover:text-white hover:scale-105 active:scale-[0.97]"
                }`}
              >
                {plan.cta}
              </a>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
