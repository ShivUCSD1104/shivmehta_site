"use client";

import { useEffect, useRef } from "react";
import { ColorGrid } from "./ColorGrid";
import { useGridWarp } from "./GridWarp";
import { compile, type Compiled } from "@/lib/expr";

interface Fns {
  a: Compiled;
  b: Compiled;
  c: Compiled;
  d: Compiled;
}

const PALETTE = ["#2b8a3e", "#1971c2", "#6741d9", "#f06595", "#ae3ec9", "#f76707"];
const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);

function arrowhead(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  angle: number,
  size: number,
) {
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x - size * Math.cos(angle - 0.42), y - size * Math.sin(angle - 0.42));
  ctx.lineTo(x - size * Math.cos(angle + 0.42), y - size * Math.sin(angle + 0.42));
  ctx.closePath();
  ctx.fill();
}

// Draw the eigenvectors of A = [[a,b],[c,d]] as invariant axes (real eigenvalues)
// or a rotation glyph (complex eigenvalues), labeled with the eigenvalues.
function drawEigen(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  a: number,
  b: number,
  c: number,
  d: number,
  alpha: number,
) {
  if (alpha <= 0.01) return;
  const cx = w / 2;
  const cy = h / 2;
  const R = 4;
  const S = Math.min(w, h) / (2 * R * 1.12);
  const toScreen = (x: number, y: number): [number, number] => [
    cx + S * x,
    cy - S * y,
  ];
  const tr = a + d;
  const det = a * d - b * c;
  const disc = (tr / 2) ** 2 - det;

  ctx.save();
  ctx.globalAlpha = alpha * 0.3; // very faint; the values are read out in the nav

  if (disc >= 0) {
    const sq = Math.sqrt(disc);
    const lambdas = [tr / 2 + sq, tr / 2 - sq];
    const colors = ["#1971c2", "#f76707"];
    lambdas.forEach((lam, idx) => {
      let vx: number;
      let vy: number;
      if (Math.abs(c) > 1e-9) {
        vx = lam - d;
        vy = c;
      } else if (Math.abs(b) > 1e-9) {
        vx = b;
        vy = lam - a;
      } else if (Math.abs(lam - a) <= Math.abs(lam - d)) {
        vx = 1;
        vy = 0;
      } else {
        vx = 0;
        vy = 1;
      }
      const n = Math.hypot(vx, vy) || 1;
      vx /= n;
      vy /= n;

      const Lu = R * 1.5;
      const [x1, y1] = toScreen(vx * Lu, vy * Lu);
      const [x2, y2] = toScreen(-vx * Lu, -vy * Lu);
      ctx.strokeStyle = colors[idx];
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();

      const ar = 2.2;
      const [ax, ay] = toScreen(vx * ar, vy * ar);
      const ang = Math.atan2(-vy, vx);
      ctx.fillStyle = colors[idx];
      arrowhead(ctx, ax, ay, ang, 9);
    });
  } else {
    // Complex eigenvalues: rotation. Draw a circular arrow.
    const [ox, oy] = toScreen(0, 0);
    const rr = S * 1.5;
    ctx.strokeStyle = "#6741d9";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(ox, oy, rr, -Math.PI * 0.1, Math.PI * 1.25);
    ctx.stroke();
    const ex = ox + rr * Math.cos(Math.PI * 1.25);
    const ey = oy + rr * Math.sin(Math.PI * 1.25);
    ctx.fillStyle = "#6741d9";
    arrowhead(ctx, ex, ey, Math.PI * 1.25 + Math.PI / 2, 9);
  }
  ctx.restore();
}

function star(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  outer: number,
  inner: number,
) {
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? outer : inner;
    const a = (Math.PI * i) / 5 - Math.PI / 2;
    const px = x + r * Math.cos(a);
    const py = y + r * Math.sin(a);
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
}

