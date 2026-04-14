"use client";

import type { ButtonHTMLAttributes } from "react";

type Variant = "primary" | "ghost" | "navGhost";

const base =
  "inline-flex items-center justify-center font-medium transition-all duration-300 " +
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#070709]";

const variants: Record<Variant, string> = {
  primary:
    "rounded-full bg-[#00F0FF] text-black font-semibold hover:bg-[#33F3FF] " +
    "hover:shadow-[0_0_20px_rgba(0,240,255,0.35)] active:scale-[0.98]",
  ghost:
    "rounded-full bg-white/5 text-white hover:bg-white/10 active:bg-white/15",
  navGhost: "rounded-lg text-sm text-slate-400 hover:text-slate-100 px-4 py-2",
};

export type SiteButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  displayOnly?: boolean;
};

export function Button({
  variant = "primary",
  className = "",
  displayOnly = false,
  type,
  onClick,
  ...props
}: SiteButtonProps) {
  return (
    <button
      type={type ?? "button"}
      aria-disabled={displayOnly ? true : undefined}
      className={`${base} ${variants[variant]} ${className}`}
      onClick={(e) => {
        if (displayOnly) e.preventDefault();
        onClick?.(e);
      }}
      {...props}
    />
  );
}
