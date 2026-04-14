"use client";

import { motion } from "framer-motion";
import {
  Activity,
  ArrowRight,
  Database,
  DownloadCloud,
  Inbox,
  Layers,
  LayoutTemplate,
  Link2,
  PenTool,
  Search,
  Send,
  Sparkles,
  User2,
  Zap,
} from "lucide-react";
import { site } from "@/content/site";
import type {
  CapabilityItem,
  PipelineStepIcon,
  WhyPoint,
} from "@/content/site";
import { useRevealMotion } from "@/lib/motion";
import { Button } from "@/components/site/Button";
import { Card } from "@/components/site/Card";
import { Chip } from "@/components/site/Chip";
import { Section } from "@/components/site/Section";
import { HeroWorkflowPreview } from "@/components/site/HeroWorkflowPreview";
import { WireframePlaceholder } from "@/components/site/WireframePlaceholder";

const viewportOnce = { once: true, margin: "-80px" as const };

function pipelineIcon(icon: PipelineStepIcon) {
  const cls = "h-6 w-6";
  switch (icon) {
    case "inbox":
      return <Inbox className={cls} />;
    case "layers":
      return <Layers className={cls} />;
    case "sparkles":
      return <Sparkles className={cls} />;
    case "send":
      return <Send className={cls} />;
  }
}

function whyIcon(point: WhyPoint["icon"]) {
  const cls = "h-5 w-5 text-cyan-400";
  switch (point) {
    case "layers":
      return <Layers className={cls} />;
    case "database":
      return <Database className={cls} />;
    case "activity":
      return <Activity className={cls} />;
  }
}

function capabilityIcon(item: CapabilityItem["icon"]) {
  const cls = "h-5 w-5 stroke-[1.5]";
  switch (item) {
    case "search":
      return <Search className={cls} />;
    case "pen":
      return <PenTool className={cls} />;
    case "layout":
      return <LayoutTemplate className={cls} />;
    case "sparkles":
      return <Sparkles className={cls} />;
    case "link":
      return <Link2 className={cls} />;
    case "cloud":
      return <DownloadCloud className={cls} />;
  }
}

