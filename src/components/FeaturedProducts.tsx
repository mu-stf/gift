"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

const products = [
  {
    id: 1,
    name: "Luxury Graduation Bundle",
    category: "Graduation",
    price: "$124.99",
    originalPrice: "$159.99",
    rating: 4.9,
    reviews: 214,
    emoji: "🎓",
    badge: "Bestseller",
    badgeColor: "bg-amber-100 text-amber-800",
    gradient: "from-amber-50 to-cream-200",
    accentColor: "#D97706",
  },
  {
    id: 2,
    name: "Bridal Rose Keepsake Set",
    category: "Wedding",
    price: "$189.99",
    originalPrice: "$229.99",
    rating: 5.0,
    reviews: 348,
    emoji: "💐",
    badge: "Top Rated",
    badgeColor: "bg-rose-50 text-rose-700",
    gradient: "from-rose-50 to-cream-100",
    accentColor: "#BE123C",
  },
  {
    id: 3,
    name: "Executive Corporate Kit",
    category: "Corporate",
    price: "$299.00",
    originalPrice: "$349.00",
    rating: 4.8,
    reviews: 127,
    emoji: "💼",
    badge: "Premium",
    badgeColor: "bg-earth-100 text-earth-600",
    gradient: "from-earth-100 to-cream-200",
    accentColor: "#7C5210",
  },
  {
    id: 4,
    name: "Crystal Memory Frame",
    category: "Wedding",
    price: "$74.99",
    originalPrice: null,
    rating: 4.7,
    reviews: 89,
    emoji: "💎",
    badge: "New",
    badgeColor: "bg-blue-50 text-blue-700",
    gradient: "from-cream-100 to-amber-50",
    accentColor: "#0369A1",
  },
  {
    id: 5,
    name: "Scholar Leather Journal",
    category: "Graduation",
    price: "$49.99",
    originalPrice: "$64.99",
    rating: 4.9,
    reviews: 502,
    emoji: "📖",
    badge: "Fan Fave",
    badgeColor: "bg-amber-100 text-amber-700",
    gradient: "from-amber-50 to-earth-100",
    accentColor: "#D97706",
  },
  {
    id: 6,
    name: "Champagne Toast Set",
    category: "Corporate",
    price: "$159.00",
    originalPrice: "$199.00",
    rating: 4.8,
    reviews: 163,
    emoji: "🥂",
    badge: "Limited",
    badgeColor: "bg-rose-50 text-rose-600",
    gradient: "from-cream-200 to-rose-blush",
    accentColor: "#BE123C",
  },
];

