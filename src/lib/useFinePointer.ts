"use client";

import { useEffect, useState } from "react";

/**
 * True only on devices with a precise hovering pointer (mouse/trackpad)
 * AND when the visitor has not asked for reduced motion. Pointer-driven
 * effects (cursor, repel, tilt) are switched off everywhere else.
 */
export function useFinePointer(): boolean {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const pointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setEnabled(pointer.matches && !motion.matches);
    update();
    pointer.addEventListener("change", update);
    motion.addEventListener("change", update);
    return () => {
      pointer.removeEventListener("change", update);
      motion.removeEventListener("change", update);
    };
  }, []);

  return enabled;
}
