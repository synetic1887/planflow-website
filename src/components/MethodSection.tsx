"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";

const steps = [
  {
    number: "01",
    title: "Analyse",
    description: "Tiefgreifende Analyse Ihrer aktuellen Bauprozesse, Kostenstrukturen und Workflows. Wir identifizieren Engpässe, Verschwendungen und ungenutzte Potenziale.",
    detail: "Dauer: 2-3 Wochen",
  },
  {
    number: "02",
    title: "Strategie",
    description: "Entwicklung einer maßgeschneiderten Optimierungsstrategie basierend auf Lean-Prinzipien und Baustein-Methodik. Klare Roadmap mit messbaren Zielen.",
    detail: "Dauer: 1-2 Wochen",
  },
  {
    number: "03",
    title: "Implementierung",
    description: "Schrittweise Umsetzung der Optimierungsmaßnahmen. Begleitung Ihres Teams, Schulungen und kontinuierliches Coaching für nachhaltige Veränderung.",
    detail: "Dauer: 4-12 Wochen",
  },
  {
    number: "04",
    title: "Monitoring",
    description: "Kontinuierliche Überwachung der KPIs, Feinjustierung der Prozesse und Sicherstellung der nachhaltigen Wirkung aller Maßnahmen.",
    detail: "Fortlaufend",
  },
];

export default function MethodSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section id="methode" className="relative py-32 overflow-hidden">
      <div className="section-divider" />
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-16" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="text-planflow-yellow font-mono text-sm tracking-widest uppercase">
            Die PlanFlow Methode
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mt-4 mb-6">
            Unser Weg zu Ihrem{" "}
            <span className="text-gradient-yellow">Erfolg</span>
          </h2>
          <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
            Ein strukturierter, bewährter Prozess — von der Analyse bis zur
            nachhaltigen Optimierung Ihrer Bauprozesse.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Left: Step selector */}
          <div className="space-y-4">
            {steps.map((step, i) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, x: -40 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.15 * i }}
                onClick={() => setActiveStep(i)}
                className={`cursor-pointer p-6 rounded-xl border transition-all duration-500 group ${
                  activeStep === i
                    ? "bg-planflow-yellow/5 border-planflow-yellow/30"
                    : "bg-zinc-900/30 border-zinc-800 hover:border-zinc-700"
                }`}
              >
                <div className="flex items-start gap-5">
                  <span
                    className={`text-3xl font-bold transition-colors ${
                      activeStep === i ? "text-planflow-yellow" : "text-zinc-700"
                    }`}
                  >
                    {step.number}
                  </span>
                  <div>
                    <h3
                      className={`text-xl font-bold mb-2 transition-colors ${
                        activeStep === i ? "text-white" : "text-zinc-400"
                      }`}
                    >
                      {step.title}
                    </h3>
                    <motion.div
                      initial={false}
                      animate={{
                        height: activeStep === i ? "auto" : 0,
                        opacity: activeStep === i ? 1 : 0,
                      }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <p className="text-zinc-400 text-sm leading-relaxed mb-2">
                        {step.description}
                      </p>
                      <span className="text-xs text-planflow-yellow font-mono">
                        {step.detail}
                      </span>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Right: Visual */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative lg:sticky lg:top-32"
          >
            <div className="relative aspect-square max-w-md mx-auto">
              {/* Animated circle diagram */}
              <div className="absolute inset-0 flex items-center justify-center">
                {/* Outer ring */}
                <motion.svg
                  className="w-full h-full"
                  viewBox="0 0 400 400"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
                >
                  <circle
                    cx="200"
                    cy="200"
                    r="180"
                    fill="none"
                    stroke="rgba(245,212,66,0.1)"
                    strokeWidth="1"
                  />
                  <circle
                    cx="200"
                    cy="200"
                    r="180"
                    fill="none"
                    stroke="rgba(245,212,66,0.5)"
                    strokeWidth="2"
                    strokeDasharray="40 1090"
                    strokeLinecap="round"
                  />
                </motion.svg>

                {/* Middle ring */}
                <motion.svg
                  className="absolute w-3/4 h-3/4"
                  viewBox="0 0 400 400"
                  animate={{ rotate: -360 }}
                  transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
                >
                  <circle
                    cx="200"
                    cy="200"
                    r="180"
                    fill="none"
                    stroke="rgba(245,212,66,0.08)"
                    strokeWidth="1"
                  />
                  <circle
                    cx="200"
                    cy="200"
                    r="180"
                    fill="none"
                    stroke="rgba(245,212,66,0.3)"
                    strokeWidth="2"
                    strokeDasharray="60 1070"
                    strokeLinecap="round"
                  />
                </motion.svg>

                {/* Inner ring */}
                <motion.svg
                  className="absolute w-1/2 h-1/2"
                  viewBox="0 0 400 400"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                >
                  <circle
                    cx="200"
                    cy="200"
                    r="180"
                    fill="none"
                    stroke="rgba(245,212,66,0.06)"
                    strokeWidth="1"
                  />
                  <circle
                    cx="200"
                    cy="200"
                    r="180"
                    fill="none"
                    stroke="rgba(245,212,66,0.4)"
                    strokeWidth="2"
                    strokeDasharray="30 1100"
                    strokeLinecap="round"
                  />
                </motion.svg>

                {/* Center content */}
                <motion.div
                  key={activeStep}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                  className="absolute flex flex-col items-center justify-center text-center"
                >
                  <span className="text-6xl font-bold text-planflow-yellow mb-2">
                    {steps[activeStep].number}
                  </span>
                  <span className="text-2xl font-bold text-white">
                    {steps[activeStep].title}
                  </span>
                </motion.div>
              </div>

              {/* Step indicators around circle */}
              {steps.map((step, i) => {
                const angle = (i * 90 - 45) * (Math.PI / 180);
                const radius = 42;
                const x = 50 + radius * Math.cos(angle);
                const y = 50 + radius * Math.sin(angle);
                return (
                  <motion.div
                    key={step.number}
                    className={`absolute w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold cursor-pointer transition-all duration-300 ${
                      activeStep === i
                        ? "bg-planflow-yellow text-black scale-110"
                        : "bg-zinc-800 text-zinc-500 hover:bg-zinc-700"
                    }`}
                    style={{ left: `${x}%`, top: `${y}%`, transform: "translate(-50%, -50%)" }}
                    onClick={() => setActiveStep(i)}
                    whileHover={{ scale: 1.2 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    {i + 1}
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
