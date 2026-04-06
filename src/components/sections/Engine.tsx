"use client";

import { Reveal } from "@/components/Reveal";
import { PipelineNode } from "@/components/PipelineNode";

export function Engine() {
  return (
    <section
      id="engine"
      className="relative py-32 md:py-44 px-6 md:px-12 lg:px-20 grid-bg overflow-hidden"
    >
      <div className="max-w-5xl mx-auto">
        <Reveal>
          <span className="text-xs tracking-[0.5em] uppercase text-amber-700 mb-6 block">
            02 — Engine
          </span>
        </Reveal>

        <Reveal delay={100}>
          <h2 className="serif text-3xl md:text-4xl lg:text-5xl font-normal text-neutral-200 leading-tight mb-20">
            One continuous loop.
            <span className="text-amber-500/60 ml-2">No seams.</span>
          </h2>
        </Reveal>

        {/* Pipeline visualization */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 md:gap-0">
          <PipelineNode
            label="Ingest"
            desc="Continuous on-chain state consumption. Every block. Every event."
            index={0}
          />
          <div className="hidden md:block flex-1 max-w-32 pipeline-line" />
          <div className="md:hidden pipeline-line-v" />

          <PipelineNode
            label="Extract"
            desc="Signal detection across liquidity, order flow, and token lifecycle."
            index={1}
          />
          <div className="hidden md:block flex-1 max-w-32 pipeline-line" />
          <div className="md:hidden pipeline-line-v" />

          <PipelineNode
            label="Route"
            desc="Decision paths computed. Execution strategy determined."
            index={2}
          />
          <div className="hidden md:block flex-1 max-w-32 pipeline-line" />
          <div className="md:hidden pipeline-line-v" />

          <PipelineNode
            label="Execute"
            desc="On-chain action. Autonomous. Deterministic. No human gate."
            index={3}
          />
        </div>

        {/* Loop indicator */}
        <Reveal delay={600}>
          <div className="mt-16 flex justify-center">
            <div className="flex items-center gap-3 px-6 py-3 border border-amber-800/20 rounded-full">
              <div
                className="w-1.5 h-1.5 rounded-full bg-amber-500"
                style={{ animation: "glow-pulse 1.5s ease infinite" }}
              />
              <span className="text-[11px] tracking-[0.4em] uppercase text-amber-600/70">
                Loop is continuous — cycle never terminates
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
