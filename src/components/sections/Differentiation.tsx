"use client";

import { Reveal } from "@/components/Reveal";

export function Differentiation() {
  return (
    <section className="relative py-32 md:py-44 px-6 md:px-12 lg:px-20">
      <div className="max-w-5xl mx-auto">
        <Reveal>
          <span className="text-xs tracking-[0.5em] uppercase text-amber-700 mb-6 block">
            03 — Differentiation
          </span>
        </Reveal>

        <Reveal delay={100}>
          <h2 className="serif text-3xl md:text-4xl lg:text-5xl font-normal text-neutral-200 leading-tight mb-16">
            The separation is the problem.
          </h2>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-8 md:gap-12">
          {/* Traditional */}
          <Reveal delay={200}>
            <div
              className="p-8 md:p-10 border border-neutral-800 rounded-sm relative overflow-hidden"
              style={{ background: "rgba(255,255,255,0.01)" }}
            >
              <span className="text-[10px] tracking-[0.5em] uppercase text-neutral-600 mb-6 block">
                Traditional Infrastructure
              </span>
              <div className="space-y-4 mb-8">
                {["Data", "Analysis", "Decision", "Execution"].map(
                  (step, i) => (
                    <div key={step} className="flex items-center gap-4">
                      <span className="w-6 text-[10px] text-neutral-700 font-mono">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="text-neutral-500 text-sm">{step}</span>
                      {i < 3 && (
                        <span className="text-neutral-700 text-xs ml-auto">
                          → latency
                        </span>
                      )}
                    </div>
                  )
                )}
              </div>
              <p className="text-neutral-600 text-xs leading-relaxed">
                Every stage introduces delay. Every handoff leaks signal. The
                pipeline is the bottleneck.
              </p>
              <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-red-900/10 to-transparent" />
            </div>
          </Reveal>

          {/* Percolypse */}
          <Reveal delay={350}>
            <div
              className="p-8 md:p-10 border border-amber-800/30 rounded-sm relative overflow-hidden"
              style={{
                background:
                  "linear-gradient(135deg, rgba(200,145,58,0.03), rgba(7,8,12,1))",
              }}
            >
              <span className="text-[10px] tracking-[0.5em] uppercase text-amber-600 mb-6 block">
                Percolypse
              </span>
              <div className="space-y-4 mb-8">
                {["State", "Signal", "Action"].map((step, i) => (
                  <div key={step} className="flex items-center gap-4">
                    <span className="w-6 text-[10px] text-amber-700 font-mono">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-amber-300/80 text-sm">{step}</span>
                    {i < 2 && (
                      <span className="text-amber-700/60 text-xs ml-auto">
                        →
                      </span>
                    )}
                  </div>
                ))}
              </div>
              <p className="text-amber-600/70 text-xs leading-relaxed">
                One loop. No pipeline. Signal becomes execution in the same
                cycle it was extracted.
              </p>
              <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-amber-500/5 to-transparent" />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
