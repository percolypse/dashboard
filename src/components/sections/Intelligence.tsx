"use client";

import { Reveal } from "@/components/Reveal";

const capabilities = [
  {
    label: "Signal evaluation",
    desc: "AI classifies signal strength and confidence in real-time.",
  },
  {
    label: "Risk gating",
    desc: "Execution paths are constrained by learned risk boundaries.",
  },
  {
    label: "Action selection",
    desc: "Strategy routing is computed, not configured.",
  },
  {
    label: "Zero human latency",
    desc: "No approval queue. No notification. The agent acts.",
  },
];

export function Intelligence() {
  return (
    <section className="relative py-32 md:py-44 px-6 md:px-12 lg:px-20">
      <div className="max-w-4xl mx-auto">
        <Reveal>
          <span className="text-xs tracking-[0.5em] uppercase text-amber-700 mb-6 block">
            05 — Intelligence Layer
          </span>
        </Reveal>

        <Reveal delay={100}>
          <h2 className="serif text-3xl md:text-4xl lg:text-5xl font-normal text-neutral-200 leading-tight mb-8">
            Not copilots.
            <br />
            <span className="italic text-amber-400">Operators.</span>
          </h2>
        </Reveal>

        <Reveal delay={200}>
          <p className="text-neutral-500 text-sm md:text-base leading-relaxed max-w-2xl mb-12 font-light">
            The AI in Percolypse is not advisory. It does not generate
            suggestions for humans to approve. It is embedded in the execution
            path — signal evaluation, risk gating, and action selection happen
            inside the loop, not alongside it.
          </p>
        </Reveal>

        <div className="grid sm:grid-cols-2 gap-6">
          {capabilities.map((item, i) => (
            <Reveal key={i} delay={300 + i * 100}>
              <div className="flex gap-4 p-5 border-l border-amber-800/30">
                <div>
                  <h4 className="text-sm text-amber-400/80 mb-2">
                    {item.label}
                  </h4>
                  <p className="text-neutral-600 text-xs leading-relaxed font-light">
                    {item.desc}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
