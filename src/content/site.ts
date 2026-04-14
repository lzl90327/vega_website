/**
 * 全站文案与结构配置。修改此处即可更新页面内容，无需改排版组件。
 * placeholder: true 表示对应媒体位为线框占位，后续可替换为真实截图。
 */

/** 全站主级 CTA 文案（展示型，无跳转） */
const PRIMARY_CTA = "打开创作工作台";

export type NavItem = {
  label: string;
  href: string;
};

/** 无真实登录：displayOnly 与主 CTA 同为展示型；hidden 不显示入口 */
export type NavLoginConfig =
  | { mode: "hidden" }
  | { mode: "displayOnly"; label: string };

export type CapabilityItem = {
  icon: "search" | "pen" | "layout" | "sparkles" | "link" | "cloud";
  name: string;
  desc: string;
};

/** Pipeline 图标：收集 / 清洗归集 / 辅助创作 / 分发 */
export type PipelineStepIcon = "inbox" | "layers" | "sparkles" | "send";

export type PipelineStep = {
  id: string;
  icon: PipelineStepIcon;
  title: string;
  desc: string;
  /** 每段 2–3 条要点 */
  bullets: readonly [string, string] | readonly [string, string, string];
};

export type PainCard = {
  title: string;
  desc: string;
};

export type WhyPoint = {
  title: string;
  desc: string;
  icon: "layers" | "database" | "activity";
};

export type Testimonial = {
  quote: string;
  /** 示例场景说明，不作为真实用户背书 */
  scenario: string;
};

export type FooterLink = {
  label: string;
  /** 空字符串表示暂不展示；仅 http(s)/mailto/tel 视为可公开跳转 */
  href: string;
};

export type FooterColumn = {
  title: string;
  links: FooterLink[];
};

