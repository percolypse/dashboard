"use client";

import { Reveal } from "@/components/Reveal";

export function Thesis() {
  return (
    <section id="thesis" className="relative py-32 md:py-44 px-6 md:px-12 lg:px-20">
      <div className="max-w-4xl mx-auto">
        <Reveal>
          <span className="text-xs tracking-[0.5em] uppercase text-amber-700 mb-6 block">
            01 — Thesis
          </span>
        </Reveal>

        <Reveal delay={100}>
          <h2 className="serif text-3xl md:text-5xl lg:text-6xl font-normal text-neutral-200 leading-tight mb-12">
            Most systems observe the chain.
            <br />
            <span className="italic text-amber-400">
              Percolypse reacts to it.
            </span>
          </h2>
        </Reveal>

        <Reveal delay={200}>
          <div className="grid md:grid-cols-2 gap-12 md:gap-16">
            <div>
              <p className="text-neutral-500 text-sm leading-relaxed mb-6 font-light">
                The standard approach to on-chain intelligence is passive.
                Ingest data. Build dashboards. Generate alerts. Then wait for a
                human to decide.
              </p>
              <p className="text-neutral-500 text-sm leading-relaxed font-light">
                That latency is the vulnerability. The gap between insight and
                execution is where alpha decays, where opportunity collapses,
                where the edge evaporates.
              </p>
            </div>
            <div>
              <p className="text-neutral-400 text-sm leading-relaxed mb-6">
                Percolypse treats execution as a first-class primitive — not the
                end of a pipeline, but the natural consequence of signal
                extraction.
              </p>
              <p className="text-amber-600/80 text-sm leading-relaxed">
                When signal extraction becomes cheap and execution becomes
                programmable, the only edge left is who acts first. Percolypse
                removes that question entirely.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
