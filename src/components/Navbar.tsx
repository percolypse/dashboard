"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

export function Navbar() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handler = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const scrolled = scrollY > 50;

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 py-4 transition-all duration-400"
      style={{
        background: scrolled ? "rgba(7,8,12,0.9)" : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled
          ? "1px solid rgba(200,145,58,0.1)"
          : "1px solid transparent",
      }}
    >
      <div className="flex items-center gap-2.5">
        <Image
          src="/logo.png"
          alt="Percolypse"
          width={22}
          height={22}
          className="opacity-90"
          style={{ filter: "drop-shadow(0 0 6px rgba(200,145,58,0.5))" }}
        />
        <span className="text-sm tracking-[0.3em] uppercase text-neutral-300 font-light">
          Percolypse
        </span>
      </div>

      <div className="hidden md:flex items-center gap-8 text-xs tracking-widest uppercase text-neutral-500">
        <a href="#thesis" className="hover:text-amber-400 transition-colors duration-300">
          Thesis
        </a>
        <a href="#engine" className="hover:text-amber-400 transition-colors duration-300">
          Engine
        </a>
        <a href="#domains" className="hover:text-amber-400 transition-colors duration-300">
          Domains
        </a>
        <a href="#manifesto" className="hover:text-amber-400 transition-colors duration-300">
          Manifesto
        </a>
        <Link href="/docs" className="hover:text-amber-400 transition-colors duration-300">
          Docs
        </Link>
      </div>

      <div className="flex items-center gap-3">
        <a
          href="https://x.com/percolypse"
          target="_blank"
          rel="noopener noreferrer"
          className="text-neutral-600 hover:text-neutral-300 transition-colors duration-300"
          aria-label="X (Twitter)"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
          </svg>
        </a>
        <Link
          href="/run"
          className="text-xs tracking-widest uppercase border border-amber-700/40 px-4 py-2 text-amber-400 hover:bg-amber-500/10 transition-all duration-300"
        >
          Run →
        </Link>
      </div>
    </nav>
  );
}
