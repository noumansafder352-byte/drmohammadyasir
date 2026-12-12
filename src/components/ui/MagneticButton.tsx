import type { ReactNode } from "react";

type MagneticProps = {
  children: ReactNode;
  className?: string;
  /** Kept for compatibility with existing call sites; no longer used. */
  strength?: number;
  mode?: "repel" | "attract";
  radius?: number;
};

/**
 * Plain wrapper. The cursor-following ("magnetic") motion was removed at the
 * client's request: buttons stay still on hover.
 */
export function MagneticButton({ children, className }: MagneticProps) {
  return <div className={className}>{children}</div>;
}
