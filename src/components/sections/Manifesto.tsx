"use client";

import { Reveal } from "@/components/Reveal";

const lines = [
  {
    text: "Most systems observe the chain.",
    highlight: "Percolypse reacts to it.",
    size: "text-2xl md:text-4xl",
    color: "text-neutral-200",
  },
  {
    text: "Signals aren\u2019t visualized. They\u2019re resolved.",
    size: "text-xl md:text-3xl",
    color: "text-neutral-400",
  },
  {
    text: "No pipelines. Just flow.",
    size: "text-xl md:text-3xl",
    color: "text-neutral-400",
  },
  {
    text: "Not copilots. Operators.",
    size: "text-xl md:text-3xl",
    color: "text-neutral-400",
  },
  {
    text: "Percolator was an experiment. Percolypse is the continuation.",
    size: "text-lg md:text-xl",
    color: "text-amber-600/80",
  },
];

export function Manifesto() {
  return (
    <section
      id="manifesto"
      className="relative py-32 md:py-44 overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #07080c, #0d0e14, #07080c)",
      }}
    >
      {/* Ambient glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(200,145,58,0.04) 0%, transparent 50%)",
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto px-6 md:px-12 lg:px-20">
        <Reveal>
          <span className="text-xs tracking-[0.5em] uppercase text-amber-700 mb-12 block text-center">
            06 — Manifesto
          </span>
        </Reveal>

        <div className="space-y-8 md:space-y-12">
          {lines.map((line, i) => (
            <Reveal key={i} delay={i * 150}>
              <p
                className={`serif text-center leading-relaxed ${line.size} ${line.color}`}
              >
                {line.highlight ? (
                  <>
                    {line.text}{" "}
                    <span className="italic text-amber-400">
                      {line.highlight}
                    </span>
                  </>
                ) : (
                  line.text
                )}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
