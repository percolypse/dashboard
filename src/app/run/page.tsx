"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";

// ─── Types ────────────────────────────────────────────────────────────────────

type SignalKind =
  | "LIQUIDITY_SHIFT"
  | "ARB_WINDOW"
  | "MEV_DETECTED"
  | "PRICE_DEVIATION"
  | "GAS_SPIKE"
  | "BRIDGE_FINALIZED"
  | "POOL_IMBALANCE"
  | "ORACLE_LAG";

type PipelineStage = "WATCHING" | "SIGNAL" | "ROUTING" | "EXEC" | "RESOLVED" | "REJECTED";

interface Signal {
  id: string;
  kind: SignalKind;
  chain: string;
  protocol: string;
  magnitude: number; // 0–100
  address: string;
  timestamp: number;
  raw: string;
}

interface Pipeline {
  id: string;
  signalKind: SignalKind;
  stage: PipelineStage;
  chain: string;
  startedAt: number;
  resolvedAt?: number;
  action?: string;
  pnl?: number;
  gasUsed?: number;
}

interface ExecEvent {
  id: string;
  txHash: string;
  action: string;
  chain: string;
  protocol: string;
  valueUsd: number;
  gasEth: number;
  latencyMs: number;
  status: "SUCCESS" | "REVERTED" | "SKIPPED";
  timestamp: number;
}

interface Metric {
  execPerHr: number;
  signalsPerMin: number;
  avgLatencyMs: number;
  successRate: number;
  totalValueUsd: number;
  uptime: number; // seconds
}

// ─── Simulation data ──────────────────────────────────────────────────────────

const CHAINS = ["ethereum", "arbitrum", "base", "optimism", "polygon"];
const PROTOCOLS = ["uniswap-v4", "aave-v3", "curve", "balancer", "morpho", "sky", "pendle"];
const ACTIONS = [
  "rebalance LP position",
  "execute arb route",
  "liquidate collateral",
  "harvest yield",
  "bridge & swap",
  "close delta hedge",
  "compound rewards",
  "rotate vault strategy",
];

const SIGNAL_LABELS: Record<SignalKind, string> = {
  LIQUIDITY_SHIFT: "liquidity shift",
  ARB_WINDOW: "arb window",
  MEV_DETECTED: "MEV detected",
  PRICE_DEVIATION: "price deviation",
  GAS_SPIKE: "gas spike",
  BRIDGE_FINALIZED: "bridge finalized",
  POOL_IMBALANCE: "pool imbalance",
  ORACLE_LAG: "oracle lag",
};

const SIGNAL_COLORS: Record<SignalKind, string> = {
  LIQUIDITY_SHIFT: "text-amber-400",
  ARB_WINDOW: "text-emerald-400",
  MEV_DETECTED: "text-red-400",
  PRICE_DEVIATION: "text-orange-400",
  GAS_SPIKE: "text-yellow-500",
  BRIDGE_FINALIZED: "text-sky-400",
  POOL_IMBALANCE: "text-violet-400",
  ORACLE_LAG: "text-rose-400",
};

const SIGNAL_KINDS: SignalKind[] = [
  "LIQUIDITY_SHIFT",
  "ARB_WINDOW",
  "MEV_DETECTED",
  "PRICE_DEVIATION",
  "GAS_SPIKE",
  "BRIDGE_FINALIZED",
  "POOL_IMBALANCE",
  "ORACLE_LAG",
];

function randomHex(len: number) {
  return Array.from({ length: len }, () =>
    Math.floor(Math.random() * 16).toString(16)
  ).join("");
}

function randomAddress() {
  return `0x${randomHex(40)}`;
}

function randomTxHash() {
  return `0x${randomHex(64)}`;
}

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function rand(min: number, max: number) {
  return Math.random() * (max - min) + min;
}

function makeSignal(): Signal {
  const kind = pick(SIGNAL_KINDS);
  const chain = pick(CHAINS);
  const protocol = pick(PROTOCOLS);
  const magnitude = Math.floor(rand(12, 99));
  return {
    id: randomHex(8),
    kind,
    chain,
    protocol,
    magnitude,
    address: randomAddress(),
    timestamp: Date.now(),
    raw: `[${chain}:${randomHex(6)}] ${SIGNAL_LABELS[kind]} @ ${protocol} — Δ${magnitude.toFixed(1)}%`,
  };
}

