"use client";

import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { PresentationControls, Float, MeshDistortMaterial } from "@react-three/drei";
import { motion } from "framer-motion";
import * as THREE from "three";
import { PCFShadowMap } from "three";

// ── 3D Gift Box Model ─────────────────────────────────────────────────────────
function GiftBox() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.15;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Box body */}
      <mesh castShadow receiveShadow position={[0, -0.15, 0]}>
        <boxGeometry args={[1.8, 1.5, 1.8]} />
        <meshStandardMaterial
          color="#C9973A"
          metalness={0.1}
          roughness={0.3}
        />
      </mesh>

      {/* Box lid */}
      <mesh castShadow position={[0, 0.68, 0]}>
        <boxGeometry args={[1.9, 0.32, 1.9]} />
        <meshStandardMaterial
          color="#A0721F"
          metalness={0.15}
          roughness={0.25}
        />
      </mesh>

      {/* Ribbon vertical */}
      <mesh position={[0, 0.25, 0]}>
        <boxGeometry args={[0.18, 1.9, 1.82]} />
        <meshStandardMaterial color="#BE123C" metalness={0.05} roughness={0.4} />
      </mesh>

      {/* Ribbon horizontal */}
      <mesh position={[0, 0.25, 0]}>
        <boxGeometry args={[1.82, 1.9, 0.18]} />
        <meshStandardMaterial color="#BE123C" metalness={0.05} roughness={0.4} />
      </mesh>

      {/* Bow left loop */}
      <mesh position={[-0.35, 0.95, 0]} rotation={[0, 0, Math.PI / 6]}>
        <torusGeometry args={[0.28, 0.07, 16, 32, Math.PI]} />
        <meshStandardMaterial color="#9F0F2E" metalness={0.1} roughness={0.3} />
      </mesh>

      {/* Bow right loop */}
      <mesh position={[0.35, 0.95, 0]} rotation={[0, 0, -Math.PI / 6]}>
        <torusGeometry args={[0.28, 0.07, 16, 32, Math.PI]} />
        <meshStandardMaterial color="#9F0F2E" metalness={0.1} roughness={0.3} />
      </mesh>

      {/* Bow center */}
      <mesh position={[0, 1.02, 0]}>
        <sphereGeometry args={[0.12, 16, 16]} />
        <meshStandardMaterial color="#BE123C" metalness={0.2} roughness={0.2} />
      </mesh>

      {/* Stars scattered on box */}
      {[[-0.6, 0.2, 0.91], [0.6, -0.3, 0.91], [-0.5, -0.5, 0.91]].map(([x, y, z], i) => (
        <mesh key={i} position={[x as number, y as number, z as number]}>
          <octahedronGeometry args={[0.07]} />
          <meshStandardMaterial color="#FDE68A" emissive="#FDE68A" emissiveIntensity={0.5} />
        </mesh>
      ))}
    </group>
  );
}

// ── Floating Particles ─────────────────────────────────────────────────────────
function FloatingParticles() {
  const meshRef = useRef<THREE.Points>(null);
  const count = 40;
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 8;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 8;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 8;
  }

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.04;
    }
  });

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#FDE68A" size={0.04} transparent opacity={0.6} />
    </points>
  );
}

// ── Ambient Sphere ─────────────────────────────────────────────────────────────
function AmbientOrb() {
  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <mesh position={[2.2, 1.2, -1.5]}>
        <sphereGeometry args={[0.7, 32, 32]} />
        <MeshDistortMaterial
          color="#FDE68A"
          transparent
          opacity={0.18}
          distort={0.4}
          speed={3}
        />
      </mesh>
    </Float>
  );
}