export function LandingPage() {
  const m = useRevealMotion();

  return (
    <div
      id="top"
      className="min-h-screen overflow-x-hidden bg-[#070709] text-zinc-100 selection:bg-cyan-500/30 selection:text-cyan-50"
    >
      <main className="flex flex-col items-center overflow-x-hidden">
        {/* Hero */}
        <section className="relative px-6 pt-28 pb-16 md:pt-40 md:pb-24">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#00F0FF]/10 via-[#111316] to-[#111316]" />

          <div className="relative z-10 mx-auto max-w-5xl space-y-5 text-center md:space-y-6">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={m.fadeUp}
              transition={m.transition(0.5, 0)}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm font-medium text-[#00F0FF]"
            >
              <Zap className="h-4 w-4" aria-hidden />
              <span>{site.hero.badge}</span>
            </motion.div>

            <motion.h1
              initial="hidden"
              animate="visible"
              variants={m.fadeUp}
              transition={m.transition(0.5, 0.08)}
              className="mx-auto max-w-4xl text-balance text-5xl font-bold tracking-tight md:text-7xl md:leading-tight"
            >
              {site.hero.titleLines[0]}
              <br className="hidden md:block" />
              {site.hero.titleLines[1].replace(site.hero.titleGradientSpan, "")}
              <span className="bg-gradient-to-r from-[#00F0FF] to-[#00A3FF] bg-clip-text text-transparent">
                {site.hero.titleGradientSpan}
              </span>
            </motion.h1>

            <motion.div
              initial="hidden"
              animate="visible"
              variants={m.fadeUp}
              transition={m.transition(0.5, 0.16)}
              className="mx-auto max-w-2xl space-y-2 text-center"
            >
              <p className="text-base leading-snug text-slate-300 md:text-lg md:leading-relaxed">
                {site.hero.descriptionLead}
              </p>
              <p className="text-sm leading-snug text-slate-500 md:text-[0.95rem] md:leading-relaxed">
                {site.hero.descriptionNote}
              </p>
            </motion.div>

            <motion.div
              initial="hidden"
              animate="visible"
              variants={m.fadeUp}
              transition={m.transition(0.5, 0.24)}
              className="flex flex-col items-center justify-center gap-3 pt-1 sm:flex-row sm:pt-2"
            >
              <Button
                variant="primary"
                className="w-full gap-2 rounded-full px-8 py-3.5 sm:w-auto"
                displayOnly={site.hero.primaryCtaDisplayOnly}
              >
                {site.hero.primaryCta}
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Button>
              <a
                href={site.hero.secondaryCta.href}
                className={
                  "inline-flex w-full items-center justify-center rounded-full bg-white/5 px-8 py-3.5 " +
                  "font-medium text-white transition-colors hover:bg-white/10 sm:w-auto " +
                  "focus-visible:ring-2 focus-visible:ring-cyan-400/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#070709] focus-visible:outline-none"
                }
              >
                {site.hero.secondaryCta.label}
              </a>
            </motion.div>

            <motion.div
              initial="hidden"
              animate="visible"
              variants={m.fadeUp}
              transition={m.transition(0.55, 0.28)}
              className="mx-auto mt-8 w-full max-w-5xl md:mt-10"
            >
              <HeroWorkflowPreview />
            </motion.div>
          </div>
        </section>

        {/* Philosophy / Pain — 承接首屏：同色渐变过渡，引语略收，宣言感让位给后续展开 */}
        <Section
          id={site.philosophy.sectionId}
          className="relative flex w-full flex-col items-center border-t border-white/5 bg-gradient-to-b from-[#070709] via-[#0a0c10] to-[#0b0d10] px-6 py-24 md:py-28"
        >
          <div className="pointer-events-none absolute top-8 left-4 select-none font-sans text-[140px] leading-none text-white/[0.035] md:left-16 md:top-14 md:text-[180px]">
            &ldquo;
          </div>

          <div className="relative mx-auto flex w-full max-w-4xl flex-col items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              variants={m.fadeUp}
              transition={m.transition(0.55, 0)}
              className="relative mb-14 max-w-3xl border-l-2 border-cyan-500/35 pl-6 text-center md:mb-16 md:pl-7 md:text-left"
            >
              <p className="text-2xl font-semibold tracking-tight text-white/85 md:text-4xl md:leading-tight">
                {site.philosophy.quoteLines.map((line, i) => (
                  <span key={i} className="block">
                    {line.before}
                    <span className="bg-gradient-to-r from-[#00F0FF] to-[#00A3FF] bg-clip-text text-transparent">
                      {line.highlight}
                    </span>
                    {line.after}
                  </span>
                ))}
              </p>
            </motion.div>

            <div className="mt-6 grid w-full grid-cols-1 gap-6 md:mt-8 md:grid-cols-3 md:gap-8">
              {site.philosophy.painPoints.map((point, i) => (
                <motion.div
                  key={point.title}
                  initial="hidden"
                  whileInView="visible"
                  viewport={viewportOnce}
                  variants={m.fadeUp}
                  transition={m.transition(0.45, i * 0.06)}
                >
                  <Card className="p-8">
                    <div className="mb-6 flex h-10 w-10 items-center justify-center rounded-lg bg-red-500/10 text-sm font-bold text-red-400">
                      0{i + 1}
                    </div>
                    <h3 className="mb-4 text-xl font-semibold text-white md:text-2xl">
                      {point.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-slate-400 md:text-base">
                      {point.desc}
                    </p>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </Section>

        {/* Pipeline — 偏紧凑的「机制说明」节拍 */}
        <Section
          id={site.pipeline.sectionId}
          className="relative w-full border-t border-white/5 bg-[#0b0d10] px-6 py-20 md:py-24"
        >
          <div className="mx-auto flex max-w-6xl flex-col items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              variants={m.fadeUp}
              transition={m.transition(0.45, 0)}
              className="mb-11 text-center md:mb-12"
            >
              <h2 className="mb-3 text-2xl font-semibold tracking-tight text-white md:mb-4 md:text-3xl">
                {site.pipeline.title}
              </h2>
              <p className="mx-auto max-w-lg text-sm leading-relaxed text-slate-400 md:text-base">
                {site.pipeline.subtitle}
              </p>
            </motion.div>

            <div className="relative flex w-full flex-col gap-4 md:flex-row md:gap-0">
              <div className="absolute top-1/2 right-[10%] left-[10%] hidden h-px -translate-y-1/2 bg-white/10 md:block" />

              {site.pipeline.steps.map((step, idx) => (
                <motion.div
                  key={step.id}
                  initial="hidden"
                  whileInView="visible"
                  viewport={viewportOnce}
                  variants={m.fadeScale}
                  transition={m.transition(0.45, idx * 0.1)}
                  className="relative z-10 flex flex-1 flex-col items-center p-6"
                >
                  <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-cyan-500/30 bg-[#121418] text-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.2)]">
                    {pipelineIcon(step.icon)}
                  </div>
                  <h3 className="mb-2 text-xl font-semibold text-white">
                    {step.title}
                  </h3>
                  <p className="mb-4 text-center text-sm text-slate-400">
                    {step.desc}
                  </p>
                  <ul className="max-w-xs list-inside list-disc space-y-1.5 text-left text-xs text-slate-500 md:text-sm">
                    {step.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>
        </Section>

        {/* Why — 中轴章节：略增留白与分隔 */}
        <Section
          id={site.why.sectionId}
          className="w-full border-t border-white/5 bg-[#090b0e] px-6 py-32 md:py-[8.5rem]"
        >
          <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-16 lg:grid-cols-2">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              variants={m.fadeX(-1)}
              transition={m.transition(0.55, 0)}
            >
              <span className="mb-4 block text-xs font-semibold tracking-wider text-cyan-500 uppercase">
                {site.why.eyebrow}
              </span>
              <h2 className="mb-6 text-3xl font-semibold tracking-tight text-white md:text-4xl">
                {site.why.title}
              </h2>
              <p className="mb-10 max-w-lg text-slate-400">{site.why.body}</p>

              <div className="space-y-8">
                {site.why.points.map((point) => (
                  <div key={point.title} className="flex gap-4">
                    <div className="mt-1 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg border border-cyan-500/20 bg-cyan-900/30">
                      {whyIcon(point.icon)}
                    </div>
                    <div>
                      <h3 className="mb-2 text-xl font-semibold text-white">
                        {point.title}
                      </h3>
                      <p className="text-slate-500">{point.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              variants={m.fadeX(1)}
              transition={m.transition(0.55, 0.08)}
            >
              {site.why.wireframe.placeholder ? (
                <WireframePlaceholder label={site.why.wireframe.label} />
              ) : null}
            </motion.div>
          </div>
        </Section>

        {/* Capabilities — 深色功能带：中等体量 */}
        <Section
          id={site.capabilities.sectionId}
          className="relative w-full border-t border-white/5 bg-[#070709] py-26 md:py-30"
        >
          <div className="pointer-events-none absolute top-1/2 left-1/2 h-[400px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-900/5 blur-[120px]" />

          <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-12">
            <div className="mx-auto mb-14 max-w-2xl px-6 text-center md:mb-16">
              <motion.h2
                initial="hidden"
                whileInView="visible"
                viewport={viewportOnce}
                variants={m.fadeUp}
                transition={m.transition(0.45, 0)}
                className="mb-3 text-3xl font-semibold tracking-tight text-white md:mb-4 md:text-4xl"
              >
                {site.capabilities.title}
              </motion.h2>
              <motion.p
                initial="hidden"
                whileInView="visible"
                viewport={viewportOnce}
                variants={m.fadeUp}
                transition={m.transition(0.45, 0.06)}
                className="text-base leading-relaxed text-zinc-400 md:text-lg"
              >
                {site.capabilities.subtitle}
              </motion.p>
            </div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              variants={{
                hidden: {},
                visible: {
                  transition: { staggerChildren: m.reduce ? 0 : 0.04 },
                },
              }}
              className="mx-auto mb-16 flex max-w-4xl flex-wrap items-center justify-center gap-4"
            >
              {site.capabilities.chips.map((tag) => (
                <motion.div
                  key={tag}
                  variants={m.fadeScale}
                  transition={m.transition(0.35, 0)}
                >
                  <Chip>{tag}</Chip>
                </motion.div>
              ))}
            </motion.div>

            <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2 md:gap-8 lg:grid-cols-3">
              {site.capabilities.items.map((cap, index) => (
                <motion.div
                  key={cap.name}
                  initial="hidden"
                  whileInView="visible"
                  viewport={viewportOnce}
                  variants={m.fadeUp}
                  transition={m.transition(0.45, index * 0.05)}
                  className="group rounded-2xl border border-white/5 bg-white/[0.01] p-8 transition-colors duration-500 hover:bg-white/[0.03]"
                >
                  <div className="mb-4 flex items-center gap-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-cyan-500/20 bg-cyan-950/30 text-cyan-400 transition-colors group-hover:bg-cyan-900/40">
                      {capabilityIcon(cap.icon)}
                    </div>
                    <h4 className="text-lg font-medium text-white">{cap.name}</h4>
                  </div>
                  <p className="font-light leading-relaxed text-zinc-400">
                    {cap.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </Section>

        {/* Trust — 辅助佐证：略收体量与标题声量 */}
        <Section
          id={site.trust.sectionId}
          className="relative w-full overflow-hidden border-t border-white/5 bg-[#0b0d10] px-6 py-18 md:py-22"
        >
          <div className="pointer-events-none absolute top-0 right-0 -z-10 h-96 w-96 rounded-full bg-cyan-900/10 blur-[100px]" />

          <div className="mx-auto flex max-w-6xl flex-col items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              variants={m.fadeUp}
              transition={m.transition(0.45, 0)}
              className="mb-11 text-center md:mb-12"
            >
              <span className="mb-3 block text-xs font-semibold tracking-wider text-cyan-500 uppercase">
                {site.trust.eyebrow}
              </span>
              <h2 className="mb-3 text-2xl font-semibold tracking-tight text-white md:mb-4 md:text-3xl">
                {site.trust.title}
              </h2>
              <p className="mx-auto max-w-xl text-slate-400">
                {site.trust.subtitle}
              </p>
              <p className="mx-auto mt-4 max-w-2xl border border-white/10 bg-white/[0.02] px-4 py-3 text-center text-xs leading-relaxed text-slate-500 md:text-sm">
                {site.trust.anonymousFeedbackNote}
              </p>
            </motion.div>

            <div className="grid w-full grid-cols-1 gap-8 md:grid-cols-3">
              {site.trust.testimonials.map((item, idx) => (
                <motion.div
                  key={`${item.scenario}-${idx}`}
                  initial="hidden"
                  whileInView="visible"
                  viewport={viewportOnce}
                  variants={m.fadeUp}
                  transition={m.transition(0.5, idx * 0.08)}
                >
                  <Card className="relative p-8">
                    <div className="absolute top-4 left-6 font-sans text-4xl text-cyan-500/20">
                      &ldquo;
                    </div>
                    <p className="relative z-10 mb-8 italic text-slate-300">
                      {item.quote}
                    </p>
                    <div className="flex items-center gap-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white/40">
                        <User2 className="h-5 w-5" aria-hidden />
                      </div>
                      <div>
                        <h4 className="text-left font-medium text-white">
                          {site.trust.sampleAttribution}
                        </h4>
                        <p className="text-xs text-slate-500">
                          场景：{item.scenario}
                        </p>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </Section>

        {/* Final CTA — 收尾略抬高，形成落点 */}
        <Section className="relative flex w-full justify-center border-t border-white/5 bg-[#070709] py-32 md:py-40">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(34,211,238,0.05)_0%,transparent_60%)]" />

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            variants={m.fadeScale}
            transition={m.transition(0.5, 0)}
            className="relative z-10 mx-auto flex max-w-4xl flex-col items-center gap-8 px-6 text-center"
          >
            <h2 className="text-4xl font-semibold tracking-tight text-white md:text-5xl md:leading-tight">
              {site.finalCta.title}
            </h2>
            <p className="max-w-2xl text-xl font-light leading-relaxed text-zinc-400">
              {site.finalCta.bodyLines[0]}
              <br className="hidden md:block" />
              {site.finalCta.bodyLines[1]}
            </p>
            <div className="mt-2">
              <Button
                variant="primary"
                className="gap-2 rounded-full px-8 py-3.5 text-lg font-semibold"
                displayOnly={site.finalCta.displayOnly}
              >
                {site.finalCta.primaryLabel}
                <ArrowRight className="h-5 w-5" aria-hidden />
              </Button>
              {site.finalCta.footnote ? (
                <p className="mt-6 text-sm tracking-wide text-zinc-600">
                  {site.finalCta.footnote}
                </p>
              ) : null}
            </div>
          </motion.div>
        </Section>
      </main>
    </div>
  );
}
