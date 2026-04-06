"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";

// ─── Sidebar structure ────────────────────────────────────────────────────────

const NAV = [
  {
    group: "Getting Started",
    items: [
      { id: "overview", label: "Overview" },
      { id: "quickstart", label: "Quick Start" },
      { id: "architecture", label: "Architecture" },
    ],
  },
  {
    group: "Core Concepts",
    items: [
      { id: "the-loop", label: "The Loop" },
      { id: "signal-types", label: "Signal Types" },
      { id: "execution-engine", label: "Execution Engine" },
    ],
  },
  {
    group: "Configuration",
    items: [
      { id: "cli-flags", label: "CLI Flags" },
      { id: "config-file", label: "Config File" },
      { id: "environment", label: "Environment Variables" },
    ],
  },
  {
    group: "Domains",
    items: [
      { id: "liquidity-shifts", label: "Liquidity Shifts" },
      { id: "orderbook-imbalances", label: "Orderbook Imbalances" },
      { id: "token-lifecycle", label: "Token Lifecycle Events" },
    ],
  },
  {
    group: "Intelligence Layer",
    items: [
      { id: "signal-evaluation", label: "Signal Evaluation" },
      { id: "risk-gating", label: "Risk Gating" },
      { id: "action-selection", label: "Action Selection" },
    ],
  },
  {
    group: "API Reference",
    items: [
      { id: "webhooks", label: "Webhooks" },
      { id: "rest-api", label: "REST API" },
    ],
  },
];

// ─── Primitives ───────────────────────────────────────────────────────────────

function SectionLabel({ n, text }: { n: string; text: string }) {
  return (
    <div className="flex items-center gap-3 mb-6">
      <span className="text-[10px] tracking-[0.4em] uppercase text-amber-700 font-mono">
        {n}
      </span>
      <div className="flex-1 h-px bg-amber-900/20" />
    </div>
  );
}

function H2({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="serif text-2xl md:text-3xl font-normal text-neutral-200 leading-tight mb-5">
      {children}
    </h2>
  );
}

function H3({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="text-base text-amber-400/80 font-mono mb-3 mt-8 tracking-wide">
      {children}
    </h3>
  );
}

function P({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-neutral-500 text-sm leading-relaxed mb-4 font-light">
      {children}
    </p>
  );
}

function Lead({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-neutral-400 text-sm md:text-base leading-relaxed mb-6">
      {children}
    </p>
  );
}

function CodeBlock({
  lines,
  title,
}: {
  lines: { text: string; color?: string }[];
  title?: string;
}) {
  return (
    <div className="border border-neutral-800 rounded-sm overflow-hidden mb-6">
      {title && (
        <div className="flex items-center gap-1.5 px-4 py-2 border-b border-neutral-800/80 bg-neutral-900/40">
          <div className="w-1.5 h-1.5 rounded-full bg-amber-700/60" />
          <div className="w-1.5 h-1.5 rounded-full bg-neutral-700" />
          <div className="w-1.5 h-1.5 rounded-full bg-neutral-700" />
          <span className="ml-2 text-[9px] text-neutral-600 tracking-widest">
            {title}
          </span>
        </div>
      )}
      <div
        className="px-5 py-4 space-y-0.5 text-[11px] leading-relaxed overflow-x-auto"
        style={{ background: "rgba(4,5,8,0.8)" }}
      >
        {lines.map((l, i) => (
          <div
            key={i}
            className={`font-mono whitespace-pre ${l.color ?? "text-neutral-500"}`}
          >
            {l.text}
          </div>
        ))}
      </div>
    </div>
  );
}

function InlineCode({ children }: { children: React.ReactNode }) {
  return (
    <code className="font-mono text-amber-400/80 bg-amber-950/20 border border-amber-900/30 px-1.5 py-0.5 rounded-sm text-[11px]">
      {children}
    </code>
  );
}

