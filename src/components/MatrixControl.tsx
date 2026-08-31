"use client";

import { useGridWarp, type Matrix } from "./GridWarp";
import { isValidExpr } from "@/lib/expr";

export function MatrixControl() {
  const { matrix, setMatrix, loss, setLoss, mode, setMode, active, setActive } =
    useGridWarp();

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
        </>
      )}
    </div>
  );
}
