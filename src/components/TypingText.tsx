"use client";

import { useState, useEffect } from "react";

interface TypingTextProps {
  text: string;
  delay?: number;
}

export function TypingText({ text, delay = 0 }: TypingTextProps) {
  const [displayed, setDisplayed] = useState("");
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setStarted(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);

  useEffect(() => {
    if (!started) return;
    let i = 0;
    const iv = setInterval(() => {
      i++;
      setDisplayed(text.slice(0, i));
      if (i >= text.length) clearInterval(iv);
    }, 35);
    return () => clearInterval(iv);
  }, [started, text]);

  return (
    <span>
      {displayed}
      <span
        className="inline-block w-2 h-5 ml-1 bg-amber-500 align-middle"
        style={{ animation: "blink 1s step-end infinite" }}
      />
    </span>
  );
}
