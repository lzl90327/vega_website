type WireframePlaceholderProps = {
  label: string;
  className?: string;
};

/**
 * 与 Figma 定稿一致的线框占位：虚线框 + 简易 UI 块 + 中央标注
 */
export function WireframePlaceholder({
  label,
  className = "",
}: WireframePlaceholderProps) {
  return (
    <div
      className={
        "relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/10 " +
        "bg-[#121418] p-6 shadow-[0_0_24px_rgba(34,211,238,0.06)] " + className
      }
    >
      <div className="pointer-events-none absolute inset-0 bg-cyan-900/5" />
      <div className="relative flex h-full items-center justify-center rounded-xl border border-dashed border-white/20">
        <div className="absolute inset-x-6 top-6 h-12 rounded-lg border border-white/10 bg-white/5" />
        <div className="absolute bottom-6 left-6 top-24 w-1/3 rounded-lg border border-white/10 bg-white/5" />
        <div className="absolute bottom-6 right-6 top-24 w-7/12 rounded-lg border border-white/10 bg-white/5" />
        <span className="relative z-10 bg-[#121418] px-4 text-sm tracking-widest text-zinc-500">
          {label}
        </span>
      </div>
    </div>
  );
}
