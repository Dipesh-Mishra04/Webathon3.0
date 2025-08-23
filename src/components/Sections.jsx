// src/components/Sections.jsx
"use client";
import { motion } from "framer-motion";

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: [0.2, 0.65, 0.3, 1] },
  viewport: { once: true, amount: 0.4 },
};

export function HeroCopy() {
  return (
    <div className="relative py-24 sm:py-32 bg-grid">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <motion.h1
          {...fadeUp}
          className="text-5xl md:text-7xl font-extrabold tracking-tight leading-[1.05]"
        >
          Aesthetic <span className="text-white/60">Motion-First</span> Web
        </motion.h1>
        <motion.p
          {...fadeUp}
          transition={{ ...fadeUp.transition, delay: 0.1 }}
          className="mt-6 text-lg md:text-xl text-white/70 max-w-2xl mx-auto"
        >
          R3F + Drei + GSAP + Framer + Locomotive + Lottie.  
          Crisp visuals, cinematic scroll, and buttery interactions.
        </motion.p>
      </div>
    </div>
  );
}

export function FeatureRow() {
  const items = [
    { title: "Cinematic Scroll", tag: "Locomotive + ScrollTrigger" },
    { title: "3D & PostFX", tag: "R3F + Bloom + Float" },
    { title: "Micro-interactions", tag: "Framer Motion" },
    { title: "Pro Anim Timelines", tag: "GSAP" },
  ];
  return (
    <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-6 py-24">
      {items.map((it, i) => (
        <motion.div
          key={it.title}
          {...fadeUp}
          transition={{ ...fadeUp.transition, delay: 0.05 * i }}
          className="p-6 rounded-2xl border border-white/10 bg-white/5 backdrop-blur hover:bg-white/[0.08]"
        >
          <div className="text-xl font-semibold">{it.title}</div>
          <div className="text-sm mt-2 text-white/60">{it.tag}</div>
        </motion.div>
      ))}
    </div>
  );
}
