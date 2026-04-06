"use client";

import { Reveal } from "@/components/Reveal";

const domains = [
  {
    label: "Liquidity Shifts",
    code: "LIQ_SHIFT",
    desc: "Continuous monitoring of pool rebalances, TVL migration, and protocol-level liquidity events. Percolypse detects movement before it materializes in price.",
    status: "active",
  },
  {
    label: "Orderbook Imbalances",
    code: "OB_IMBAL",
    desc: "Depth asymmetries, spoofing signatures, and fill-rate anomalies across DEX and hybrid venues. Signal is extracted at the tick level.",
    status: "active",
  },
  {
    label: "Token Lifecycle Events",
    code: "TKN_LIFE",
    desc: "Launches, migrations, vesting unlocks, governance transitions. Structural events that shift token-level dynamics before consensus forms.",
    status: "active",
  },
];

export function Domains() {
  return (
    <section
      id="domains"
      className="relative py-32 md:py-44 px-6 md:px-12 lg:px-20 grid-bg"
    >
      <div className="max-w-5xl mx-auto">
        <Reveal>
          <span className="text-xs tracking-[0.5em] uppercase text-amber-700 mb-6 block">
            04 — Domains
          </span>
        </Reveal>

        <Reveal delay={100}>
          <h2 className="serif text-3xl md:text-4xl lg:text-5xl font-normal text-neutral-200 leading-tight mb-16">
            Operational environments.
          </h2>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-6">
          {domains.map((domain, i) => (
            <Reveal key={domain.code} delay={200 + i * 150}>
              <div
                className="group p-6 md:p-8 border border-neutral-800 hover:border-amber-800/40 rounded-sm transition-all duration-500 h-full"
                style={{ background: "rgba(255,255,255,0.01)" }}
              >
                <div className="flex items-center justify-between mb-6">
                  <span className="text-[10px] tracking-[0.3em] text-amber-700 font-mono">
                    {domain.code}
                  </span>
                  <div className="flex items-center gap-2">
                    <div
                      className="w-1.5 h-1.5 rounded-full bg-amber-500"
                      style={{ animation: "glow-pulse 2s ease infinite" }}
                    />
                    <span className="text-[9px] tracking-widest uppercase text-amber-700/60">
                      {domain.status}
                    </span>
                  </div>
                </div>
                <h3 className="text-lg text-neutral-300 mb-4 group-hover:text-amber-300/80 transition-colors duration-300">
                  {domain.label}
                </h3>
                <p className="text-neutral-600 text-xs leading-relaxed font-light">
                  {domain.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