// Draw the loss landscape L(x,y) as contour lines (marching squares) plus a
// gradient-descent point. `s` in [0,1] is the transition amount: contours are
// revealed inner-to-outer as s grows, so the grid appears to resolve into them.
function drawOptimize(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  land: (x: number, y: number) => number,
  pt: [number, number],
  trail: [number, number][],
  s: number,
) {
  ctx.clearRect(0, 0, w, h);
  ctx.globalAlpha = 1;
  const cx = w / 2;
  const cy = h / 2;
  const R = 4;
  const S = Math.min(w, h) / (2 * R * 1.12);
  const toScreen = (x: number, y: number): [number, number] => [
    cx + S * x,
    cy - S * y,
  ];

  const Rx = w / (2 * S);
  const Ry = h / (2 * S);
  const du = (2 * R) / 48;
  const Nx = Math.min(104, Math.max(24, Math.ceil((2 * Rx) / du)));
  const Ny = Math.min(104, Math.max(24, Math.ceil((2 * Ry) / du)));
  const ux = (i: number) => -Rx + (2 * Rx * i) / Nx;
  const uy = (j: number) => -Ry + (2 * Ry * j) / Ny;

  const vals = new Float64Array((Nx + 1) * (Ny + 1));
  let vmin = Infinity;
  let minx = 0;
  let miny = 0;
  for (let j = 0; j <= Ny; j++) {
    const y = uy(j);
    for (let i = 0; i <= Nx; i++) {
      const x = ux(i);
      const v = land(x, y);
      vals[j * (Nx + 1) + i] = v;
      if (v < vmin) {
        vmin = v;
        minx = x;
        miny = y;
      }
    }
  }
  const finiteVals = Array.from(vals)
    .filter(Number.isFinite)
    .sort((p, q) => p - q);
  const vhi = finiteVals.length
    ? finiteVals[Math.floor(finiteVals.length * 0.82)]
    : vmin + 1;

  const K = 9;
  ctx.lineWidth = 1;
  for (let l = 1; l <= K; l++) {
    // Reveal inner contours first as s grows.
    const alpha = clamp01(s * (K + 3) - l) * 0.9;
    if (alpha <= 0) continue;
    ctx.globalAlpha = alpha;
    const level = vmin + (vhi - vmin) * (l / K);
    ctx.strokeStyle = PALETTE[(l - 1) % PALETTE.length];
    ctx.beginPath();
    for (let j = 0; j < Ny; j++) {
      for (let i = 0; i < Nx; i++) {
        const v0 = vals[j * (Nx + 1) + i];
        const v1 = vals[j * (Nx + 1) + i + 1];
        const v2 = vals[(j + 1) * (Nx + 1) + i + 1];
        const v3 = vals[(j + 1) * (Nx + 1) + i];
        if (
          !Number.isFinite(v0) ||
          !Number.isFinite(v1) ||
          !Number.isFinite(v2) ||
          !Number.isFinite(v3)
        )
          continue;
        const x0 = ux(i);
        const x1 = ux(i + 1);
        const y0 = uy(j);
        const y1 = uy(j + 1);
        const pts: [number, number][] = [];
        if (v0 < level !== v1 < level)
          pts.push([x0 + (x1 - x0) * ((level - v0) / (v1 - v0)), y0]);
        if (v1 < level !== v2 < level)
          pts.push([x1, y0 + (y1 - y0) * ((level - v1) / (v2 - v1))]);
        if (v3 < level !== v2 < level)
          pts.push([x0 + (x1 - x0) * ((level - v3) / (v2 - v3)), y1]);
        if (v0 < level !== v3 < level)
          pts.push([x0, y0 + (y1 - y0) * ((level - v0) / (v3 - v0))]);
        if (pts.length >= 2) {
          const [ax, ay] = toScreen(pts[0][0], pts[0][1]);
          const [bx, by] = toScreen(pts[1][0], pts[1][1]);
          ctx.moveTo(ax, ay);
          ctx.lineTo(bx, by);
          if (pts.length === 4) {
            const [ex, ey] = toScreen(pts[2][0], pts[2][1]);
            const [fx, fy] = toScreen(pts[3][0], pts[3][1]);
            ctx.moveTo(ex, ey);
            ctx.lineTo(fx, fy);
          }
        }
      }
    }
    ctx.stroke();
  }
  ctx.globalAlpha = 1;

  // Descent runs only once contours are mostly formed.
  if (s > 0.55) {
    const eps = 1e-3;
    const gx = (land(pt[0] + eps, pt[1]) - land(pt[0] - eps, pt[1])) / (2 * eps);
    const gy = (land(pt[0], pt[1] + eps) - land(pt[0], pt[1] - eps)) / (2 * eps);
    const eta = 0.02;
    let stepx = eta * gx;
    let stepy = eta * gy;
    const stepMag = Math.hypot(stepx, stepy);
    const cap = 0.22;
    if (stepMag > cap) {
      stepx *= cap / stepMag;
      stepy *= cap / stepMag;
    }
    pt[0] -= stepx;
    pt[1] -= stepy;

    const gmag = Math.hypot(gx, gy);
    const norm = Math.hypot(pt[0], pt[1]);
    if (gmag < 0.02 || norm > Math.max(Rx, Ry) * 1.3 || !Number.isFinite(norm)) {
      const ang = Math.random() * Math.PI * 2;
      const rad = Math.min(Rx, Ry) * 0.8;
      pt[0] = rad * Math.cos(ang);
      pt[1] = rad * Math.sin(ang);
      trail.length = 0;
    }
    trail.push([pt[0], pt[1]]);
    if (trail.length > 48) trail.shift();
  }

  const dotAlpha = clamp01((s - 0.55) * 2.5);
  if (dotAlpha > 0) {
    ctx.globalAlpha = dotAlpha;
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = "rgba(25,113,194,0.55)";
    ctx.beginPath();
    trail.forEach(([x, y], i) => {
      const [px, py] = toScreen(x, y);
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    });
    ctx.stroke();

    const [ox, oy] = toScreen(minx, miny);
    star(ctx, ox, oy, 9, 3.8);
    ctx.fillStyle = "#d6336c";
    ctx.fill();

    const [px, py] = toScreen(pt[0], pt[1]);
    const glow = ctx.createRadialGradient(px, py, 0, px, py, 14);
    glow.addColorStop(0, "rgba(25,113,194,0.95)");
    glow.addColorStop(1, "rgba(25,113,194,0)");
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(px, py, 14, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#1971c2";
    ctx.beginPath();
    ctx.arc(px, py, 3.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
  }
}

export function WarpGridBackground() {
  const { matrix, loss, mode, active } = useGridWarp();

  const fnsRef = useRef<Fns>({
    a: compile(matrix.a),
    b: compile(matrix.b),
    c: compile(matrix.c),
    d: compile(matrix.d),
  });
  useEffect(() => {
    fnsRef.current = {
      a: compile(matrix.a),
      b: compile(matrix.b),
      c: compile(matrix.c),
      d: compile(matrix.d),
    };
  }, [matrix.a, matrix.b, matrix.c, matrix.d]);

  const lossRef = useRef<Compiled>(compile(loss));
  useEffect(() => {
    lossRef.current = compile(loss);
  }, [loss]);

  const modeRef = useRef(mode);
  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);
  const activeRef = useRef(active);
  useEffect(() => {
    activeRef.current = active;
  }, [active]);

  const sRef = useRef(0); // transition amount: 0 = grid, 1 = contours
  const eigenRef = useRef(0); // eigenvector-overlay amount (eased with `active`)
  const gridRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    let raf = 0;
    const start = performance.now();
    const pt: [number, number] = [3.0, -2.4];
    const trail: [number, number][] = [];

    const canvas = canvasRef.current;
    let ctx: CanvasRenderingContext2D | null = null;
    let w = 0;
    let h = 0;
    const resize = () => {
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx = canvas.getContext("2d");
      ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const loop = (now: number) => {
      const theta = (now - start) / 1000;
      const target = modeRef.current === "optimize" ? 1 : 0;
      sRef.current += (target - sRef.current) * 0.09;
      if (Math.abs(target - sRef.current) < 0.0015) sRef.current = target;
      const s = sRef.current;

      const eigenTarget = activeRef.current ? 1 : 0;
      eigenRef.current += (eigenTarget - eigenRef.current) * 0.12;
      const eigenAmt = eigenRef.current * (1 - s);

      const f = fnsRef.current;
      const a = f.a(0, 0, theta);
      const b = f.b(0, 0, theta);
      const c = f.c(0, 0, theta);
      const d = f.d(0, 0, theta);
      const ok = [a, b, c, d].every((v) => Number.isFinite(v));

      if (ok) {
        document
          .getElementById("page-grid")
          ?.setAttribute("patternTransform", `matrix(${a} ${c} ${b} ${d} 0 0)`);
      }

      const base = activeRef.current ? 0.15 : 0.1;
      if (gridRef.current) gridRef.current.style.opacity = String(base * (1 - s));

      if (ctx) {
        if (s > 0.002 && ok) {
          const Lraw = lossRef.current;
          const land = (x: number, y: number) =>
            Lraw(a * x + b * y, c * x + d * y, theta);
          drawOptimize(ctx, w, h, land, pt, trail, s);
        } else {
          ctx.clearRect(0, 0, w, h);
        }
        if (eigenAmt > 0.01 && ok) drawEigen(ctx, w, h, a, b, c, d, eigenAmt);
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <>
      <div
        ref={gridRef}
        aria-hidden
        className="pointer-events-none fixed inset-0 -z-10 h-full w-full"
        style={{ opacity: 0.1 }}
      >
        <ColorGrid id="page-grid" className="h-full w-full" />
      </div>
      <canvas
        ref={canvasRef}
        aria-hidden
        className="pointer-events-none fixed inset-0 -z-10 h-full w-full"
        style={{ opacity: 0.62 }}
      />
    </>
  );
}
