"use client";

import { useEffect, useRef } from "react";

// A small 1-D random walk (Brownian sparkline) that scrolls left, with a
// leading dot. Decorative nod to the market-making work.
export function RandomWalk() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const W = 72;
    const H = 22;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const M = 40;
    const vals: number[] = Array.from({ length: M }, () => 0.5);
    const gauss = () => Math.random() + Math.random() + Math.random() - 1.5;

    const step = () => {
      let v = vals[vals.length - 1] + gauss() * 0.09;
      if (v < 0.06) v = 0.12 - v;
      if (v > 0.94) v = 1.88 - v;
      v = Math.max(0.05, Math.min(0.95, v));
      vals.push(v);
      if (vals.length > M) vals.shift();
    };

    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      ctx.strokeStyle = "#8a867e";
      ctx.lineWidth = 1;
      ctx.beginPath();
      vals.forEach((v, i) => {
        const x = 1 + (i / (M - 1)) * (W - 2);
        const y = H - v * (H - 3) - 1.5;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.stroke();
      const lv = vals[vals.length - 1];
      ctx.fillStyle = "#b45c3a";
      ctx.beginPath();
      ctx.arc(W - 1, H - lv * (H - 3) - 1.5, 1.6, 0, Math.PI * 2);
      ctx.fill();
    };

    let raf = 0;
    let acc = 0;
    let last = performance.now();
    const loop = (now: number) => {
      acc += now - last;
      last = now;
      while (acc > 55) {
        step();
        acc -= 55;
      }
      draw();
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden
      title="random walk"
      className="pointer-events-none h-[22px] w-[72px]"
      style={{ width: 72, height: 22 }}
    />
  );
}
