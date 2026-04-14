# 拾光（VEGA）官网单页

Next.js App Router + TypeScript + Tailwind CSS v4 + framer-motion 实现的官方宣传单页，版式与配色对齐 Figma Make 定稿：[VEGA 官网](https://www.figma.com/make/MJm8tAL6ptmfa0hLidSfMZ/VEGA-%E5%AE%98%E7%BD%91)。

## 项目路径

- 本地目录：`/Users/zuolin1/vega_website`（或你克隆后的仓库根目录）

## 启动

```bash
cd vega_website
npm install
npm run dev
```

浏览器打开 [http://localhost:3000](http://localhost:3000)。

生产构建：

```bash
npm run build
npm start
```

## 修改文案与导航

所有面向用户的文案、导航锚点、能力列表、卡片与页脚链接集中在：

`src/content/site.ts`

- **导航**：编辑 `site.nav.items`（`href` 需与页面中 `Section` 的 `id` 一致，例如 `#philosophy`、`#pipeline`）。
- **各区块**：`hero`、`philosophy`、`pipeline`、`why`、`capabilities`、`trust`、`finalCta`、`footer` 等字段对应页面上各模块。
- **占位图**：`site.why.wireframe.placeholder` 为 `true` 时表示使用线框占位组件，便于后续替换为真实截图。

页面结构与动效在 `src/components/landing/LandingPage.tsx`；基础 UI 在 `src/components/site/`（`Nav`、`Section`、`Card`、`Chip`、`Button`、`Footer`、`WireframePlaceholder`）。

## 与 Figma 的差异说明

- **导航**：定稿源文件中曾出现 `#pricing` / 「价格方案」等入口；按需求已移除定价相关区块与链接，导航改为与实际上线区块一致（理念 / 工作流 / 优势 / 能力 / 口碑）。
- **主 CTA**：导航、Hero、收尾与页脚主按钮统一为「开始使用」等**展示型**按钮（`aria-disabled`，无虚假外链），hover / focus / active 样式保留。
- **字体**：使用 `next/font` 加载 **Inter** + **Noto Sans SC**，保证中英文均为无衬线栈，避免宋体回退。

## 脚本

| 命令        | 说明        |
| ----------- | ----------- |
| `npm run dev`   | 开发服务    |
| `npm run build` | 生产构建    |
| `npm run start` | 启动生产服务 |
| `npm run lint`  | ESLint      |
