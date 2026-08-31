"use client";

import { useGridWarp, type Matrix } from "./GridWarp";
import { compile, isValidExpr } from "@/lib/expr";

function eigenvalueLabel(m: Matrix): string | null {
  const a = compile(m.a)(0, 0, 0);
  const b = compile(m.b)(0, 0, 0);
  const c = compile(m.c)(0, 0, 0);
  const d = compile(m.d)(0, 0, 0);
  if (![a, b, c, d].every(Number.isFinite)) return null;
  const tr = a + d;
  const det = a * d - b * c;
  const disc = (tr / 2) ** 2 - det;
  if (disc >= 0) {
    const sq = Math.sqrt(disc);
    return `λ ${(tr / 2 + sq).toFixed(2)}, ${(tr / 2 - sq).toFixed(2)}`;
  }
  return `λ ${(tr / 2).toFixed(2)} ± ${Math.sqrt(-disc).toFixed(2)}i`;
}

export function MatrixControl() {
  const { matrix, setMatrix, loss, setLoss, mode, setMode, active, setActive } =
    useGridWarp();
  const eigen = eigenvalueLabel(matrix);

  const setCell =
    (k: keyof Matrix) => (e: React.ChangeEvent<HTMLInputElement>) =>
      setMatrix({ ...matrix, [k]: e.target.value });

  const cell = (k: keyof Matrix) => {
    const invalid = matrix[k].trim() !== "" && !isValidExpr(matrix[k]);
    return (
      <input
        aria-label={`matrix ${k}`}
        value={matrix[k]}
        onChange={setCell(k)}
        spellCheck={false}
        autoComplete="off"
        className={`h-6 w-16 rounded-sm border bg-transparent px-1 text-center font-mono text-[11px] text-ink outline-none ${
          invalid
            ? "border-[color:var(--link-archive)]"
            : "border-line focus:border-accent"
        }`}
      />
    );
  };

  const lossInvalid = loss.trim() !== "" && !isValidExpr(loss);

  return (
    <div className="hidden items-center gap-2 sm:flex">
      <button
        type="button"
        onClick={() => setActive(!active)}
        aria-label="Toggle grid controls"
        aria-expanded={active}
        title="Grid playground"
        className={`grid h-7 w-7 place-items-center rounded border font-serif text-[18px] italic leading-none transition-colors ${
          active
            ? "border-accent text-accent"
            : "border-line text-faint hover:border-accent hover:text-ink"
        }`}
      >
        ∂
      </button>

      {active && (
        <>
          <span aria-hidden className="text-[20px] leading-none text-faint">
            [
          </span>
          <div className="grid grid-cols-2 gap-1">
            {cell("a")}
            {cell("b")}
            {cell("c")}
            {cell("d")}
          </div>
          <span aria-hidden className="text-[20px] leading-none text-faint">
            ]
          </span>

          {mode === "optimize" && (
            <div className="flex items-center gap-1.5">
              <span className="font-mono text-[11px] text-faint">L=</span>
              <input
                aria-label="loss function"
                value={loss}
                onChange={(e) => setLoss(e.target.value)}
                spellCheck={false}
                autoComplete="off"
                placeholder="x^2 + 2*y^2 + 0.1*(x^2+y^2)"
                className={`h-6 w-48 rounded-sm border bg-transparent px-2 font-mono text-[11px] text-ink outline-none placeholder:text-faint/60 lg:w-56 ${
                  lossInvalid
                    ? "border-[color:var(--link-archive)]"
                    : "border-line focus:border-accent"
                }`}
              />
            </div>
          )}

          <button
            type="button"
            onClick={() => setMode(mode === "linear" ? "optimize" : "linear")}
            title="Toggle linear map / gradient descent"
            aria-label="Toggle mode"
            className="rounded border border-line px-1.5 py-1 font-mono text-[10px] uppercase tracking-wide text-faint transition-colors hover:border-accent hover:text-ink"
          >
            {mode === "linear" ? "lin" : "opt"}
          </button>

          {eigen && (
            <span className="whitespace-nowrap font-mono text-[11px] text-muted">
              {eigen}
            </span>
          )}
        </>
      )}
    </div>
  );
}