function makePipeline(signal: Signal): Pipeline {
  return {
    id: randomHex(6),
    signalKind: signal.kind,
    stage: "SIGNAL",
    chain: signal.chain,
    startedAt: Date.now(),
    action: pick(ACTIONS),
  };
}

function makeExecEvent(pipeline: Pipeline): ExecEvent {
  const status =
    Math.random() > 0.12
      ? "SUCCESS"
      : Math.random() > 0.5
      ? "REVERTED"
      : "SKIPPED";
  return {
    id: randomHex(8),
    txHash: randomTxHash(),
    action: pipeline.action ?? "unknown action",
    chain: pipeline.chain,
    protocol: pick(PROTOCOLS),
    valueUsd: parseFloat(rand(800, 480000).toFixed(2)),
    gasEth: parseFloat(rand(0.0008, 0.04).toFixed(6)),
    latencyMs: Math.floor(rand(120, 2800)),
    status,
    timestamp: Date.now(),
  };
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function StatusDot({ live }: { live: boolean }) {
  return (
    <span className="relative flex items-center justify-center w-2 h-2">
      {live && (
        <span
          className="absolute inline-flex rounded-full bg-amber-500 opacity-75 w-3 h-3"
          style={{ animation: "ping-slow 1.4s cubic-bezier(0,0,0.2,1) infinite" }}
        />
      )}
      <span
        className={`relative inline-flex rounded-full w-1.5 h-1.5 ${
          live ? "bg-amber-400" : "bg-neutral-600"
        }`}
      />
    </span>
  );
}

function Chip({ label, color = "amber" }: { label: string; color?: string }) {
  const map: Record<string, string> = {
    amber: "border-amber-700/40 text-amber-500 bg-amber-950/30",
    emerald: "border-emerald-700/40 text-emerald-400 bg-emerald-950/30",
    red: "border-red-700/40 text-red-400 bg-red-950/30",
    sky: "border-sky-700/40 text-sky-400 bg-sky-950/30",
    violet: "border-violet-700/40 text-violet-400 bg-violet-950/30",
    neutral: "border-neutral-700 text-neutral-500 bg-neutral-900/40",
  };
  return (
    <span
      className={`inline-block px-1.5 py-0.5 text-[9px] tracking-widest uppercase border rounded-sm ${
        map[color] ?? map.neutral
      }`}
    >
      {label}
    </span>
  );
}

function StageBadge({ stage }: { stage: PipelineStage }) {
  const map: Record<PipelineStage, { cls: string; label: string }> = {
    WATCHING: { cls: "text-neutral-500 border-neutral-700", label: "watching" },
    SIGNAL:   { cls: "text-amber-500 border-amber-700/50", label: "signal ▸" },
    ROUTING:  { cls: "text-orange-400 border-orange-700/50", label: "routing ▸▸" },
    EXEC:     { cls: "text-yellow-300 border-yellow-600/50", label: "exec ▸▸▸" },
    RESOLVED: { cls: "text-emerald-400 border-emerald-700/40", label: "resolved ✓" },
    REJECTED: { cls: "text-red-500 border-red-700/40", label: "rejected ✗" },
  };
  const { cls, label } = map[stage];
  return (
    <span
      className={`inline-block px-2 py-0.5 text-[9px] tracking-widest uppercase border ${cls}`}
    >
      {label}
    </span>
  );
}

function truncate(str: string, len: number) {
  return str.length > len ? str.slice(0, len) + "…" : str;
}

function formatAddress(addr: string) {
  return `${addr.slice(0, 6)}…${addr.slice(-4)}`;
}

function formatTx(hash: string) {
  return `${hash.slice(0, 10)}…${hash.slice(-6)}`;
}

function formatUsd(n: number) {
  if (n >= 1_000_000) return `$${(n / 1_000_000).toFixed(2)}M`;
  if (n >= 1_000) return `$${(n / 1_000).toFixed(1)}k`;
  return `$${n.toFixed(0)}`;
}

function formatUptime(s: number) {
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function RunDashboard() {
  const [running, setRunning] = useState(true);
  const [signals, setSignals] = useState<Signal[]>([]);
  const [pipelines, setPipelines] = useState<Pipeline[]>([]);
  const [execLog, setExecLog] = useState<ExecEvent[]>([]);
  const [metrics, setMetrics] = useState<Metric>({
    execPerHr: 0,
    signalsPerMin: 0,
    avgLatencyMs: 0,
    successRate: 100,
    totalValueUsd: 0,
    uptime: 0,
  });
  const [termLines, setTermLines] = useState<string[]>([
    "$ percolypse --mode=autonomous --network=multi",
    "[runtime] initializing engine v2.4.1",
    "[network] connecting to 5 chains...",
    "[network] ethereum ✓ | arbitrum ✓ | base ✓ | optimism ✓ | polygon ✓",
    "[engine] signal processor online",
    "[engine] execution router armed",
    "[watch] monitoring 47 protocols across 5 chains",
    "[status] autonomous loop active. no human in loop.",
  ]);

  const signalRef = useRef<HTMLDivElement>(null);
  const termRef = useRef<HTMLDivElement>(null);

  // Uptime counter
  useEffect(() => {
    const t = setInterval(() => {
      setMetrics((m) => ({ ...m, uptime: m.uptime + 1 }));
    }, 1000);
    return () => clearInterval(t);
  }, []);

  // Signal ingestion
  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => {
      const signal = makeSignal();
      setSignals((prev) => [signal, ...prev].slice(0, 80));

      // Possibly spawn a pipeline
      if (signal.magnitude > 30) {
        const pipeline = makePipeline(signal);
        setPipelines((prev) => [pipeline, ...prev].slice(0, 20));

        // Advance pipeline stages
        const stages: PipelineStage[] = ["ROUTING", "EXEC", "RESOLVED"];
        stages.forEach((stage, i) => {
          setTimeout(() => {
            setPipelines((prev) =>
              prev.map((p) =>
                p.id === pipeline.id ? { ...p, stage } : p
              )
            );
            if (stage === "RESOLVED") {
              const evt = makeExecEvent(pipeline);
              setExecLog((prev) => [evt, ...prev].slice(0, 60));
              setMetrics((m) => {
                const newTotal = m.totalValueUsd + (evt.status === "SUCCESS" ? evt.valueUsd : 0);
                const newExec = m.execPerHr + (60 / 3600) * 0.8;
                return {
                  ...m,
                  execPerHr: parseFloat(newExec.toFixed(1)),
                  avgLatencyMs: Math.floor((m.avgLatencyMs + evt.latencyMs) / 2),
                  totalValueUsd: newTotal,
                  successRate: parseFloat(
                    ((m.successRate * 0.95 + (evt.status === "SUCCESS" ? 100 : 0) * 0.05)).toFixed(1)
                  ),
                };
              });
              // Terminal log
              setTermLines((prev) => [
                ...prev,
                `[exec] ${pipeline.action} on ${pipeline.chain} — ${
                  evt.status === "SUCCESS"
                    ? `resolved ${formatUsd(evt.valueUsd)} in ${evt.latencyMs}ms`
                    : evt.status === "REVERTED"
                    ? `reverted (gas: ${evt.gasEth} ETH)`
                    : "skipped (conditions changed)"
                }`,
              ].slice(-60));
            }
          }, (i + 1) * rand(600, 1400));
        });

        // Update signals per min metric
        setMetrics((m) => ({
          ...m,
          signalsPerMin: parseFloat((m.signalsPerMin * 0.9 + 0.1 * (60 / 1.5)).toFixed(1)),
        }));
      }

      // Terminal ingestion line
      if (Math.random() > 0.5) {
        setTermLines((prev) =>
          [
            ...prev,
            `[signal] ${signal.raw}`,
          ].slice(-60)
        );
      }
    }, 1500);
    return () => clearInterval(t);
  }, [running]);

  // Auto-scroll signal feed
  useEffect(() => {
    // signals feed scrolls to top since we prepend
  }, [signals]);

  // Auto-scroll terminal
  useEffect(() => {
    if (termRef.current) {
      termRef.current.scrollTop = termRef.current.scrollHeight;
    }
  }, [termLines]);

  const activePipelines = pipelines.filter((p) =>
    ["SIGNAL", "ROUTING", "EXEC"].includes(p.stage)
  );
  const recentPipelines = pipelines.slice(0, 8);

  return (
    <div className="min-h-screen bg-[#07080c] text-white font-mono relative">
      <div className="grain" />
      <div className="absolute inset-0 grid-bg pointer-events-none" />

      {/* Top bar */}
      <header
        className="sticky top-0 z-50 flex items-center justify-between px-6 py-3 border-b border-neutral-800/80"
        style={{ background: "rgba(7,8,12,0.95)", backdropFilter: "blur(20px)" }}
      >
        <div className="flex items-center gap-4">
          <Link
            href="/"
            className="flex items-center gap-2 group"
          >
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
            run
          </span>
        </div>

        <div className="flex items-center gap-6">
          {/* Chain indicators */}
          <div className="hidden md:flex items-center gap-3 text-[10px] tracking-widest text-neutral-600 uppercase">
            {CHAINS.map((c) => (
              <span key={c} className="flex items-center gap-1.5">
                <span className="w-1 h-1 rounded-full bg-emerald-500/70" />
                {c}
              </span>
            ))}
          </div>

          {/* Uptime */}
          <div className="flex items-center gap-2 border border-neutral-800 px-3 py-1">
            <span className="text-[9px] tracking-widest uppercase text-neutral-600">
              uptime
            </span>
            <span className="text-[10px] text-neutral-400 tabular-nums">
              {formatUptime(metrics.uptime)}
            </span>
          </div>

          {/* Run/Pause */}
          <button
            onClick={() => setRunning((r) => !r)}
            className={`flex items-center gap-2 px-4 py-1.5 text-[10px] tracking-widest uppercase border transition-all duration-300 ${
              running
                ? "border-amber-700/50 text-amber-400 hover:bg-amber-900/20"
                : "border-neutral-700 text-neutral-500 hover:border-amber-700/30 hover:text-amber-500"
            }`}
          >
            <StatusDot live={running} />
            {running ? "pause" : "resume"}
          </button>
        </div>
      </header>

      {/* Metrics strip */}
      <div className="border-b border-neutral-800/60 px-6 py-3 grid grid-cols-2 md:grid-cols-5 gap-4">
        {[
          { label: "exec / hr", value: metrics.execPerHr.toFixed(0), unit: "" },
          { label: "signals / min", value: metrics.signalsPerMin.toFixed(0), unit: "" },
          { label: "avg latency", value: metrics.avgLatencyMs.toFixed(0), unit: "ms" },
          { label: "success rate", value: metrics.successRate.toFixed(1), unit: "%" },
          { label: "total value moved", value: formatUsd(metrics.totalValueUsd), unit: "" },
        ].map(({ label, value, unit }) => (
          <div key={label} className="flex flex-col gap-0.5">
            <span className="text-[9px] tracking-widest uppercase text-neutral-600">
              {label}
            </span>
            <span className="text-lg text-amber-300 tabular-nums font-light">
              {value}
              {unit && (
                <span className="text-xs text-neutral-500 ml-1">{unit}</span>
              )}
            </span>
          </div>
        ))}
      </div>

      {/* Main grid */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.4fr_1fr] gap-0 h-[calc(100vh-112px)]">

        {/* ── Column 1: Signal Feed ── */}
        <div className="border-r border-neutral-800/60 flex flex-col overflow-hidden">
          <div className="flex items-center justify-between px-5 py-3 border-b border-neutral-800/40">
            <div className="flex items-center gap-2">
              <StatusDot live={running} />
              <span className="text-[10px] tracking-widest uppercase text-neutral-500">
                signal feed
              </span>
            </div>
            <span className="text-[9px] text-neutral-700 tabular-nums">
              {signals.length} captured
            </span>
          </div>

          <div
            ref={signalRef}
            className="flex-1 overflow-y-auto px-4 py-3 space-y-1.5"
          >
            {signals.length === 0 && (
              <p className="text-[10px] text-neutral-700 tracking-wider mt-6 text-center">
                awaiting signals…
              </p>
            )}
            {signals.map((s) => (
              <div
                key={s.id}
                className="group border border-neutral-800/60 hover:border-neutral-700/80 px-3 py-2 transition-colors duration-200"
                style={{ background: "rgba(7,8,12,0.6)" }}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className={`text-[10px] tracking-wider font-medium ${SIGNAL_COLORS[s.kind]}`}>
                    {SIGNAL_LABELS[s.kind]}
                  </span>
                  <div className="flex items-center gap-2">
                    {/* Magnitude bar */}
                    <div className="w-12 h-0.5 bg-neutral-800 relative">
                      <div
                        className="absolute left-0 top-0 h-full bg-amber-500/60"
                        style={{ width: `${s.magnitude}%` }}
                      />
                    </div>
                    <span className="text-[9px] text-neutral-600 tabular-nums w-6 text-right">
                      {s.magnitude}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Chip label={s.chain} color="neutral" />
                  <Chip label={s.protocol} color="neutral" />
                </div>
                <div className="mt-1.5 text-[9px] text-neutral-700 font-mono">
                  {formatAddress(s.address)}
                  <span className="mx-1 text-neutral-800">·</span>
                  {new Date(s.timestamp).toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                    second: "2-digit",
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Column 2: Pipelines + Terminal ── */}
        <div className="border-r border-neutral-800/60 flex flex-col overflow-hidden">

          {/* Active pipelines */}
          <div className="border-b border-neutral-800/40">
            <div className="flex items-center justify-between px-5 py-3 border-b border-neutral-800/30">
              <div className="flex items-center gap-2">
                <StatusDot live={activePipelines.length > 0} />
                <span className="text-[10px] tracking-widest uppercase text-neutral-500">
                  active pipelines
                </span>
              </div>
              <span className="text-[9px] text-neutral-700 tabular-nums">
                {activePipelines.length} running
              </span>
            </div>

            <div className="px-4 py-3 space-y-2 min-h-[120px] max-h-[220px] overflow-y-auto">
              {activePipelines.length === 0 ? (
                <p className="text-[10px] text-neutral-700 tracking-wider text-center pt-6">
                  no active pipelines
                </p>
              ) : (
                activePipelines.slice(0, 6).map((p) => (
                  <div
                    key={p.id}
                    className="flex items-center gap-3 border border-neutral-800/60 px-3 py-2"
                    style={{ background: "rgba(200,145,58,0.02)" }}
                  >
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-[10px] text-neutral-300 truncate">
                          {p.action}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Chip label={p.chain} color="neutral" />
                        <span className={`text-[9px] ${SIGNAL_COLORS[p.signalKind]}`}>
                          {SIGNAL_LABELS[p.signalKind]}
                        </span>
                      </div>
                    </div>
                    <StageBadge stage={p.stage} />
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Recent pipelines (all statuses) */}
          <div className="border-b border-neutral-800/40 flex-1 overflow-hidden flex flex-col">
            <div className="flex items-center justify-between px-5 py-3 border-b border-neutral-800/30">
              <span className="text-[10px] tracking-widest uppercase text-neutral-500">
                pipeline history
              </span>
              <span className="text-[9px] text-neutral-700">last {recentPipelines.length}</span>
            </div>
            <div className="flex-1 overflow-y-auto px-4 py-3 space-y-1">
              {recentPipelines.map((p) => (
                <div
                  key={p.id}
                  className="flex items-center gap-3 py-1.5 border-b border-neutral-800/30 last:border-0"
                >
                  <span className="text-[9px] text-neutral-700 w-12 tabular-nums shrink-0">
                    #{p.id}
                  </span>
                  <span className="text-[9px] text-neutral-500 flex-1 truncate">
                    {p.action}
                  </span>
                  <span className="text-[9px] text-neutral-700 w-16 truncate shrink-0">
                    {p.chain}
                  </span>
                  <StageBadge stage={p.stage} />
                </div>
              ))}
              {recentPipelines.length === 0 && (
                <p className="text-[10px] text-neutral-700 text-center pt-4">
                  awaiting pipelines…
                </p>
              )}
            </div>
          </div>

          {/* Terminal */}
          <div className="flex flex-col" style={{ height: "220px" }}>
            <div className="flex items-center gap-1.5 px-4 py-2 border-b border-neutral-800/40">
              <div className="w-1.5 h-1.5 rounded-full bg-amber-700/60" />
              <div className="w-1.5 h-1.5 rounded-full bg-neutral-700" />
              <div className="w-1.5 h-1.5 rounded-full bg-neutral-700" />
              <span className="ml-2 text-[9px] text-neutral-600 tracking-widest">
                percolypse.runtime
              </span>
              <span className="ml-auto text-[9px] text-neutral-700">
                {running ? (
                  <span className="text-amber-700/80 flex items-center gap-1">
                    <span className="w-1 h-1 rounded-full bg-amber-600 inline-block" style={{ animation: "glow-pulse 1s ease infinite" }} />
                    live
                  </span>
                ) : (
                  "paused"
                )}
              </span>
            </div>
            <div
              ref={termRef}
              className="flex-1 overflow-y-auto px-4 py-3 space-y-0.5 text-[10px] leading-relaxed"
              style={{ background: "rgba(4,5,8,0.8)" }}
            >
              {termLines.map((line, i) => {
                let color = "text-neutral-600";
                if (line.startsWith("[exec]")) color = "text-amber-400";
                else if (line.startsWith("[signal]")) color = "text-amber-600/80";
                else if (line.startsWith("[network]")) color = "text-sky-500/70";
                else if (line.startsWith("[engine]")) color = "text-neutral-500";
                else if (line.startsWith("[status]")) color = "text-emerald-500/70";
                else if (line.startsWith("[runtime]")) color = "text-neutral-500";
                else if (line.startsWith("[watch]")) color = "text-violet-400/70";
                else if (line.startsWith("$")) color = "text-neutral-400";
                return (
                  <div key={i} className={`${color} font-mono whitespace-pre-wrap break-all`}>
                    {line}
                  </div>
                );
              })}
              {running && (
                <div className="text-amber-500/60">
                  ▮<span style={{ animation: "blink 1.2s step-end infinite" }}>_</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* ── Column 3: Execution Log ── */}
        <div className="flex flex-col overflow-hidden">
          <div className="flex items-center justify-between px-5 py-3 border-b border-neutral-800/40">
            <div className="flex items-center gap-2">
              <StatusDot live={execLog.length > 0 && running} />
              <span className="text-[10px] tracking-widest uppercase text-neutral-500">
                execution log
              </span>
            </div>
            <span className="text-[9px] text-neutral-700 tabular-nums">
              {execLog.length} events
            </span>
          </div>

          <div className="flex-1 overflow-y-auto px-4 py-3 space-y-2">
            {execLog.length === 0 && (
              <p className="text-[10px] text-neutral-700 tracking-wider mt-8 text-center">
                no executions yet…
              </p>
            )}
            {execLog.map((e) => (
              <div
                key={e.id}
                className={`border px-3 py-2.5 transition-colors duration-200 ${
                  e.status === "SUCCESS"
                    ? "border-emerald-900/40 hover:border-emerald-800/60"
                    : e.status === "REVERTED"
                    ? "border-red-900/40 hover:border-red-800/60"
                    : "border-neutral-800/50 hover:border-neutral-700/60"
                }`}
                style={{ background: "rgba(7,8,12,0.7)" }}
              >
                {/* Status + action */}
                <div className="flex items-start justify-between gap-2 mb-1.5">
                  <span className="text-[10px] text-neutral-300 leading-tight">
                    {e.action}
                  </span>
                  <span
                    className={`text-[9px] tracking-widest uppercase shrink-0 ${
                      e.status === "SUCCESS"
                        ? "text-emerald-400"
                        : e.status === "REVERTED"
                        ? "text-red-400"
                        : "text-neutral-600"
                    }`}
                  >
                    {e.status.toLowerCase()}
                  </span>
                </div>

                {/* Metadata row */}
                <div className="flex items-center gap-2 flex-wrap">
                  <Chip label={e.chain} color="neutral" />
                  <Chip label={e.protocol} color="neutral" />
                  {e.status === "SUCCESS" && (
                    <span className="text-[9px] text-emerald-500/70 tabular-nums">
                      {formatUsd(e.valueUsd)}
                    </span>
                  )}
                </div>

                {/* TX + stats */}
                <div className="mt-1.5 flex items-center justify-between text-[9px] text-neutral-700">
                  <span className="font-mono">{formatTx(e.txHash)}</span>
                  <div className="flex items-center gap-2 tabular-nums">
                    <span>{e.latencyMs}ms</span>
                    <span>·</span>
                    <span>{e.gasEth} ETH</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom summary */}
          <div className="border-t border-neutral-800/60 px-5 py-3">
            <div className="grid grid-cols-3 gap-3 text-center">
              {[
                {
                  label: "success",
                  value: execLog.filter((e) => e.status === "SUCCESS").length,
                  cls: "text-emerald-400",
                },
                {
                  label: "reverted",
                  value: execLog.filter((e) => e.status === "REVERTED").length,
                  cls: "text-red-400",
                },
                {
                  label: "skipped",
                  value: execLog.filter((e) => e.status === "SKIPPED").length,
                  cls: "text-neutral-500",
                },
              ].map(({ label, value, cls }) => (
                <div key={label}>
                  <div className={`text-base tabular-nums font-light ${cls}`}>
                    {value}
                  </div>
                  <div className="text-[9px] tracking-widest uppercase text-neutral-700">
                    {label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