// ── Product Card with Parallax Tilt ────────────────────────────────────────────
function ProductCard({ product, index }: { product: typeof products[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness: 300, damping: 25 });
  const springY = useSpring(mouseY, { stiffness: 300, damping: 25 });

  // Parallax tilt: rotate on X and Y axes based on mouse position
  const rotateX = useTransform(springY, [-0.5, 0.5], [9, -9]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-9, 9]);

  // Emoji depth lift (z-translation)
  const emojiZ = useTransform(
    [springX, springY],
    ([x, y]: number[]) => Math.abs(x) + Math.abs(y)
  );
  const emojiTranslate = useTransform(emojiZ, [0, 1], [0, -12]);

  const glowOpacity = useTransform(
    [springX, springY],
    ([x, y]: number[]) => (Math.abs(x) + Math.abs(y)) * 0.6
  );

  function onMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  }

  function onMouseLeave() {
    mouseX.set(0);
    mouseY.set(0);
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="flex-shrink-0 w-72"
    >
      <motion.div
        ref={ref}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d", perspective: 700 }}
        onMouseMove={onMouseMove}
        onMouseLeave={onMouseLeave}
        className="relative group bg-white rounded-3xl border border-cream-200 shadow-card hover:shadow-card-hover transition-shadow duration-300 overflow-hidden cursor-pointer"
      >
        {/* Glow overlay */}
        <motion.div
          className="absolute inset-0 rounded-3xl pointer-events-none"
          style={{
            background: `radial-gradient(circle at 50% 50%, ${product.accentColor}22 0%, transparent 70%)`,
            opacity: glowOpacity,
          }}
        />

        {/* Product visual area */}
        <div className={`relative h-52 bg-gradient-to-br ${product.gradient} flex items-center justify-center overflow-hidden`}>
          {/* Decorative circles */}
          <div className="absolute -bottom-8 -right-8 w-32 h-32 rounded-full opacity-10" style={{ backgroundColor: product.accentColor }} />
          <div className="absolute -top-4 -left-4 w-20 h-20 rounded-full opacity-8" style={{ backgroundColor: product.accentColor }} />

          {/* Emoji product */}
          <motion.div
            style={{ translateY: emojiTranslate, translateZ: 30 }}
            className="text-8xl select-none filter drop-shadow-lg"
          >
            {product.emoji}
          </motion.div>

          {/* Badge */}
          <span className={`absolute top-4 left-4 text-xs font-semibold px-3 py-1.5 rounded-full ${product.badgeColor}`}>
            {product.badge}
          </span>

          {/* Wishlist btn */}
          <button className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/70 backdrop-blur-sm flex items-center justify-center text-earth-400 hover:text-rose-500 hover:bg-white transition-all shadow-sm">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </button>
        </div>

        {/* Info area */}
        <div className="p-5 space-y-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-earth-300">
              {product.category}
            </p>
            <h3 className="font-serif text-lg font-bold text-dark-900 mt-0.5 leading-snug group-hover:text-amber-700 transition-colors">
              {product.name}
            </h3>
          </div>

          {/* Rating */}
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <svg key={i} className={`w-3.5 h-3.5 ${i < Math.floor(product.rating) ? "text-amber-400" : "text-cream-300"}`} fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <span className="text-earth-400 text-xs">
              {product.rating} ({product.reviews})
            </span>
          </div>

          {/* Price & Cart */}
          <div className="flex items-center justify-between pt-1">
            <div className="flex items-baseline gap-2">
              <span className="font-serif text-xl font-bold text-dark-900">{product.price}</span>
              {product.originalPrice && (
                <span className="text-earth-300 text-sm line-through">{product.originalPrice}</span>
              )}
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-1.5 bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold px-4 py-2 rounded-full transition-colors shadow-warm"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
              </svg>
              Add
            </motion.button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

// ── Section ───────────────────────────────────────────────────────────────────
export default function FeaturedProducts() {
  const scrollRef = useRef<HTMLDivElement>(null);

  function scroll(direction: "left" | "right") {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({
      left: direction === "right" ? 320 : -320,
      behavior: "smooth",
    });
  }

  return (
    <section id="products" className="py-28 bg-cream-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-end justify-between mb-12"
        >
          <div className="space-y-3">
            <p className="section-subtitle">Trending Now</p>
            <h2 className="section-title">
              Featured <span className="text-amber-600 italic">Gifts</span>
            </h2>
          </div>

          {/* Scroll controls */}
          <div className="hidden md:flex items-center gap-3">
            <motion.button
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.94 }}
              onClick={() => scroll("left")}
              className="w-12 h-12 rounded-full border-2 border-amber-200 bg-white hover:bg-amber-50 hover:border-amber-400 flex items-center justify-center text-amber-700 transition-all shadow-card"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
              </svg>
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.94 }}
              onClick={() => scroll("right")}
              className="w-12 h-12 rounded-full bg-amber-600 hover:bg-amber-700 flex items-center justify-center text-white transition-all shadow-warm"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
              </svg>
            </motion.button>
          </div>
        </motion.div>

        {/* Scroll container */}
        <div
          ref={scrollRef}
          className="products-scroll flex gap-6 overflow-x-auto pb-6 -mx-2 px-2"
          style={{ scrollSnapType: "x mandatory" }}
        >
          {products.map((product, i) => (
            <div key={product.id} style={{ scrollSnapAlign: "start" }}>
              <ProductCard product={product} index={i} />
            </div>
          ))}
        </div>

        {/* View all CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center mt-14"
        >
          <button className="btn-secondary inline-flex items-center gap-2">
            View All Products
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