/** Footer 仅渲染「可证实」的外链；哈希占位一律不通过 */
export function isValidFooterLink(href: string | undefined | null): boolean {
  if (href == null || !String(href).trim()) return false;
  const h = href.trim();
  if (/^https?:\/\//i.test(h)) return true;
  if (/^mailto:/i.test(h)) return true;
  if (/^tel:/i.test(h)) return true;
  return false;
}

export const site = {
  meta: {
    title: "拾光 — 从收集到分发的创作流",
    description:
      "拾光围绕收集、清洗归集、辅助创作与多平台分发，帮助创作者减少工具割裂与重复劳动。产品能力与开放时间以官方公告为准。",
  },

  brand: {
    name: "拾光",
    logoIcon: "sparkles" as const,
  },

  nav: {
    items: [
      { label: "理念", href: "#philosophy" },
      { label: "工作流", href: "#pipeline" },
      { label: "优势", href: "#why" },
      { label: "能力", href: "#capabilities" },
      { label: "反馈示例", href: "#trust" },
    ] satisfies NavItem[],
    /** 改为 `{ mode: "hidden" }` 可从导航中完全隐藏「登录」 */
    login: { mode: "displayOnly", label: "登录" } satisfies NavLoginConfig,
    navCtaLabel: PRIMARY_CTA,
  },

  hero: {
    badge: "AI 创作工作台 · 预览",
    titleLines: ["从灵感到成品，", "一站式重塑创作流"],
    titleGradientSpan: "创作流",
    /** 首屏主说明：价值一句 */
    descriptionLead:
      "剪藏、归集、写作与分发在同一条流里完成，拾光用 AI 把关键环节接在同一上下文。",
    /** 首屏次行小字：节奏 / 合规 */
    descriptionNote: "具体能力与开放时间以官方说明为准。",
    primaryCta: PRIMARY_CTA,
    /** 指向页内真实区块，非外链 */
    secondaryCta: { label: "了解 AI 辅助能力", href: "#capabilities" as const },
    primaryCtaDisplayOnly: true,
  },

  philosophy: {
    sectionId: "philosophy",
    quoteLines: [
      { before: "不要让", highlight: "工具的割裂", after: "，" },
      { before: "阻断", highlight: "灵感的流淌", after: "。" },
    ],
    painPoints: [
      {
        title: "繁复的应用切换",
        desc: "从构思笔记到写作工具，再到排版软件，你的思绪在频繁的 Tab 切换中逐渐耗尽。",
      },
      {
        title: "灵感碎片难以收敛",
        desc: "随手记录的想法零散分布在不同工具里，当真正需要时，却往往无从找起。",
      },
      {
        title: "发布环节阻力重重",
        desc: "每次成文后的格式调整与多平台分发，占据了创作者本该用于深度思考的宝贵时间。",
      },
    ] satisfies PainCard[],
  },

  pipeline: {
    sectionId: "pipeline",
    title: "Brief 一致的四段工作流",
    subtitle:
      "从收集、清洗归集、辅助创作到多平台分发，形成可复述的闭环叙事；以下为各阶段要点摘要。",
    steps: [
      {
        id: "01",
        icon: "inbox",
        title: "收集",
        desc: "把信息与素材从多渠道汇入同一工作区，减少遗漏与反复搬运。",
        bullets: [
          "支持网页剪藏、文件与碎片化记录等多源汇入",
          "为条目保留来源与时间线索，便于回溯核对",
          "先汇聚再处理，避免在多个应用间来回拷贝",
        ],
      },
      {
        id: "02",
        icon: "layers",
        title: "清洗归集",
        desc: "去重、整理与结构化归集，让素材从「堆在一起」变为「找得到、用得上」。",
        bullets: [
          "去重与版本合并，降低噪声与重复劳动",
          "标签、主题与元数据整理，形成可检索结构",
          "将零散素材归并为可复用的知识单元",
        ],
      },
      {
        id: "03",
        icon: "sparkles",
        title: "辅助创作",
        desc: "在同一上下文中完成起草、扩写、润色与结构辅助，减少语境切换。",
        bullets: [
          "起草与扩写连贯进行，保持思路不断线",
          "润色与语气统一，帮助全文风格一致",
          "结构辅助补齐段落衔接与篇章逻辑提示",
        ],
      },
      {
        id: "04",
        icon: "send",
        title: "多平台分发",
        desc: "面向不同平台的格式适配与发布准备，降低手动排版与重复分发成本。",
        bullets: [
          "一次编排，多格式导出与版式适配",
          "按平台规范预处理标题、摘要与封面区",
          "减少重复粘贴与格式返工时间",
        ],
      },
    ] satisfies PipelineStep[],
  },

  why: {
    sectionId: "why",
    eyebrow: "一体化优势",
    title: "为何选择拾光？",
    body: "在「拾光」中，AI 不再是一个突兀的聊天气泡，而是如同水银泻地般融入每一个环节。工具隐去，唯有创作本身。",
    points: [
      {
        title: "零上下文切换",
        desc: "原生集成的参考库，让边查边写成为可能。不再为寻找资料而打断思路。",
        icon: "layers",
      },
      {
        title: "知识资产积累",
        desc: "每一条引用和笔记自动关联，形成网状结构，让孤立的内容产生化学反应。",
        icon: "database",
      },
      {
        title: "智能意图感知",
        desc: "不仅仅是对话框。AI 会根据你的上下文自动提供修辞建议与结构重组。",
        icon: "activity",
      },
    ] satisfies WhyPoint[],
    wireframe: {
      placeholder: true,
      label: "IDE Placeholder",
    },
  },

  capabilities: {
    sectionId: "capabilities",
    title: "全能的工具箱",
    subtitle: "不只是文字编辑器，更是你的个人知识库与分发中枢",
    chips: [
      "智能配图",
      "多语言润色",
      "结构化图谱",
      "长文拆解",
      "排版净化",
      "素材穿梭机",
      "SEO 标题助手",
      "自动化流",
    ],
    items: [
      {
        icon: "search",
        name: "语义检索",
        desc: "不仅是搜词，更是搜意。基于大模型的向量搜索，让模糊记忆也能精准定位。",
      },
      {
        icon: "pen",
        name: "智能摘要",
        desc: "万字长文、碎片笔记，一键提炼核心要点，加速知识内化。",
      },
      {
        icon: "layout",
        name: "多格式导出",
        desc: "Markdown、PDF、图片长图... 你需要什么格式，它就变成什么格式。",
      },
      {
        icon: "sparkles",
        name: "风格克隆",
        desc: "喂给它你的历史作品，让 AI 续写的每一段文字，都带着你独特的呼吸感。",
      },
      {
        icon: "link",
        name: "无缝剪藏",
        desc: "浏览器插件、微信浮窗、系统分享，随时随地捕捉一闪而过的灵感火花。",
      },
      {
        icon: "cloud",
        name: "全平台同步",
        desc: "云端实时互通。电脑端排好的长文，手机端也能丝滑审阅。",
      },
    ] satisfies CapabilityItem[],
  },

  trust: {
    sectionId: "trust",
    eyebrow: "内测反馈示例",
    title: "使用感受示例（摘编）",
    subtitle:
      "以下为内测阶段的示例反馈摘编，用于说明产品方向与叙事，不代表任何用户规模或承诺效果。",
    /** 匿名/示例证言补充说明，避免被理解为已验证口碑 */
    anonymousFeedbackNote:
      "示例 / 非公开测试反馈摘编，非已验证的公开用户评价或背书。",
    testimonials: [
      {
        quote:
          "更连贯的写作流让我更容易进入状态；网状笔记结构对整理引用很友好。（示例措辞）",
        scenario: "独立写作场景",
      },
      {
        quote:
          "在结构调整上更贴近我想表达的重点，辅助更像工作流的一部分。（示例措辞）",
        scenario: "专栏写作场景",
      },
      {
        quote:
          "减少功能堆砌带来的干扰后，更关注内容本身；碎片时间也能推进草稿。（示例措辞）",
        scenario: "个人内容场景",
      },
    ] satisfies Testimonial[],
    sampleAttribution: "示例摘编",
  },

  finalCta: {
    title: "回归创作的纯粹。",
    bodyLines: [
      "把枯燥的排版、漫长的清理与繁琐的发布交给拾光，",
      "将所有的心智与热忱，留给真正有价值的创造。",
    ],
    primaryLabel: PRIMARY_CTA,
    footnote: "产品筹备中",
    displayOnly: true,
  },

  footer: {
    manifestoTitleLines: ["打破工具边界", "把注意力还给创作"],
    manifestoBody:
      "拾光致力于串联收集、归集、创作与分发。当前页面用于品牌与能力沟通，具体能力与开放时间以官方公告为准。",
    manifestoCta: PRIMARY_CTA,
    tagline:
      "面向创作流的一体化方向：减少工具割裂与重复劳动，让表达更连贯。",
    /** 暂无外链时保持空数组；有官网/邮箱后在此填写 http(s)/mailto */
    columns: [] as FooterColumn[],
    copyright: "拾光科技 (Shiguang Tech). All rights reserved.",
  },
};

export type SiteContent = typeof site;
