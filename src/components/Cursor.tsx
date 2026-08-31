"use client";

import { useEffect } from "react";

// Custom cursor after bundl.ai: a small filled dot plus a trailing ring that
// lerps toward the pointer, growing on interactive elements. Fine pointers only.
export function Cursor() {
  useEffect(() => {
    if (
      typeof window === "undefined" ||
      !window.matchMedia("(pointer: fine)").matches
    ) {
      return;
    }

    const dot = document.getElementById("cursor-dot");
    const ring = document.getElementById("cursor-ring");
    if (!dot || !ring) return;

    document.documentElement.classList.add("has-custom-cursor");

    let mx = 0,
      my = 0,
      rx = 0,
      ry = 0,
      shown = false;

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      dot.style.left = mx + "px";
      dot.style.top = my + "px";
      if (!shown) {
        shown = true;
        dot.style.opacity = "1";
        ring.style.opacity = "1";
      }
    };

    let raf = 0;
    const animate = () => {
      rx += (mx - rx) * 0.12;
      ry += (my - ry) * 0.12;
      ring.style.left = rx + "px";
      ring.style.top = ry + "px";
      raf = requestAnimationFrame(animate);
    };
    raf = requestAnimationFrame(animate);

    const enter = () => {
      dot.style.transform = "translate(-50%, -50%) scale(2.5)";
      ring.style.width = "56px";
      ring.style.height = "56px";
      ring.style.borderColor = "rgba(128,128,128,0.5)";
    };
    const leave = () => {
      dot.style.transform = "translate(-50%, -50%) scale(1)";
      ring.style.width = "";
      ring.style.height = "";
      ring.style.borderColor = "";
    };

    // Event delegation so it also covers elements added on client navigation.
    const interactive = (t: EventTarget | null) =>
      t instanceof Element &&
      t.closest("a, button, input, textarea, select, [role='button']");
    const onOver = (e: MouseEvent) => interactive(e.target) && enter();
    const onOut = (e: MouseEvent) => interactive(e.target) && leave();

    // Hide when the pointer leaves the window.
    const onWindowLeave = () => {
      dot.style.opacity = "0";
      ring.style.opacity = "0";
    };
    const onWindowEnter = () => {
      if (shown) {
        dot.style.opacity = "1";
        ring.style.opacity = "1";
      }
    };

    document.addEventListener("mousemove", onMove);
    document.addEventListener("mouseover", onOver);
    document.addEventListener("mouseout", onOut);
    document.documentElement.addEventListener("mouseleave", onWindowLeave);
    document.documentElement.addEventListener("mouseenter", onWindowEnter);

    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseout", onOut);
      document.documentElement.removeEventListener("mouseleave", onWindowLeave);
      document.documentElement.removeEventListener("mouseenter", onWindowEnter);
      document.documentElement.classList.remove("has-custom-cursor");
    };
  }, []);

  return (
    <>
      <div id="cursor-dot" className="cursor-dot" aria-hidden />
      <div id="cursor-ring" className="cursor-ring" aria-hidden />
    </>
  );
}
