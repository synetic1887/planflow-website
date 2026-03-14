"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const values = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: "Effizienz",
    text: "Wir glauben an schlanke Prozesse, die maximale Wertschöpfung mit minimalem Aufwand erzielen.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    title: "Verlässlichkeit",
    text: "Unsere Methoden sind erprobt, unsere Ergebnisse messbar. Wir liefern, was wir versprechen.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
      </svg>
    ),
    title: "Maßgeschneidert",
    text: "Keine Standardlösungen — jedes Konzept wird individuell auf Ihr Unternehmen zugeschnitten.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
      </svg>
    ),
    title: "Nachhaltigkeit",
    text: "Wir implementieren Veränderungen, die langfristig wirken und sich selbst tragen.",
  },
];

export default function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="ueber-uns" className="relative py-32 overflow-hidden">
      <div className="section-divider" />
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-16" ref={ref}>
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left: Visual */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-zinc-900">
              {/* Abstract construction visual */}
              <div className="absolute inset-0 grid grid-cols-3 grid-rows-4 gap-2 p-6">
                {Array.from({ length: 12 }).map((_, i) => (
                  <motion.div
                    key={i}
                    className="rounded-lg"
                    style={{
                      background:
                        i % 5 === 0
                          ? "rgba(245,212,66,0.15)"
                          : i % 3 === 0
                          ? "rgba(245,212,66,0.08)"
                          : "rgba(255,255,255,0.03)",
                    }}
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={
                      isInView
                        ? { opacity: 1, scale: 1 }
                        : {}
                    }
                    transition={{ duration: 0.5, delay: 0.05 * i }}
                    whileHover={{ scale: 1.05, background: "rgba(245,212,66,0.2)" }}
                  />
                ))}
              </div>

              {/* Overlay text */}
              <div className="absolute inset-0 flex items-end p-8">
                <div>
                  <div className="text-7xl font-bold text-planflow-yellow/20">EST</div>
                  <div className="text-8xl font-bold text-planflow-yellow/30">2026</div>
                </div>
              </div>
            </div>

            {/* Floating badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="absolute -bottom-6 -right-6 bg-planflow-yellow text-black p-6 rounded-2xl shadow-2xl"
            >
              <div className="text-3xl font-bold">12+</div>
              <div className="text-sm font-medium">Jahre Erfahrung<br />in der Baubranche</div>
            </motion.div>
          </motion.div>

          {/* Right: Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="text-planflow-yellow font-mono text-sm tracking-widest uppercase">
              Über PlanFlow
            </span>
            <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6">
              Wir machen Bauprojekte{" "}
              <span className="text-gradient-yellow">profitabler</span>
            </h2>
            <p className="text-zinc-400 text-lg leading-relaxed mb-6">
              PlanFlow wurde gegründet, um die Baubranche zu transformieren. Als
              Experten für Lean Construction Management und
              Prozessoptimierung helfen wir Bauunternehmen, ihre Abläufe
              radikal zu verbessern — mit messbaren Ergebnissen.
            </p>
            <p className="text-zinc-500 leading-relaxed mb-10">
              Unser Team vereint tiefes Branchenwissen mit modernsten
              Management-Methoden. Wir verstehen die Herausforderungen der
              Baubranche und entwickeln pragmatische Lösungen, die in der
              Praxis funktionieren.
            </p>

            {/* Values Grid */}
            <div className="grid grid-cols-2 gap-4">
              {values.map((v, i) => (
                <motion.div
                  key={v.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.4 + 0.1 * i }}
                  className="p-4 rounded-xl bg-zinc-900/50 border border-zinc-800 hover:border-planflow-yellow/20 transition-colors group"
                >
                  <div className="text-planflow-yellow mb-3 group-hover:scale-110 transition-transform">
                    {v.icon}
                  </div>
                  <h4 className="font-bold text-white text-sm mb-1">{v.title}</h4>
                  <p className="text-zinc-500 text-xs leading-relaxed">{v.text}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
