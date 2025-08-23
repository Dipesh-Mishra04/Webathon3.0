"use client";
import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import Loader from "@/components/Loader";

import { HeroCopy, FeatureRow } from "@/components/Sections";
import AnimatedBackground from "@/components/AnimatedBackground"; // ⭐ 3D background import
import LottieHeroBadge from "@/components/LottieHero";

gsap.registerPlugin(ScrollTrigger);

// Locomotive ko SSR se bachane ke liye dynamic import
const useLocomotive = (containerRef) => {
  useEffect(() => {
    let loco, ctx;
    (async () => {
      const LocomotiveScroll = (await import("locomotive-scroll")).default;

      // Init
      loco = new LocomotiveScroll({
        el: containerRef.current,
        smooth: true,
        multiplier: 1.1,
        smartphone: { smooth: true },
        tablet: { smooth: true },
      });

      // GSAP ScrollTrigger proxy
      ScrollTrigger.scrollerProxy(containerRef.current, {
        scrollTop(value) {
          return arguments.length
            ? loco.scrollTo(value, { duration: 0, disableLerp: true })
            : loco.scroll.instance.scroll.y;
        },
        getBoundingClientRect() {
          return { top: 0, left: 0, width: window.innerWidth, height: window.innerHeight };
        },
        pinType: containerRef.current.style.transform ? "transform" : "fixed",
      });

      // Refresh on update
      loco.on("scroll", ScrollTrigger.update);
      ScrollTrigger.addEventListener("refresh", () => loco.update());
      ScrollTrigger.refresh();
    })();

    return () => {
      ScrollTrigger.killAll();
      if (loco) loco.destroy();
    };
  }, [containerRef]);
};

export default function HomePage() {
  const containerRef = useRef(null);
  const [loaded, setLoaded] = useState(false);

  useLocomotive(containerRef);

  // Small GSAP demo: pin + scrub hero -> 3D block scale on scroll
  useEffect(() => {
    if (!loaded) return;
    const ctx = gsap.context(() => {
      gsap.to(".scale-on-scroll", {
        scale: 1.1,
        duration: 1,
        scrollTrigger: {
          trigger: ".scale-on-scroll",
          scroller: containerRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    });
    return () => ctx.revert();
  }, [loaded]);

  return (
    <>
      {!loaded && <Loader onDone={() => setLoaded(true)} />}
      <div ref={containerRef} data-scroll-container className="relative">
        
        {/* HERO */}
        <section className="relative min-h-[100vh] flex items-center justify-center px-6 overflow-hidden">
          {/* 🔥 Animated 3D Background */}
          <AnimatedBackground />

          {/* Foreground Content */}
          <div className="relative w-full max-w-6xl z-10">
            <div className="relative">
              <LottieHeroBadge />
              <h1
                data-scroll
                data-scroll-speed="2"
                className="text-[10vw] leading-none font-black tracking-tight"
              >
                WEBATHON
              </h1>
              <p
                data-scroll
                data-scroll-speed="1"
                className="text-white/70 max-w-xl mt-4"
              >
                Next.js • R3F • Drei • PostFX • GSAP • Framer Motion • Locomotive • Lottie
              </p>
            </div>


          </div>
        </section>

        {/* COPY + FEATURES (Framer) */}
        <section className="relative">
          <HeroCopy />
          <FeatureRow />
        </section>

        {/* PARALLAX BANNERS + REVEALS via Locomotive */}
        <section className="py-24">
          <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-6">
            {[1,2,3,4,5,6].map((i) => (
              <div
                key={i}
                className="h-44 rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur reveal-init"
                data-scroll
                data-scroll-class="reveal-in"
                data-scroll-speed={i % 2 === 0 ? "1.5" : "1"}
              />
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="py-32">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <h2
              data-scroll
              data-scroll-speed="2"
              className="text-4xl md:text-6xl font-extrabold"
            >
              Build Motion-First Experiences
            </h2>
            <p className="text-white/70 mt-4">
              Ship premium 3D, scroll-cinema and micro-interactions your users will remember.
            </p>
            <div className="mt-10 inline-flex items-center gap-3">
              <a
                href="#"
                className="px-6 py-3 rounded-xl bg-white text-black font-semibold hover:opacity-90"
                data-scroll
                data-scroll-speed="1"
              >
                Get Started
              </a>
              <a
                href="#"
                className="px-6 py-3 rounded-xl border border-white/20 hover:bg-white/5"
                data-scroll
                data-scroll-speed="1"
              >
                View Components
              </a>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-12 text-center text-white/50">
          © {new Date().getFullYear()} Webathon • Motion-First Template
        </footer>
      </div>
    </>
  );
}
