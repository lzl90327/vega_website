/**
 * Hero 专用：深色线框风「拾光创作流 / AI 工作台」示意，与全站 Wireframe 语言一致。
 * 非真实数据、非后台截图，仅作首屏视觉锚点。
 */
const FLOW_STEPS = ["剪藏", "归集", "成文", "分发"] as const;

export function HeroWorkflowPreview() {
  return (
    <div
      className={
        "relative w-full overflow-hidden rounded-2xl border border-white/10 " +
        "bg-[#0d0f12] shadow-[0_0_40px_rgba(0,240,255,0.05)]"
      }
      aria-hidden
    >
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-cyan-500/[0.07] to-transparent" />

      <div className="relative flex items-center gap-3 border-b border-white/5 px-4 py-2 md:px-5">
        <div className="flex gap-1.5" aria-hidden>
          <span className="h-2 w-2 rounded-full bg-white/15" />
          <span className="h-2 w-2 rounded-full bg-white/10" />
          <span className="h-2 w-2 rounded-full bg-white/10" />
        </div>
        <div className="flex-1 text-center">
          <div className="text-[11px] font-medium tracking-widest text-zinc-500 md:text-xs">
            拾光 · 创作工作台
          </div>
          <div className="mt-0.5 text-[10px] text-zinc-600 md:text-[11px]">
            草稿与参考同屏 · 示意
          </div>
        </div>
        <div className="w-10 shrink-0" aria-hidden />
      </div>

      <div className="relative flex flex-wrap items-center justify-center gap-x-2 gap-y-1 border-b border-white/5 px-3 py-2 md:gap-x-3">
        {FLOW_STEPS.map((label, i) => (
          <div key={label} className="flex items-center gap-2 md:gap-3">
            <span className="rounded border border-white/10 bg-white/[0.03] px-2 py-0.5 text-[10px] font-medium tracking-wide text-zinc-500">
              {label}
            </span>
            {i < FLOW_STEPS.length - 1 ? (
              <span className="text-[10px] text-zinc-700" aria-hidden>
                →
              </span>
            ) : null}
          </div>
        ))}
      </div>

      <div className="relative grid grid-cols-1 gap-3 p-3 md:grid-cols-12 md:gap-0 md:p-4">
        <div className="flex flex-col gap-2 md:col-span-2 md:pr-3">
          <div className="text-[10px] font-medium uppercase tracking-[0.12em] text-zinc-600">
            素材 / 剪藏
          </div>
          <div className="flex gap-2 md:flex-col md:gap-2">
            <div className="h-8 flex-1 rounded-lg border border-white/10 bg-white/[0.04] md:flex-none md:h-9" />
            <div className="h-8 flex-1 rounded-lg border border-white/10 bg-white/[0.04] md:flex-none md:h-9" />
          </div>
          <div className="hidden h-8 rounded-lg border border-dashed border-white/15 bg-transparent md:block md:h-9" />
        </div>

        <div className="min-h-[168px] space-y-2.5 rounded-xl border border-white/10 bg-[#121418] p-3 md:col-span-7 md:mx-1 md:min-h-[176px] md:p-4">
          <div className="text-[10px] font-medium uppercase tracking-[0.12em] text-zinc-600">
            正文草稿
          </div>
          <div className="h-2 w-2/3 max-w-md rounded bg-white/10" />
          <div className="space-y-1.5 pt-0.5">
            <div className="h-1.5 w-full rounded bg-white/[0.06]" />
            <div className="h-1.5 w-[94%] rounded bg-white/[0.06]" />
            <div className="h-1.5 w-full rounded bg-white/[0.06]" />
            <div className="h-1.5 w-[88%] rounded bg-white/[0.06]" />
          </div>
          <div className="rounded-lg border border-dashed border-cyan-500/30 bg-cyan-500/[0.06] px-2.5 py-2 md:px-3 md:py-2.5">
            <div className="text-[10px] font-medium uppercase tracking-[0.15em] text-cyan-400/75">
              AI 辅助成文
            </div>
            <div className="mt-1 text-[10px] leading-tight text-zinc-600">
              续写 · 结构调整 · 语气统一
            </div>
            <div className="mt-2 space-y-1.5">
              <div className="h-1.5 w-full rounded bg-white/10" />
              <div className="h-1.5 w-[85%] rounded bg-white/10" />
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2 md:col-span-3 md:pl-3">
          <div className="text-[10px] font-medium uppercase tracking-[0.12em] text-zinc-600">
            导出 / 版式
          </div>
          <div className="h-14 rounded-lg border border-white/10 bg-white/[0.04] md:h-16" />
          <div className="h-9 rounded-md border border-white/10 bg-white/[0.03] md:h-10" />
          <div className="h-9 rounded-md border border-dashed border-white/15 bg-transparent md:h-10" />
        </div>
      </div>

      <p className="relative border-t border-white/5 py-2 text-center text-[11px] text-zinc-600 md:py-2.5 md:text-xs">
        拾光创作流示意 · 非真实数据
      </p>
    </div>
  );
}
