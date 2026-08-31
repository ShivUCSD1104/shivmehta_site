// Tiny, safe evaluator for expressions in x, y, and time `theta` (alias `t`).
// Whitelists characters and identifiers so only math can run. Client-only and
// per-visitor, so it can never affect anyone else.

const ALLOWED = /^[\s0-9.+\-*/^(),a-zA-Z_]*$/;
const NAMES = new Set([
  "x", "y", "theta", "t", "pi", "tau", "e",
  "sin", "cos", "tan", "asin", "acos", "atan", "atan2",
  "exp", "log", "ln", "sqrt", "abs", "sign", "min", "max", "pow",
  "floor", "ceil", "round",
]);

export type Compiled = (x: number, y: number, theta: number) => number;

export function compile(src: string): Compiled {
  const expr = (src ?? "").trim();
  if (expr === "") return () => 0;
  if (!ALLOWED.test(expr)) return () => NaN;

  const ids = expr.match(/[a-zA-Z_]+/g) || [];
  for (const id of ids) if (!NAMES.has(id)) return () => NaN;

  const js = expr.replace(/\^/g, "**").replace(/\bln\b/g, "log");
  try {
    const fn = new Function(
      "x",
      "y",
      "theta",
      "t",
      "M",
      "const {sin,cos,tan,asin,acos,atan,atan2,exp,log,sqrt,abs,sign,min,max,pow,floor,ceil,round,PI,E}=M;" +
        "const pi=PI, tau=2*PI, e=E;" +
        `return (${js});`,
    ) as (x: number, y: number, theta: number, t: number, M: Math) => number;
    return (x: number, y: number, theta: number) => {
      try {
        const v = fn(x, y, theta, theta, Math);
        return typeof v === "number" && Number.isFinite(v) ? v : NaN;
      } catch {
        return NaN;
      }
    };
  } catch {
    return () => NaN;
  }
}

export function isValidExpr(src: string): boolean {
  // Sample away from the origin so things like log(x) still validate.
  return Number.isFinite(compile(src)(0.7, 0.7, 0));
}