// ── Hero Component ─────────────────────────────────────────────────────────────
export default function Hero() {
  const containerVariants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12 } },
  };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const itemVariants: any = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.25, 0.1, 0.25, 1] } },
  };

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-warm-gradient">
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-32 -right-32 w-[600px] h-[600px] rounded-full bg-amber-100 opacity-40 blur-3xl" />
        <div className="absolute -bottom-48 -left-24 w-[500px] h-[500px] rounded-full bg-cream-300 opacity-50 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-amber-50 opacity-30 blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full pt-24 pb-12">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center min-h-[80vh]">

          {/* ── LEFT: CTA ─────────────────────────────────────────── */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="flex flex-col justify-center space-y-8"
          >
            {/* Badge */}
            <motion.div variants={itemVariants} className="flex items-center gap-3">
              <span className="inline-flex items-center gap-2 bg-amber-100 text-amber-800 text-xs font-semibold px-4 py-2 rounded-full border border-amber-200">
                <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
                Premium Curated Gifts
              </span>
            </motion.div>

            {/* Headline */}
            <motion.div variants={itemVariants} className="space-y-3">
              <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold text-dark-900 leading-[1.08]">
                Make Every{" "}
                <span className="relative inline-block text-amber-600">
                  Moment
                  <svg
                    className="absolute -bottom-2 left-0 w-full"
                    viewBox="0 0 200 12"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M2 10 Q50 2 100 8 Q150 14 198 6"
                      stroke="#D97706"
                      strokeWidth="3"
                      strokeLinecap="round"
                      fill="none"
                    />
                  </svg>
                </span>
              </h1>
              <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold text-dark-900 leading-[1.08]">
                Unforgettable
              </h1>
            </motion.div>

            {/* Subtext */}
            <motion.p variants={itemVariants} className="text-earth-400 text-lg md:text-xl leading-relaxed max-w-md">
              Thoughtfully curated gifts for life&apos;s most precious milestones —
              graduations, weddings, and corporate celebrations.
            </motion.p>

            {/* Stats row */}
            <motion.div variants={itemVariants} className="flex items-center gap-8">
              {[
                { value: "2,400+", label: "Happy Clients" },
                { value: "98%", label: "Satisfaction" },
                { value: "24h", label: "Delivery" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="font-serif text-2xl font-bold text-earth-500">{stat.value}</div>
                  <div className="text-earth-300 text-xs font-medium mt-0.5">{stat.label}</div>
                </div>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div variants={itemVariants} className="flex flex-wrap gap-4 pt-2">
              <button className="btn-primary flex items-center gap-2 text-base">
                <span>Explore Collection</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </button>
              <button className="btn-secondary text-base">
                View Events
              </button>
            </motion.div>

            {/* Trust row */}
            <motion.div variants={itemVariants} className="flex items-center gap-3 pt-2">
              <div className="flex -space-x-2">
                {["#C9973A","#BE123C","#D97706","#7C5210"].map((color, i) => (
                  <div
                    key={i}
                    className="w-8 h-8 rounded-full border-2 border-cream-50 flex items-center justify-center text-white text-xs font-bold"
                    style={{ backgroundColor: color }}
                  >
                    {["A","B","C","D"][i]}
                  </div>
                ))}
              </div>
              <div className="text-earth-400 text-sm">
                <span className="text-amber-600 font-semibold">★ 4.9</span> from 2,400+ reviews
              </div>
            </motion.div>
          </motion.div>

          {/* ── RIGHT: 3D Viewer ──────────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
            className="relative"
          >
            {/* Viewer frame */}
            <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-cream-100 to-amber-soft/30 border border-amber-200/60 shadow-warm-lg"
              style={{ height: "520px" }}>

              {/* Glow effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-amber-50/50 via-transparent to-rose-blush/20 pointer-events-none z-10" />

              {/* Drag hint */}
              <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 bg-white/60 backdrop-blur-sm text-earth-500 text-xs font-medium px-4 py-2 rounded-full border border-amber-200/50 shadow-sm animate-float">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5" />
                </svg>
                Drag to rotate
              </div>

              {/* Label badge */}
              <div className="absolute top-5 left-5 z-20 bg-white/70 backdrop-blur-sm border border-amber-200 rounded-2xl px-4 py-3 shadow-card">
                <div className="font-serif text-sm font-bold text-earth-600">Premium Gift Box</div>
                <div className="text-amber-600 font-semibold text-lg mt-0.5">$84.99</div>
                <div className="flex items-center gap-1 mt-1">
                  {"★★★★★".split("").map((s, i) => (
                    <span key={i} className="text-amber-400 text-xs">{s}</span>
                  ))}
                  <span className="text-earth-300 text-xs ml-1">(142)</span>
                </div>
              </div>

              {/* Three.js Canvas */}
              <Suspense fallback={<div className="w-full h-full shimmer" />}>
                <Canvas
                  camera={{ position: [0, 0.5, 5], fov: 45 }}
                  shadows
                  onCreated={({ gl }) => { gl.shadowMap.type = PCFShadowMap; }}
                  gl={{ antialias: true }}
                  style={{ background: "transparent" }}
                >
                  <ambientLight intensity={0.9} color="#FFF8E7" />
                  <directionalLight
                    position={[4, 6, 4]}
                    intensity={1.8}
                    color="#FDE68A"
                    castShadow
                  />
                  <directionalLight
                    position={[-4, 2, -2]}
                    intensity={0.5}
                    color="#C9973A"
                  />
                  <pointLight position={[0, 4, 2]} intensity={0.8} color="#FFF0CC" />

                  <PresentationControls
                    global
                    zoom={0.9}
                    rotation={[0.1, 0.3, 0]}
                    polar={[-Math.PI / 4, Math.PI / 4]}
                    azimuth={[-Math.PI / 2, Math.PI / 2]}
                    config={{ mass: 1.5, tension: 180, friction: 24 }}
                  >
                    <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.4}>
                      <GiftBox />
                    </Float>
                  </PresentationControls>

                  <FloatingParticles />
                  <AmbientOrb />
                </Canvas>
              </Suspense>
            </div>

            {/* Floating accent cards */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -right-6 top-16 bg-white rounded-2xl shadow-card border border-amber-100 px-4 py-3 text-sm"
            >
              <div className="text-earth-400 text-xs font-medium">Today&apos;s Offer</div>
              <div className="font-serif font-bold text-earth-600 mt-0.5">20% off Weddings</div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute -left-6 bottom-20 bg-white rounded-2xl shadow-card border border-amber-100 px-4 py-3 text-sm"
            >
              <div className="flex items-center gap-2">
                <span className="text-2xl">🎓</span>
                <div>
                  <div className="text-xs font-medium text-earth-400">New</div>
                  <div className="font-serif font-bold text-earth-600">Graduation Sets</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 80H1440V40C1200 80 960 20 720 40C480 60 240 10 0 40V80Z" fill="#FAF5EB" />
        </svg>
      </div>
    </section>
  );
}
