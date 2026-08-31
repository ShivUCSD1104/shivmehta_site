"use client";

import { useGridWarp } from "./GridWarp";
import { RandomWalk } from "./RandomWalk";

// Centered random walk in the nav; hidden while the ∂ playground is open so the
// expanding control never overlaps it.
export function NavWalk() {
  const { active } = useGridWarp();
  return (
    <div
      className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 transition-opacity duration-200 ${
        active ? "hidden" : "hidden lg:block"
      }`}
    >
      <RandomWalk />
    </div>
  );
}
