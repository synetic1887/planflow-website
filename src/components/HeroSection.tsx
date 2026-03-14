"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

function FloatingParticle({ delay, x, y, size }: { delay: number; x: number; y: number; size: number }) {
  return (
    <motion.div
      className="absolute rounded-full bg-planflow-yellow/20"
      style={{ width: size, height: size, left: `${x}%`, top: `${y}%` }}
      animate={{
        y: [0, -30, 10, -20, 0],
        x: [0, 15, -10, 5, 0],
        opacity: [0.2, 0.5, 0.3, 0.6, 0.2],
        scale: [1, 1.2, 0.9, 1.1, 1],
      }}
      transition={{
        duration: 8 + delay,
        repeat: Infinity,
        ease: "easeInOut",
        delay: delay,
      }}
    />
  );
}

function AnimatedCounter({ target, suffix = "", label }: { target: number; suffix?: string; label: string }) {
  const [count, setCount] = useState(0);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setInView(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!inView) return;
    let current = 0;
    const step = target / 40;
    const interval = setInterval(() => {
      current += step;
      if (current >= target) {
        setCount(target);
        clearInterval(interval);
      } else {
        setCount(Math.floor(current));
      }
    }, 50);
    return () => clearInterval(interval);
  }, [inView, target]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      className="text-center"
    >
      <div className="text-3xl md:text-4xl font-bold text-planflow-yellow">
        {count}{suffix}
      </div>
      <div className="text-sm text-zinc-500 mt-1">{label}</div>
    </motion.div>
  );
}

export default function HeroSection() {
  const particles = [
    { delay: 0, x: 10, y: 20, size: 6 },
    { delay: 1, x: 80, y: 15, size: 4 },
    { delay: 2, x: 60, y: 70, size: 8 },
    { delay: 0.5, x: 25, y: 80, size: 5 },
    { delay: 1.5, x: 90, y: 50, size: 6 },
    { delay: 3, x: 40, y: 30, size: 4 },
    { delay: 2.5, x: 70, y: 85, size: 7 },
    { delay: 0.8, x: 15, y: 55, size: 3 },
  ];

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden grid-pattern">
      {/* Background gradient orbs */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute -top-40 -right-40 w-[600px] h-[600px] bg-planflow-yellow/5 rounded-full blur-[120px]"
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div
          className="absolute -bottom-40 -left-40 w-[500px] h-[500px] bg-planflow-yellow/3 rounded-full blur-[100px]"
          animate={{ scale: [1.2, 1, 1.2], opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 10, repeat: Infinity }}
        />
      </div>

      {/* Floating particles */}
      {particles.map((p, i) => (
        <FloatingParticle key={i} {...p} />
      ))}

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pt-20">
        <div className="text-center">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="mb-8 flex flex-col items-center"
          >
            <span className="text-4xl md:text-5xl font-bold text-white mb-3">
              Plan<span className="text-planflow-yellow">Flow</span>
            </span>
            <span className="block text-xs text-zinc-500 tracking-[0.3em] uppercase mt-1">
              Methode & Gewinnoptimierung
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <motion.span
              className="block text-white"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              Bauprozesse.
            </motion.span>
            <motion.span
              className="block text-gradient-yellow"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              Optimiert.
            </motion.span>
            <motion.span
              className="block text-white"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
            >
              Profitabel.
            </motion.span>
          </motion.h1>

          {/* Subline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="max-w-2xl mx-auto text-lg md:text-xl text-zinc-400 mb-12 leading-relaxed"
          >
            PlanFlow verbindet Lean Construction Management mit
            intelligenter Baustein-Prozessoptimierung — für messbare
            Gewinnsteigerung in Ihrem Bauunternehmen.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.1 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <motion.a
              href="#kontakt"
              whileHover={{ scale: 1.05, boxShadow: "0 0 40px rgba(245,212,66,0.4)" }}
              whileTap={{ scale: 0.95 }}
              className="relative px-8 py-4 bg-planflow-yellow text-black font-bold text-lg rounded-full glow-yellow transition-all overflow-hidden group"
            >
              <span className="relative z-10">Kostenlose Erstberatung</span>
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-planflow-yellow via-yellow-300 to-planflow-yellow"
                animate={{ x: ["-100%", "100%"] }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                style={{ opacity: 0.3 }}
              />
            </motion.a>
            <motion.a
              href="#leistungen"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 border border-zinc-700 text-white font-semibold text-lg rounded-full hover:border-planflow-yellow/50 hover:bg-planflow-yellow/5 transition-all group"
            >
              <span className="flex items-center gap-2">
                Mehr erfahren
                <motion.svg
                  className="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </motion.svg>
              </span>
            </motion.a>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.4 }}
            className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-3xl mx-auto"
          >
            <AnimatedCounter target={150} suffix="+" label="Projekte" />
            <AnimatedCounter target={35} suffix="%" label="Kosteneinsparung" />
            <AnimatedCounter target={98} suffix="%" label="Kundenzufriedenheit" />
            <AnimatedCounter target={12} suffix="+" label="Jahre Erfahrung" />
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 12, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-6 h-10 rounded-full border-2 border-zinc-600 flex items-start justify-center p-1.5">
          <motion.div
            className="w-1.5 h-1.5 rounded-full bg-planflow-yellow"
            animate={{ y: [0, 16, 0], opacity: [1, 0.3, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  );
}
