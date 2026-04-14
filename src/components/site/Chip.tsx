import type { HTMLAttributes } from "react";

export function Chip({
  className = "",
  children,
  ...rest
}: HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={
        "inline-flex items-center rounded-full border border-white/10 bg-white/[0.02] " +
        "px-4 py-2 text-sm font-medium text-zinc-300 transition-all duration-300 " +
        "hover:border-cyan-500/30 hover:bg-white/[0.05] " + className
      }
      {...rest}
    >
      {children}
    </span>
  );
}