function Table({
  headers,
  rows,
}: {
  headers: string[];
  rows: string[][];
}) {
  return (
    <div className="overflow-x-auto mb-6">
      <table className="w-full text-[11px] border-collapse">
        <thead>
          <tr className="border-b border-neutral-800">
            {headers.map((h) => (
              <th
                key={h}
                className="text-left px-3 py-2 text-[9px] tracking-widest uppercase text-neutral-600 font-normal"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr
              key={i}
              className="border-b border-neutral-800/40 hover:bg-neutral-900/20 transition-colors"
            >
              {row.map((cell, j) => (
                <td key={j} className="px-3 py-2.5 text-neutral-500 align-top">
                  {j === 0 ? (
                    <InlineCode>{cell}</InlineCode>
                  ) : (
                    cell
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function CalloutBox({
  kind = "note",
  children,
}: {
  kind?: "note" | "warning" | "tip";
  children: React.ReactNode;
}) {
  const map = {
    note: {
      border: "border-amber-800/40",
      bg: "bg-amber-950/10",
      label: "note",
      cls: "text-amber-500",
    },
    warning: {
      border: "border-red-800/40",
      bg: "bg-red-950/10",
      label: "warning",
      cls: "text-red-400",
    },
    tip: {
      border: "border-emerald-800/40",
      bg: "bg-emerald-950/10",
      label: "tip",
      cls: "text-emerald-400",
    },
  };
  const { border, bg, label, cls } = map[kind];
  return (
    <div className={`border-l-2 ${border} ${bg} pl-4 pr-3 py-3 mb-5`}>
      <span className={`text-[9px] tracking-widest uppercase ${cls} block mb-1.5`}>
        {label}
      </span>
      <p className="text-neutral-500 text-xs leading-relaxed">{children}</p>
    </div>
  );
}

function Divider() {
  return <div className="h-px bg-neutral-800/50 my-10" />;
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function DocsPage() {
  const [active, setActive] = useState("overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    const allIds = NAV.flatMap((g) => g.items.map((i) => i.id));
    const els = allIds
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];

    observerRef.current = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) setActive(visible[0].target.id);
      },
      { rootMargin: "-20% 0px -60% 0px", threshold: 0 }
    );

    els.forEach((el) => observerRef.current!.observe(el));
    return () => observerRef.current?.disconnect();
  }, []);

  function scrollTo(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setSidebarOpen(false);
  }

  return (
    <div className="min-h-screen bg-[#07080c] text-white font-mono">
      <div className="grain" />

      {/* ── Top bar ─────────────────────────────────────────────── */}
      <header
        className="sticky top-0 z-50 flex items-center justify-between px-5 py-3 border-b border-neutral-800/80"
        style={{ background: "rgba(7,8,12,0.96)", backdropFilter: "blur(20px)" }}
      >
        <div className="flex items-center gap-3">
          <Link href="/" className="flex items-center gap-2 group">
            <Image
              src="/logo.png"
              alt="Percolypse"
              width={20}
              height={20}
              className="opacity-90"
              style={{ filter: "drop-shadow(0 0 5px rgba(200,145,58,0.5))" }}
            />
            <span className="text-xs tracking-[0.3em] uppercase text-neutral-400 group-hover:text-neutral-200 transition-colors">
              Percolypse
            </span>
          </Link>
          <span className="text-neutral-700">/</span>
          <span className="text-xs tracking-[0.25em] uppercase text-amber-500/80">
            docs
          </span>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/run"
            className="hidden sm:block text-[10px] tracking-widest uppercase border border-amber-700/40 px-3 py-1.5 text-amber-400 hover:bg-amber-500/10 transition-all duration-300"
          >
            Run →
          </Link>
          {/* Mobile sidebar toggle */}
          <button
            onClick={() => setSidebarOpen((o) => !o)}
            className="lg:hidden text-[10px] tracking-widest uppercase border border-neutral-700 px-3 py-1.5 text-neutral-500 hover:text-neutral-300 transition-colors"
          >
            {sidebarOpen ? "close" : "menu"}
          </button>
        </div>
      </header>

      <div className="flex relative">
        {/* ── Sidebar ─────────────────────────────────────────────── */}
        <aside
          className={`
            fixed lg:sticky top-[49px] z-40 h-[calc(100vh-49px)] w-64 shrink-0
            border-r border-neutral-800/60 overflow-y-auto
            transition-transform duration-300
            ${sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
          `}
          style={{ background: "rgba(7,8,12,0.97)" }}
        >
          <nav className="px-4 py-6 space-y-6">
            {NAV.map((group) => (
              <div key={group.group}>
                <span className="text-[9px] tracking-[0.4em] uppercase text-neutral-700 block mb-2 px-2">
                  {group.group}
                </span>
                <ul className="space-y-0.5">
                  {group.items.map((item) => (
                    <li key={item.id}>
                      <button
                        onClick={() => scrollTo(item.id)}
                        className={`w-full text-left px-2 py-1.5 text-xs tracking-wide rounded-sm transition-all duration-200 ${
                          active === item.id
                            ? "text-amber-400 bg-amber-950/30 border-l border-amber-700/50 pl-3"
                            : "text-neutral-600 hover:text-neutral-300 hover:bg-neutral-900/40"
                        }`}
                      >
                        {item.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div className="pt-4 border-t border-neutral-800/50">
              <Link
                href="https://github.com"
                className="flex items-center gap-2 px-2 py-1.5 text-xs text-neutral-700 hover:text-neutral-400 transition-colors"
              >
                <span>GitHub ↗</span>
              </Link>
              <Link
                href="/run"
                className="flex items-center gap-2 px-2 py-1.5 text-xs text-neutral-700 hover:text-amber-500 transition-colors"
              >
                <span>Open Dashboard →</span>
              </Link>
            </div>
          </nav>
        </aside>

        {/* Sidebar backdrop (mobile) */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 z-30 lg:hidden bg-black/60"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* ── Content ─────────────────────────────────────────────── */}
        <main className="flex-1 min-w-0 px-6 md:px-12 lg:px-16 py-12 max-w-3xl mx-auto lg:mx-0">

          {/* ── Overview ── */}
          <section id="overview" className="scroll-mt-20 mb-16">
            <SectionLabel n="01" text="Getting Started" />
            <H2>What is Percolypse?</H2>
            <Lead>
              Percolypse is an autonomous on-chain execution engine. It
              continuously ingests live blockchain state, extracts actionable
              signals, and resolves execution — without human intervention.
            </Lead>
            <P>
              Built as a fork of{" "}
              <InlineCode>percolator-cli</InlineCode>, Percolypse advances
              beyond passive monitoring. Where Percolator collected and
              surfaced data, Percolypse acts on it. The gap between signal and
              execution is closed entirely.
            </P>
            <P>
              The core thesis: in on-chain markets, the edge belongs to whoever
              acts first. Percolypse removes the human from that decision path.
            </P>

            <div className="grid sm:grid-cols-3 gap-3 mt-8">
              {[
                { label: "State", desc: "Live on-chain data across 5+ chains, ingested every block." },
                { label: "Signal", desc: "Pattern detection across liquidity, order flow, and lifecycle events." },
                { label: "Action", desc: "Deterministic execution. No approval queue. No human gate." },
              ].map(({ label, desc }) => (
                <div
                  key={label}
                  className="border border-neutral-800/70 hover:border-amber-800/40 p-4 transition-colors duration-300"
                  style={{ background: "rgba(255,255,255,0.01)" }}
                >
                  <div className="text-amber-500 text-sm mb-2 font-mono">{label}</div>
                  <p className="text-neutral-600 text-xs leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </section>

          <Divider />

          {/* ── Quick Start ── */}
          <section id="quickstart" className="scroll-mt-20 mb-16">
            <H2>Quick Start</H2>
            <P>
              Get Percolypse running in autonomous mode in under 5 minutes.
            </P>

            <H3>1. Install</H3>
            <CodeBlock
              title="terminal"
              lines={[
                { text: "# Install globally", color: "text-neutral-600" },
                { text: "npm install -g percolypse", color: "text-neutral-400" },
                { text: "", color: "" },
                { text: "# Or run without installing", color: "text-neutral-600" },
                { text: "npx percolypse --version", color: "text-neutral-400" },
              ]}
            />

            <H3>2. Configure RPC endpoints</H3>
            <CodeBlock
              title=".env"
              lines={[
                { text: "PERCOLYPSE_RPC_ETHEREUM=https://...", color: "text-amber-600/70" },
                { text: "PERCOLYPSE_RPC_ARBITRUM=https://...", color: "text-amber-600/70" },
                { text: "PERCOLYPSE_RPC_BASE=https://...", color: "text-amber-600/70" },
                { text: "PERCOLYPSE_EXECUTION_KEY=0x...", color: "text-amber-500/80" },
                { text: "PERCOLYPSE_MODE=autonomous", color: "text-amber-500/80" },
              ]}
            />

            <H3>3. Run</H3>
            <CodeBlock
              title="terminal"
              lines={[
                { text: "$ percolypse --mode=autonomous --network=multi", color: "text-neutral-400" },
                { text: "", color: "" },
                { text: "[runtime] initializing engine v2.4.1", color: "text-neutral-600" },
                { text: "[network] ethereum ✓ | arbitrum ✓ | base ✓", color: "text-sky-500/70" },
                { text: "[engine] signal processor online", color: "text-neutral-500" },
                { text: "[engine] execution router armed", color: "text-neutral-500" },
                { text: "[watch] monitoring 47 protocols across 5 chains", color: "text-violet-400/70" },
                { text: "[status] autonomous loop active. no human in loop.", color: "text-emerald-500/70" },
              ]}
            />

            <CalloutBox kind="tip">
              Use the <InlineCode>--dry-run</InlineCode> flag to simulate
              execution without submitting transactions. Signals are evaluated
              and actions are computed but never broadcast.
            </CalloutBox>
          </section>

          <Divider />

          {/* ── Architecture ── */}
          <section id="architecture" className="scroll-mt-20 mb-16">
            <H2>Architecture</H2>
            <P>
              Percolypse is structured as a single continuous loop with four
              stages. There are no queues, no handoffs, and no human
              checkpoints between ingestion and execution.
            </P>

            <div className="border border-neutral-800/60 p-6 mb-6" style={{ background: "rgba(4,5,8,0.6)" }}>
              <div className="flex flex-col gap-0 text-[11px]">
                {[
                  { stage: "INGEST", desc: "Block-by-block state consumption. Events, logs, storage diffs.", color: "text-amber-700" },
                  { stage: "EXTRACT", desc: "Signal detection. Pattern matching across liquidity, flow, and lifecycle.", color: "text-amber-600" },
                  { stage: "ROUTE", desc: "Decision tree traversal. Execution strategy computed by the intelligence layer.", color: "text-amber-500" },
                  { stage: "EXECUTE", desc: "On-chain action. Transaction constructed, signed, and broadcast.", color: "text-amber-400" },
                ].map((s, i) => (
                  <div key={s.stage}>
                    <div className="flex items-start gap-4 py-3">
                      <span className={`font-mono w-16 shrink-0 ${s.color}`}>{s.stage}</span>
                      <span className="text-neutral-600">{s.desc}</span>
                    </div>
                    {i < 3 && (
                      <div className="ml-6 w-px h-4 bg-amber-900/40" />
                    )}
                  </div>
                ))}
                <div className="mt-3 pt-3 border-t border-neutral-800/40 flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-amber-500" style={{ animation: "glow-pulse 1.5s ease infinite" }} />
                  <span className="text-[9px] tracking-[0.4em] uppercase text-amber-700">
                    loop repeats — cycle never terminates
                  </span>
                </div>
              </div>
            </div>

            <P>
              Each stage runs in the same process, sharing in-memory state.
              There is no network hop between signal extraction and execution
              routing. The full cycle — from block ingestion to transaction
              broadcast — targets a sub-3-second round trip.
            </P>
          </section>

          <Divider />

          {/* ── The Loop ── */}
          <section id="the-loop" className="scroll-mt-20 mb-16">
            <SectionLabel n="02" text="Core Concepts" />
            <H2>The Loop</H2>
            <P>
              The loop is the fundamental unit of Percolypse. It is not a
              scheduler, not a cron job, not a reactive pipeline. It is a
              single process that runs continuously and never waits for
              external input.
            </P>
            <P>
              The loop binds directly to RPC event streams. Each new block
              triggers a synchronous pass through all four stages. If no
              actionable signal is extracted, the loop discards the block and
              moves to the next. If a signal is extracted and passes risk
              gating, execution is triggered inline.
            </P>

            <CodeBlock
              title="percolypse.loop — pseudocode"
              lines={[
                { text: "loop {", color: "text-neutral-400" },
                { text: "  block = await rpc.nextBlock()", color: "text-neutral-500" },
                { text: "  signals = extract(block.state)", color: "text-amber-600/70" },
                { text: "", color: "" },
                { text: "  for signal in signals {", color: "text-neutral-500" },
                { text: "    if signal.magnitude < threshold { continue }", color: "text-neutral-600" },
                { text: "    if !riskGate.passes(signal)  { continue }", color: "text-neutral-600" },
                { text: "", color: "" },
                { text: "    action = router.resolve(signal)", color: "text-amber-500/80" },
                { text: "    tx    = builder.construct(action)", color: "text-amber-400/80" },
                { text: "    await executor.broadcast(tx)", color: "text-amber-300/80" },
                { text: "  }", color: "text-neutral-500" },
                { text: "}", color: "text-neutral-400" },
              ]}
            />

            <CalloutBox kind="note">
              The loop is single-threaded per chain. Multi-chain deployments
              run one loop process per network, coordinated by a shared
              state store.
            </CalloutBox>
          </section>

          <Divider />

          {/* ── Signal Types ── */}
          <section id="signal-types" className="scroll-mt-20 mb-16">
            <H2>Signal Types</H2>
            <P>
              Percolypse natively classifies eight signal types. Each type maps
              to a distinct on-chain pattern and triggers a corresponding class
              of execution actions.
            </P>

            <div className="space-y-2 mb-6">
              {[
                { code: "LIQUIDITY_SHIFT", label: "Liquidity Shift", desc: "Pool TVL migration exceeding configurable threshold. Triggers LP rebalancing or position exit.", color: "text-amber-400" },
                { code: "ARB_WINDOW", label: "Arbitrage Window", desc: "Price divergence across DEX venues within a single block. Triggers cross-venue arb route.", color: "text-emerald-400" },
                { code: "MEV_DETECTED", label: "MEV Detected", desc: "Sandwich opportunity or backrun vector identified in the mempool. Triggers priority execution.", color: "text-red-400" },
                { code: "PRICE_DEVIATION", label: "Price Deviation", desc: "Asset price deviates from TWAP beyond sigma threshold. Triggers delta hedge or oracle update.", color: "text-orange-400" },
                { code: "GAS_SPIKE", label: "Gas Spike", desc: "Base fee exceeds strategy cost ceiling. Triggers position hold or deferred execution.", color: "text-yellow-500" },
                { code: "BRIDGE_FINALIZED", label: "Bridge Finalized", desc: "Cross-chain bridge message confirmed. Triggers downstream action on destination chain.", color: "text-sky-400" },
                { code: "POOL_IMBALANCE", label: "Pool Imbalance", desc: "Reserve ratio drift detected in AMM pool. Triggers rebalancing or concentrated LP adjustment.", color: "text-violet-400" },
                { code: "ORACLE_LAG", label: "Oracle Lag", desc: "On-chain oracle price diverges from aggregated off-chain feed. Triggers liquidation check.", color: "text-rose-400" },
              ].map((s) => (
                <div
                  key={s.code}
                  className="flex gap-4 border border-neutral-800/60 px-4 py-3 hover:border-neutral-700/60 transition-colors"
                  style={{ background: "rgba(7,8,12,0.6)" }}
                >
                  <div className="shrink-0 w-32">
                    <span className={`text-[10px] font-mono ${s.color}`}>{s.code}</span>
                  </div>
                  <div>
                    <div className="text-xs text-neutral-300 mb-1">{s.label}</div>
                    <div className="text-[11px] text-neutral-600 leading-relaxed">{s.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <Divider />

          {/* ── Execution Engine ── */}
          <section id="execution-engine" className="scroll-mt-20 mb-16">
            <H2>Execution Engine</H2>
            <P>
              The execution engine receives a resolved action from the router
              and is responsible for constructing, simulating, signing, and
              broadcasting the transaction.
            </P>

            <H3>Transaction lifecycle</H3>
            <div className="space-y-1 mb-6 text-xs">
              {[
                ["construct", "Action is converted to calldata. ABI encoding, multicall wrapping applied."],
                ["simulate", "Transaction is dry-run against a fork of current state. Revert check."],
                ["sign", "Calldata signed with configured execution key. EIP-1559 fee estimation applied."],
                ["broadcast", "Transaction submitted to mempool. Priority fee adjusted per gas signal."],
                ["confirm", "Receipt watched. On revert, signal is marked REJECTED and logged."],
              ].map(([step, desc]) => (
                <div key={step} className="flex gap-3 py-2 border-b border-neutral-800/30 last:border-0">
                  <span className="text-amber-700 font-mono w-20 shrink-0">{step}</span>
                  <span className="text-neutral-600">{desc}</span>
                </div>
              ))}
            </div>

            <CalloutBox kind="warning">
              Simulation failures are non-fatal. The engine logs the revert
              reason and continues the loop. A revert rate above{" "}
              <InlineCode>RISK_REVERT_THRESHOLD</InlineCode> will trigger
              automatic circuit-breaker activation.
            </CalloutBox>
          </section>

          <Divider />

          {/* ── CLI Flags ── */}
          <section id="cli-flags" className="scroll-mt-20 mb-16">
            <SectionLabel n="03" text="Configuration" />
            <H2>CLI Flags</H2>

            <Table
              headers={["Flag", "Default", "Description"]}
              rows={[
                ["--mode", "autonomous", "Execution mode. Options: autonomous, monitor, dry-run."],
                ["--network", "ethereum", "Target network. Use multi for multi-chain mode."],
                ["--threshold", "30", "Minimum signal magnitude (0–100) to trigger pipeline."],
                ["--max-gas", "0.05", "Maximum gas spend per transaction in ETH."],
                ["--risk-level", "medium", "Risk gating profile. Options: conservative, medium, aggressive."],
                ["--log-level", "info", "Log verbosity. Options: silent, info, verbose, debug."],
                ["--dry-run", "false", "Simulate execution without broadcasting transactions."],
                ["--dashboard", "false", "Launch the web dashboard alongside the runtime."],
              ]}
            />

            <CodeBlock
              title="terminal"
              lines={[
                { text: "# Multi-chain autonomous mode, medium risk", color: "text-neutral-600" },
                { text: "$ percolypse \\", color: "text-neutral-400" },
                { text: "    --mode=autonomous \\", color: "text-amber-600/70" },
                { text: "    --network=multi \\", color: "text-amber-600/70" },
                { text: "    --threshold=40 \\", color: "text-amber-600/70" },
                { text: "    --risk-level=medium \\", color: "text-amber-600/70" },
                { text: "    --dashboard", color: "text-amber-600/70" },
              ]}
            />
          </section>

          <Divider />

          {/* ── Config File ── */}
          <section id="config-file" className="scroll-mt-20 mb-16">
            <H2>Config File</H2>
            <P>
              All CLI flags can be set in{" "}
              <InlineCode>percolypse.config.json</InlineCode> at the project
              root. File-based config is merged with CLI flags — CLI takes
              precedence.
            </P>

            <CodeBlock
              title="percolypse.config.json"
              lines={[
                { text: "{", color: "text-neutral-500" },
                { text: '  "mode": "autonomous",', color: "text-amber-600/70" },
                { text: '  "network": ["ethereum", "arbitrum", "base"],', color: "text-amber-600/70" },
                { text: '  "threshold": 35,', color: "text-amber-500/80" },
                { text: '  "maxGasEth": 0.04,', color: "text-amber-500/80" },
                { text: '  "riskLevel": "medium",', color: "text-amber-500/80" },
                { text: '  "signals": {', color: "text-neutral-500" },
                { text: '    "enabled": ["LIQUIDITY_SHIFT", "ARB_WINDOW", "ORACLE_LAG"],', color: "text-amber-600/60" },
                { text: '    "disabled": ["GAS_SPIKE"]', color: "text-neutral-600" },
                { text: '  },', color: "text-neutral-500" },
                { text: '  "domains": {', color: "text-neutral-500" },
                { text: '    "protocols": ["uniswap-v4", "aave-v3", "morpho"]', color: "text-amber-600/60" },
                { text: '  }', color: "text-neutral-500" },
                { text: "}", color: "text-neutral-500" },
              ]}
            />
          </section>

          <Divider />

          {/* ── Environment Variables ── */}
          <section id="environment" className="scroll-mt-20 mb-16">
            <H2>Environment Variables</H2>

            <Table
              headers={["Variable", "Required", "Description"]}
              rows={[
                ["PERCOLYPSE_RPC_ETHEREUM", "yes*", "Ethereum mainnet RPC endpoint."],
                ["PERCOLYPSE_RPC_ARBITRUM", "yes*", "Arbitrum One RPC endpoint."],
                ["PERCOLYPSE_RPC_BASE", "yes*", "Base mainnet RPC endpoint."],
                ["PERCOLYPSE_RPC_OPTIMISM", "yes*", "Optimism mainnet RPC endpoint."],
                ["PERCOLYPSE_RPC_POLYGON", "yes*", "Polygon PoS RPC endpoint."],
                ["PERCOLYPSE_EXECUTION_KEY", "yes", "Private key used to sign and broadcast transactions."],
                ["PERCOLYPSE_MODE", "no", "Overrides --mode CLI flag."],
                ["PERCOLYPSE_WEBHOOK_URL", "no", "POST target for execution event notifications."],
              ]}
            />

            <CalloutBox kind="warning">
              <InlineCode>PERCOLYPSE_EXECUTION_KEY</InlineCode> grants full
              signing authority. Never commit this value. Use a dedicated
              execution wallet with scoped fund limits.
            </CalloutBox>
          </section>

          <Divider />

          {/* ── Liquidity Shifts ── */}
          <section id="liquidity-shifts" className="scroll-mt-20 mb-16">
            <SectionLabel n="04" text="Domains" />
            <H2>Liquidity Shifts</H2>
            <Lead>
              The <InlineCode>LIQUIDITY_SHIFT</InlineCode> signal fires when
              Percolypse detects meaningful TVL migration across AMM pools or
              lending protocol vaults.
            </Lead>
            <P>
              Percolypse monitors reserve ratios, deposit/withdrawal event
              patterns, and cross-protocol TVL deltas in real time. A shift is
              classified when the 5-block rolling delta exceeds the configured
              magnitude threshold.
            </P>

            <H3>Triggerable actions</H3>
            <div className="space-y-1 mb-5 text-xs">
              {[
                "Rebalance LP position (Uniswap v4, Balancer, Curve)",
                "Exit and re-enter range on concentrated liquidity pool",
                "Migrate liquidity to higher-yield protocol",
                "Harvest pending fees before migration window closes",
              ].map((a) => (
                <div key={a} className="flex gap-2 py-1.5 text-neutral-500">
                  <span className="text-amber-700 shrink-0">→</span> {a}
                </div>
              ))}
            </div>

            <CodeBlock
              title="percolypse.config.json — liquidity domain"
              lines={[
                { text: '"domains": {', color: "text-neutral-500" },
                { text: '  "liquidity": {', color: "text-neutral-500" },
                { text: '    "protocols": ["uniswap-v4", "curve", "balancer"],', color: "text-amber-600/70" },
                { text: '    "threshold": 40,', color: "text-amber-500/80" },
                { text: '    "windowBlocks": 5,', color: "text-amber-500/80" },
                { text: '    "action": "rebalance"', color: "text-amber-600/70" },
                { text: '  }', color: "text-neutral-500" },
                { text: '}', color: "text-neutral-500" },
              ]}
            />
          </section>

          <Divider />

          {/* ── Orderbook Imbalances ── */}
          <section id="orderbook-imbalances" className="scroll-mt-20 mb-16">
            <H2>Orderbook Imbalances</H2>
            <P>
              Percolypse tracks depth asymmetries, fill-rate anomalies, and
              spoofing signatures across DEX and hybrid order-book venues.
              Signal is extracted at the tick level — before the imbalance
              resolves in price.
            </P>

            <H3>Supported venues</H3>
            <div className="grid grid-cols-2 gap-2 mb-5 text-xs">
              {["Uniswap v4", "dYdX v4", "Vertex Protocol", "Hyperliquid", "Pendle AMM", "Morpho Markets"].map(
                (v) => (
                  <div
                    key={v}
                    className="border border-neutral-800/60 px-3 py-2 text-neutral-600 hover:text-neutral-400 transition-colors"
                  >
                    {v}
                  </div>
                )
              )}
            </div>

            <CalloutBox kind="note">
              Orderbook signal extraction requires a WebSocket-capable RPC
              endpoint. HTTP polling will degrade signal quality and latency.
            </CalloutBox>
          </section>

          <Divider />

          {/* ── Token Lifecycle ── */}
          <section id="token-lifecycle" className="scroll-mt-20 mb-16">
            <H2>Token Lifecycle Events</H2>
            <P>
              Structural token events — launches, vesting unlocks, governance
              transitions, protocol migrations — shift token dynamics before
              market consensus forms. Percolypse identifies these events at
              contract level and executes ahead of the crowd.
            </P>

            <Table
              headers={["Event", "Code", "Trigger condition"]}
              rows={[
                ["Token launch", "TKN_LAUNCH", "New ERC-20 deployment with initial liquidity provision detected."],
                ["Vesting unlock", "TKN_VEST", "Cliff or linear vesting schedule reaches unlock epoch."],
                ["Governance transition", "TKN_GOV", "Timelock queue execution or multisig confirmation detected."],
                ["Protocol migration", "TKN_MIG", "Proxy upgrade or migration contract interaction logged."],
              ]}
            />
          </section>

          <Divider />

          {/* ── Signal Evaluation ── */}
          <section id="signal-evaluation" className="scroll-mt-20 mb-16">
            <SectionLabel n="05" text="Intelligence Layer" />
            <H2>Signal Evaluation</H2>
            <P>
              The intelligence layer sits between signal extraction and the
              execution router. It is not advisory — it is inline. Every
              candidate signal passes through evaluation before a routing
              decision is made.
            </P>
            <P>
              Evaluation produces a confidence score (0–1) and a magnitude
              score (0–100). Signals below the configured threshold are
              discarded before reaching the router. Signals above the threshold
              proceed to risk gating.
            </P>

            <CodeBlock
              title="signal evaluation output"
              lines={[
                { text: "{", color: "text-neutral-500" },
                { text: '  "kind": "LIQUIDITY_SHIFT",', color: "text-amber-600/70" },
                { text: '  "magnitude": 72,', color: "text-amber-500/80" },
                { text: '  "confidence": 0.91,', color: "text-emerald-400/70" },
                { text: '  "chain": "arbitrum",', color: "text-neutral-500" },
                { text: '  "protocol": "uniswap-v4",', color: "text-neutral-500" },
                { text: '  "address": "0x1a2b...f9e0",', color: "text-neutral-600" },
                { text: '  "decision": "ROUTE"', color: "text-amber-400/80" },
                { text: "}", color: "text-neutral-500" },
              ]}
            />
          </section>

          <Divider />

          {/* ── Risk Gating ── */}
          <section id="risk-gating" className="scroll-mt-20 mb-16">
            <H2>Risk Gating</H2>
            <P>
              Risk gating is the final checkpoint before execution. It enforces
              pre-configured boundaries around gas cost, position size, daily
              exposure, and revert rate.
            </P>

            <Table
              headers={["Gate", "Conservative", "Medium", "Aggressive"]}
              rows={[
                ["Max gas / tx", "0.01 ETH", "0.04 ETH", "0.1 ETH"],
                ["Max position", "$5,000", "$50,000", "unlimited"],
                ["Daily exposure", "$20,000", "$200,000", "unlimited"],
                ["Revert threshold", "5%", "12%", "25%"],
                ["Circuit breaker", "3 reverts", "7 reverts", "disabled"],
              ]}
            />

            <CalloutBox kind="warning">
              The circuit breaker halts all execution when the revert threshold
              is exceeded. It resets automatically after 15 minutes. Manual
              override requires restarting the runtime with{" "}
              <InlineCode>--reset-circuit-breaker</InlineCode>.
            </CalloutBox>
          </section>

          <Divider />

          {/* ── Action Selection ── */}
          <section id="action-selection" className="scroll-mt-20 mb-16">
            <H2>Action Selection</H2>
            <P>
              The router maps evaluated signals to execution actions. Routing is
              deterministic — given the same signal state, the same action is
              always selected. There is no randomness and no model sampling in
              the critical path.
            </P>
            <P>
              Action selection considers: signal kind, magnitude, protocol
              context, current gas price, and available capital. The result is a
              fully-specified action object passed to the execution engine.
            </P>

            <CodeBlock
              title="action object"
              lines={[
                { text: "{", color: "text-neutral-500" },
                { text: '  "action": "rebalance LP position",', color: "text-amber-500/80" },
                { text: '  "protocol": "uniswap-v4",', color: "text-neutral-500" },
                { text: '  "chain": "arbitrum",', color: "text-neutral-500" },
                { text: '  "calldata": "0x...",', color: "text-neutral-600" },
                { text: '  "gasLimit": 280000,', color: "text-neutral-500" },
                { text: '  "maxFeePerGas": "12 gwei",', color: "text-neutral-500" },
                { text: '  "valueEth": 0,', color: "text-neutral-500" },
                { text: '  "simulate": true', color: "text-emerald-500/60" },
                { text: "}", color: "text-neutral-500" },
              ]}
            />
          </section>

          <Divider />

          {/* ── Webhooks ── */}
          <section id="webhooks" className="scroll-mt-20 mb-16">
            <SectionLabel n="06" text="API Reference" />
            <H2>Webhooks</H2>
            <P>
              Set <InlineCode>PERCOLYPSE_WEBHOOK_URL</InlineCode> to receive
              POST notifications for all execution events.
            </P>

            <H3>Payload shape</H3>
            <CodeBlock
              title="webhook payload (application/json)"
              lines={[
                { text: "{", color: "text-neutral-500" },
                { text: '  "event": "execution.resolved",', color: "text-amber-500/80" },
                { text: '  "timestamp": 1743950400000,', color: "text-neutral-500" },
                { text: '  "data": {', color: "text-neutral-500" },
                { text: '    "txHash": "0xabc...def",', color: "text-amber-600/70" },
                { text: '    "action": "execute arb route",', color: "text-amber-600/70" },
                { text: '    "chain": "arbitrum",', color: "text-neutral-500" },
                { text: '    "protocol": "uniswap-v4",', color: "text-neutral-500" },
                { text: '    "status": "SUCCESS",', color: "text-emerald-400/70" },
                { text: '    "valueUsd": 12480.50,', color: "text-neutral-500" },
                { text: '    "gasEth": 0.0021,', color: "text-neutral-500" },
                { text: '    "latencyMs": 843', color: "text-neutral-500" },
                { text: '  }', color: "text-neutral-500" },
                { text: "}", color: "text-neutral-500" },
              ]}
            />

            <H3>Event types</H3>
            <Table
              headers={["Event", "Fires when"]}
              rows={[
                ["execution.resolved", "Transaction confirmed on-chain (success or revert)."],
                ["signal.detected", "A signal is extracted and passes magnitude threshold."],
                ["signal.rejected", "A signal is dropped by risk gating."],
                ["circuit_breaker.triggered", "Revert threshold exceeded. Execution halted."],
                ["loop.started", "Runtime initializes and begins the loop."],
                ["loop.paused", "Runtime is manually paused or circuit-broken."],
              ]}
            />
          </section>

          <Divider />

          {/* ── REST API ── */}
          <section id="rest-api" className="scroll-mt-20 mb-16">
            <H2>REST API</H2>
            <P>
              When started with <InlineCode>--dashboard</InlineCode>, Percolypse
              exposes a local REST API on port <InlineCode>4242</InlineCode>.
            </P>

            <Table
              headers={["Method", "Endpoint", "Description"]}
              rows={[
                ["GET", "/api/status", "Runtime status, uptime, and active chain connections."],
                ["GET", "/api/signals", "Recent signal feed (last 200 entries)."],
                ["GET", "/api/pipelines", "Active and recent pipeline states."],
                ["GET", "/api/executions", "Execution log with tx hashes and outcomes."],
                ["GET", "/api/metrics", "Aggregated metrics: exec/hr, latency, success rate."],
                ["POST", "/api/pause", "Pause the execution loop (signals still ingested)."],
                ["POST", "/api/resume", "Resume a paused execution loop."],
                ["POST", "/api/reset-circuit-breaker", "Manually reset an active circuit breaker."],
              ]}
            />

            <CodeBlock
              title="terminal"
              lines={[
                { text: "# Check runtime status", color: "text-neutral-600" },
                { text: "$ curl http://localhost:4242/api/status", color: "text-neutral-400" },
                { text: "", color: "" },
                { text: '{ "status": "running", "uptime": 3720, "chains": 5 }', color: "text-amber-500/70" },
              ]}
            />

            {/* Bottom CTA */}
            <div
              className="mt-10 border border-amber-800/30 p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
              style={{ background: "linear-gradient(135deg, rgba(200,145,58,0.04), rgba(7,8,12,1))" }}
            >
              <div>
                <div className="text-sm text-neutral-300 mb-1">
                  Ready to run?
                </div>
                <div className="text-xs text-neutral-600">
                  Open the live dashboard to monitor execution in real time.
                </div>
              </div>
              <Link
                href="/run"
                className="shrink-0 px-6 py-2.5 text-xs tracking-widest uppercase border border-amber-700/40 text-amber-400 hover:bg-amber-500/10 transition-all duration-300"
              >
                Open Dashboard →
              </Link>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
