"use client";

import { SignalCanvas } from "@/components/SignalCanvas";
import { TypingText } from "@/components/TypingText";

export function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-end overflow-hidden scanline">
      {/* Signal canvas background */}
      <div className="absolute inset-0 opacity-70">
        <SignalCanvas />
      </div>

      {/* Radial glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(200,145,58,0.06) 0%, transparent 60%)",
        }}
      />

      {/* Grid bg */}
      <div className="absolute inset-0 grid-bg" />

      {/* Hero content */}
      <div className="relative z-10 px-6 md:px-12 lg:px-20 pb-20 md:pb-32 pt-40">
        <div className="max-w-5xl">
          {/* Status bar */}
          <div className="flex items-center gap-3 mb-8 md:mb-12">
            <div
              className="w-1.5 h-1.5 rounded-full bg-amber-500"
              style={{ animation: "glow-pulse 2s ease infinite" }}
            />
            <span className="text-xs tracking-[0.4em] uppercase text-amber-600/80">
              Autonomous Execution Engine
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl xl:text-8xl font-light leading-[0.95] tracking-tight mb-8">
            <span className="text-neutral-200">State to signal</span>
            <br />
            <span className="serif italic text-amber-400 amber-glow font-normal">
              to action.
            </span>
          </h1>

          {/* Sub */}
          <p className="text-neutral-500 text-sm md:text-base max-w-2xl leading-relaxed mb-12 font-light">
            Percolypse is a fork of Percolator CLI that turns live on-chain
            state into signal-triggered execution — continuously and without
            human intervention.
            <span className="text-amber-600/70 ml-1">
              The loop never breaks.
            </span>
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-4">
            <button
              className="group relative px-8 py-3 text-xs tracking-[0.3em] uppercase overflow-hidden"
              style={{
                background:
                  "linear-gradient(135deg, rgba(200,145,58,0.15), rgba(181,101,42,0.1))",
                border: "1px solid rgba(200,145,58,0.3)",
              }}
            >
              <span className="relative z-10 text-amber-300 group-hover:text-white transition-colors duration-300">
                Read the thesis
              </span>
              <div className="absolute inset-0 bg-amber-500/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
            </button>
            <button className="px-8 py-3 text-xs tracking-[0.3em] uppercase text-neutral-500 hover:text-amber-400 border border-neutral-800 hover:border-amber-700/40 transition-all duration-300">
              View architecture →
            </button>
          </div>
        </div>

        {/* Terminal snippet */}
        <div className="hidden lg:block absolute right-12 xl:right-20 bottom-32 w-96">
          <div
            className="border border-neutral-800 rounded-sm overflow-hidden"
            style={{
              background: "rgba(7,8,12,0.8)",
              backdropFilter: "blur(10px)",
            }}
          >
            <div className="flex items-center gap-1.5 px-4 py-2 border-b border-neutral-800">
              <div className="w-2 h-2 rounded-full bg-amber-700/60" />
              <div className="w-2 h-2 rounded-full bg-neutral-700" />
              <div className="w-2 h-2 rounded-full bg-neutral-700" />
              <span className="ml-2 text-[10px] text-neutral-600 tracking-widest">
                percolypse.runtime
              </span>
            </div>
            <div className="p-4 text-[11px] leading-relaxed">
              <div className="text-neutral-600">
                $ percolypse --mode=autonomous
              </div>
              <div className="text-amber-700 mt-1">
                [runtime] ingesting on-chain state...
              </div>
              <div className="text-amber-600 mt-0.5">
                [signal] liquidity shift detected
              </div>
              <div className="text-amber-500 mt-0.5">
                [engine] routing execution path
              </div>
              <div className="text-amber-400 mt-0.5 flex items-center gap-1">
                <TypingText
                  text="[exec] action resolved. no human in loop."
                  delay={2000}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom edge line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-700/30 to-transparent" />
    </section>
  );
}
