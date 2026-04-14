import type { HTMLAttributes } from "react";

export function Card({
  className = "",
  children,
  ...rest
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={
        "rounded-2xl border border-white/10 bg-white/5 transition-colors duration-500 " +
        "hover:border-cyan-500/20 hover:shadow-[0_0_24px_rgba(34,211,238,0.08)] " +
        className
      }
      {...rest}
    >
      {children}
    </div>
  );
}
