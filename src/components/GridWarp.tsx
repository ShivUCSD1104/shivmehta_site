"use client";

import { createContext, useContext, useState } from "react";

// The 2x2 matrix [[a, b], [c, d]] entered by the user. Stored as strings so
// entries can be expressions of `theta` (e.g. "sin(theta)") or partial input.
export interface Matrix {
  a: string;
  b: string;
  c: string;
  d: string;
}

export type Mode = "linear" | "optimize";

export const IDENTITY: Matrix = { a: "1", b: "0", c: "0", d: "1" };
export const DEFAULT_LOSS = "x^2 + 2*y^2";

const Ctx = createContext<{
  matrix: Matrix;
  setMatrix: (m: Matrix) => void;
  loss: string;
  setLoss: (s: string) => void;
  mode: Mode;
  setMode: (m: Mode) => void;
  active: boolean;
  setActive: (v: boolean) => void;
} | null>(null);

export function GridWarpProvider({ children }: { children: React.ReactNode }) {
  const [matrix, setMatrix] = useState<Matrix>(IDENTITY);
  const [loss, setLoss] = useState<string>(DEFAULT_LOSS);
  const [mode, setMode] = useState<Mode>("linear");
  const [active, setActive] = useState(false);
  return (
    <Ctx.Provider
      value={{ matrix, setMatrix, loss, setLoss, mode, setMode, active, setActive }}
    >
      {children}
    </Ctx.Provider>
  );
}

export function useGridWarp() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useGridWarp must be used within GridWarpProvider");
  return ctx;
}
