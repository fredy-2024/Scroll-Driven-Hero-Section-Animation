"use client";

import { useEffect, useMemo, useRef } from "react";
import gsap from "gsap";

const stats = [
  { value: "96%", label: "scroll fidelity" },
  { value: "3.2x", label: "engagement lift" },
  { value: "18ms", label: "avg. frame time" }
];

export default function Home() {
  const visualRef = useRef<HTMLDivElement | null>(null);
  const glowRef = useRef<HTMLDivElement | null>(null);
  const headlineRef = useRef<HTMLDivElement | null>(null);
  const statsRef = useRef<HTMLDivElement | null>(null);
  const targetProgress = useRef(0);
  const currentProgress = useRef(0);
  const rafId = useRef<number | null>(null);

  const headlineChars = useMemo(() => {
    const raw = "WELCOME ITZ FIZZ";
    return raw.split("");
  }, []);

  useEffect(() => {
    if (!headlineRef.current || !statsRef.current) return;

    const ctx = gsap.context(() => {
      const chars = headlineRef.current?.querySelectorAll(".hero-char");
      const items = statsRef.current?.querySelectorAll(".stat-item");

      gsap.set([chars, items], { opacity: 0, y: 18 });

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.to(chars, { opacity: 1, y: 0, duration: 0.7, stagger: 0.04 }).to(
        items,
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.12 },
        "-=0.2"
      );
    });

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const limit = window.innerHeight * 1.15;
      const progress = Math.min(1, Math.max(0, window.scrollY / limit));
      targetProgress.current = progress;
    };

    const update = () => {
      currentProgress.current +=
        (targetProgress.current - currentProgress.current) * 0.08;
      const p = currentProgress.current;

      if (visualRef.current) {
        const translateX = 140 * p;
        const translateY = -80 * p;
        const rotate = 6 * p;
        const scale = 1 + 0.08 * p;
        visualRef.current.style.transform = `translate3d(${translateX}px, ${translateY}px, 0) rotate(${rotate}deg) scale(${scale})`;
      }

      if (glowRef.current) {
        const glowX = -120 * p;
        const glowY = 60 * p;
        glowRef.current.style.transform = `translate3d(${glowX}px, ${glowY}px, 0)`;
        glowRef.current.style.opacity = `${0.6 + p * 0.4}`;
      }

      rafId.current = requestAnimationFrame(update);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    rafId.current = requestAnimationFrame(update);

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId.current) cancelAnimationFrame(rafId.current);
    };
  }, []);

  return (
    <main className="min-h-screen bg-ink text-white">
      <section className="hero relative flex min-h-screen items-center overflow-hidden px-6 sm:px-10 lg:px-16">
        <div className="absolute inset-0 hero-bg" aria-hidden="true" />

        <div className="relative z-10 grid w-full max-w-6xl grid-cols-1 gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="flex flex-col justify-center">
            <p className="eyebrow text-xs uppercase tracking-[0.45em] text-mist/80">
              Premium motion study
            </p>

            <div
              ref={headlineRef}
              className="headline mt-4 flex flex-wrap gap-x-3 gap-y-2 text-4xl font-semibold sm:text-5xl lg:text-6xl"
            >
              <span className="sr-only">WELCOME ITZ FIZZ</span>
              {headlineChars.map((char, idx) => (
                <span
                  key={`${char}-${idx}`}
                  className="hero-char inline-block"
                >
                  {char === " " ? "\u00A0" : char}
                </span>
              ))}
            </div>

            <p className="mt-6 max-w-xl text-base text-mist/80 sm:text-lg">
              Scroll to drive the motion. The hero responds to your movement
              with eased, interpolated transforms for a smooth, premium feel.
            </p>

            <div
              ref={statsRef}
              className="mt-8 grid gap-6 sm:grid-cols-3"
            >
              {stats.map((stat) => (
                <div
                  key={stat.value}
                  className="stat-item rounded-xl border border-white/10 bg-white/5 px-4 py-5 backdrop-blur"
                >
                  <div className="text-2xl font-semibold text-white">
                    {stat.value}
                  </div>
                  <div className="mt-1 text-xs uppercase tracking-[0.2em] text-mist/80">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative flex items-center justify-center">
            <div
              ref={glowRef}
              className="hero-glow absolute -right-10 top-10 h-72 w-72"
              aria-hidden="true"
            />
            <div ref={visualRef} className="car-shell">
              <div className="car-body" />
              <div className="car-cabin" />
              <div className="car-wheel left" />
              <div className="car-wheel right" />
              <div className="car-highlight" />
            </div>
          </div>
        </div>
      </section>

      <section className="relative px-6 pb-24 pt-10 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-5xl space-y-6 text-mist/80">
          <h2 className="text-2xl font-semibold text-white">
            Scroll continues below
          </h2>
          <p>
            This spacer content creates a natural scroll runway so the hero
            animation can breathe. The motion is tied directly to scroll
            progress, and the transform updates are eased on each frame to avoid
            jank.
          </p>
          <p>
            Replace this section with real content or expand the experience
            further with additional parallax layers or a secondary story beat.
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            {["Motion mapping", "Transform-first", "GPU-friendly", "No reflow"].map(
              (pill) => (
                <div
                  key={pill}
                  className="rounded-2xl border border-white/10 bg-white/5 px-6 py-6 text-sm"
                >
                  <div className="text-sm uppercase tracking-[0.3em] text-mist/70">
                    {pill}
                  </div>
                  <div className="mt-3 text-base text-white/90">
                    Built to keep the animation buttery while scrolling.
                  </div>
                </div>
              )
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
