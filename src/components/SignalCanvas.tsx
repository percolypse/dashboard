"use client";

import { useRef, useEffect } from "react";

export function SignalCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let t = 0;

    const resize = () => {
      canvas.width = canvas.offsetWidth * 2;
      canvas.height = canvas.offsetHeight * 2;
    };
    resize();
    window.addEventListener("resize", resize);

    const colors = [
      "rgba(200,145,58,0.6)",
      "rgba(181,101,42,0.4)",
      "rgba(212,168,73,0.3)",
      "rgba(200,145,58,0.2)",
    ];

    function draw() {
      const W = canvas!.width;
      const H = canvas!.height;
      ctx!.clearRect(0, 0, W, H);

      colors.forEach((color, i) => {
        ctx!.beginPath();
        ctx!.strokeStyle = color;
        ctx!.lineWidth = 1.5 - i * 0.3;
        const baseY = H * 0.45 + i * H * 0.08;
        const amp = H * (0.18 - i * 0.03);
        const freq = 0.003 + i * 0.001;
        const speed = 0.008 + i * 0.003;

        ctx!.moveTo(0, baseY);
        for (let x = 0; x <= W; x += 3) {
          const noise1 = Math.sin(x * freq + t * speed) * amp;
          const noise2 = Math.sin(x * freq * 2.3 + t * speed * 1.7) * amp * 0.4;
          const noise3 = Math.sin(x * freq * 0.7 + t * speed * 0.5) * amp * 0.3;
          ctx!.lineTo(x, baseY + noise1 + noise2 + noise3);
        }
        ctx!.stroke();

        // Fill below the line
        ctx!.lineTo(W, H);
        ctx!.lineTo(0, H);
        ctx!.closePath();
        const fillOpacity = 0.08 - i * 0.015;
        ctx!.fillStyle = color.replace(/[\d.]+\)$/, `${fillOpacity})`);
        ctx!.fill();
      });

      t++;
      animId = requestAnimationFrame(draw);
    }

    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-full absolute top-0 left-0"
    />
  );
}
