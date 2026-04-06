"use client";

import { useInView } from "@/hooks/useInView";

interface PipelineNodeProps {
  label: string;
  desc: string;
  index: number;
}

export function PipelineNode({ label, desc, index }: PipelineNodeProps) {
  const [ref, inView] = useInView(0.2);

  return (
    <div
      ref={ref}
      className="flex flex-col items-center text-center"
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(30px)",
        transition: `all 0.7s ease ${index * 200}ms`,
      }}
    >
      <div
        className="relative w-20 h-20 md:w-24 md:h-24 rounded-full border border-amber-700/40 flex items-center justify-center mb-4"
        style={{
          background:
            "radial-gradient(circle, rgba(200,145,58,0.1) 0%, transparent 70%)",
        }}
      >
        <div
          className="w-3 h-3 rounded-full bg-amber-500"
          style={{ boxShadow: "0 0 20px rgba(200,145,58,0.6)" }}
        />
        {inView && (
          <div
            className="absolute inset-0 rounded-full border border-amber-500/30"
            style={{
              animation: `ping-slow 2s ease-out ${index * 300}ms infinite`,
            }}
          />
        )}
      </div>
      <h4 className="font-mono text-sm md:text-base text-amber-400 tracking-widest uppercase mb-2">
        {label}
      </h4>
      <p className="text-neutral-500 text-xs md:text-sm max-w-48 leading-relaxed">
        {desc}
      </p>
    </div>
  );
}
