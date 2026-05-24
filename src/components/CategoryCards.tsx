"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

const categories = [
  {
    id: "graduations",
    emoji: "🎓",
    title: "Graduations",
    subtitle: "Celebrate Achievement",
    description:
      "Mark the culmination of years of hard work with curated gifts that inspire the next chapter.",
    items: ["Personalized frames", "Leather journals", "Premium tech"],
    color: "from-amber-400/20 to-earth-200/10",
    border: "border-amber-300/50",
    accent: "#D97706",
    badge: "Bestseller",
    badgeColor: "bg-amber-100 text-amber-800",
    glow: "shadow-[0_0_40px_rgba(217,119,6,0.12)]",
  },
  {
    id: "weddings",
    emoji: "💍",
    title: "Weddings",
    subtitle: "Eternal Memories",
    description:
      "From engagement parties to the big day — give gifts that become cherished heirlooms.",
    items: ["Crystal keepsakes", "Custom portraits", "Luxury hampers"],
    color: "from-rose-200/20 to-cream-200/10",
    border: "border-rose-200/60",
    accent: "#BE123C",
    badge: "Most Popular",
    badgeColor: "bg-rose-50 text-rose-700",
    glow: "shadow-[0_0_40px_rgba(190,18,60,0.10)]",
  },
  {
    id: "corporate",
    emoji: "🏆",
    title: "Corporate Events",
    subtitle: "Inspire Excellence",
    description:
      "Elevate your brand with sophisticated corporate gifts that make lasting impressions.",
    items: ["Branded executive sets", "Gourmet collections", "Custom awards"],
    color: "from-earth-200/20 to-cream-300/10",
    border: "border-earth-200/60",
    accent: "#7C5210",
    badge: "New Arrivals",
    badgeColor: "bg-earth-100 text-earth-600",
    glow: "shadow-[0_0_40px_rgba(124,82,16,0.10)]",
  },
];

// ── Tilt Card ─────────────────────────────────────────────────────────────────
function CategoryCard({ cat, index }: { cat: typeof categories[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const xSpring = useSpring(x, { stiffness: 200, damping: 20 });
  const ySpring = useSpring(y, { stiffness: 200, damping: 20 });

  const rotateX = useTransform(ySpring, [-0.5, 0.5], [6, -6]);
  const rotateY = useTransform(xSpring, [-0.5, 0.5], [-6, 6]);

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    x.set(relX);
    y.set(relY);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: index * 0.15, ease: [0.25, 0.1, 0.25, 1] }}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d", perspective: 800 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative group cursor-pointer rounded-3xl p-8 border ${cat.border} bg-gradient-to-br ${cat.color} backdrop-blur-sm ${cat.glow} transition-all duration-300 hover:-translate-y-2 flex flex-col gap-6`}
    >
      {/* Badge */}
      <span className={`self-start text-xs font-semibold px-3 py-1.5 rounded-full ${cat.badgeColor}`}>
        {cat.badge}
      </span>

      {/* Icon */}
      <div className="text-6xl" style={{ transform: "translateZ(20px)" }}>
        {cat.emoji}
      </div>

      {/* Title block */}
      <div style={{ transform: "translateZ(10px)" }}>
        <p className="text-xs font-semibold uppercase tracking-widest text-earth-300 mb-1">
          {cat.subtitle}
        </p>
        <h3 className="font-serif text-3xl font-bold text-dark-900 group-hover:text-amber-700 transition-colors">
          {cat.title}
        </h3>
        <p className="text-earth-400 text-sm leading-relaxed mt-3">{cat.description}</p>
      </div>

      {/* Items list */}
      <ul className="space-y-2">
        {cat.items.map((item) => (
          <li key={item} className="flex items-center gap-2 text-earth-500 text-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 flex-shrink-0" />
            {item}
          </li>
        ))}
      </ul>

      {/* CTA */}
      <div className="mt-auto pt-4 flex items-center justify-between">
        <button
          className="text-sm font-semibold transition-all duration-200 flex items-center gap-1.5 group/btn"
          style={{ color: cat.accent }}
        >
          Explore Collection
          <svg
            className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </button>
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center opacity-10 group-hover:opacity-20 transition-opacity"
          style={{ backgroundColor: cat.accent }}
        />
      </div>

      {/* Hover shimmer overlay */}
      <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-white/0 via-white/5 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
    </motion.div>
  );
}

// ── Section ───────────────────────────────────────────────────────────────────
export default function CategoryCards() {
  return (
    <section id="categories" className="py-28 bg-earth-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 space-y-4"
        >
          <p className="section-subtitle">Shop By Event</p>
          <h2 className="section-title">
            Gifts for Every{" "}
            <span className="text-amber-600 italic">Celebration</span>
          </h2>
          <p className="text-earth-400 text-lg max-w-xl mx-auto mt-4">
            Whether you&apos;re celebrating a milestone or show appreciation, we
            have the perfect gift.
          </p>
        </motion.div>

        {/* Cards grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {categories.map((cat, i) => (
            <CategoryCard key={cat.id} cat={cat} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
