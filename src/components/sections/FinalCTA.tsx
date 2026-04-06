"use client";

import { Reveal } from "@/components/Reveal";

export function FinalCTA() {
  return (
    <section
      id="cta"
      className="relative py-32 md:py-44 px-6 md:px-12 lg:px-20 grid-bg"
    >
      <div className="max-w-3xl mx-auto text-center">
        <Reveal>
          <p className="text-xs tracking-[0.5em] uppercase text-amber-700 mb-8">
            The Edge
          </p>
        </Reveal>

        <Reveal delay={100}>
          <h2 className="serif text-3xl md:text-5xl lg:text-6xl font-normal text-neutral-200 leading-tight mb-6">
            The only edge left is
            <br />
            <span className="italic text-amber-400 amber-glow">
              who acts first.
            </span>
          </h2>
        </Reveal>

        <Reveal delay={200}>
          <p className="text-neutral-500 text-sm leading-relaxed mb-12 max-w-lg mx-auto font-light">
            Percolypse removes that question entirely. Autonomous execution
            means the system acts at the speed of signal — not the speed of
            human decision-making.
          </p>
        </Reveal>

        <Reveal delay={300}>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              className="group relative px-10 py-4 text-xs tracking-[0.3em] uppercase overflow-hidden rounded-sm"
              style={{
                background:
                  "linear-gradient(135deg, rgba(200,145,58,0.2), rgba(181,101,42,0.15))",
                border: "1px solid rgba(200,145,58,0.4)",
              }}
            >
              <span className="relative z-10 text-amber-300 group-hover:text-white transition-colors duration-300">
                Run Percolypse
              </span>
              <div className="absolute inset-0 bg-amber-500/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
            </button>
            <button className="px-10 py-4 text-xs tracking-[0.3em] uppercase text-neutral-500 hover:text-amber-400 border border-neutral-800 hover:border-amber-700/40 transition-all duration-300 rounded-sm">
              Explore the engine →
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
