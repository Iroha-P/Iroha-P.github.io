# Portfolio Covers & Visual Upgrade Brief (`work/`)

本目录供外部 GPT **仅用于读取参考规范与生成封面图片**，不要修改任何网站 HTML/CSS/JS 代码；生图完成后统一存入 `work/covers/`，再交接由本工作区继续接入上线。

- **项目根目录**：`/Users/iroha-p/Documents/ChatGPT/Project/iroha-portfolio/site`
- **本工作目录**：`/Users/iroha-p/Documents/ChatGPT/Project/iroha-portfolio/site/work`
- **封面输出目录**：`/Users/iroha-p/Documents/ChatGPT/Project/iroha-portfolio/site/work/covers/`

---

## 一、全站审美红线与参考基准

### 必须对齐的正面参考（站内现有实拍）
1. `../assets/code-island.png` — **暗黑极客产品落地页风**：纯黑/深紫底 + 右侧暗调真实 GitHub/产品界面截图 + 左下角利落排版与按钮，零廉价感。
2. `../assets/minibox.png` — **鲜明撞色平面落地页风（Neo-brutalism）**：强烈对比色块 + 清晰主标题 + 右侧干净窗口框住真实工具界面。
3. `../assets/hero-airi-character-original.png` — **清晰主视觉 + 底部水晶毛玻璃 4 节点闭环面板**。
4. 参考网站：`https://few.io/launches`（鲜明品牌色底座 + 精致产品展示构图 + 暗紫 `#0c0414` 与薄荷绿 `#02c39d` 点缀）。

### 严格禁止（踩雷清单）
- **禁止“AI 味”廉价 3D 渲染**（例如发光玻璃香水瓶、抽象水晶棱镜、科幻发光大脑/机器人、强行霓虹赛博光束）。
- **禁止生成乱码文字**：画面中若出现文字，仅使用极简准确的英文/数字或基于真实界面截图。
- **禁止编造任何未验证的商业指标或夸大宣传**。

---

## 二、需要准备/生成的封面清单（统一放入 `work/covers/`）

所有图片推荐 **16:10 或 16:9 横图**（如 `1440×900` 或 `1440×810`，PNG/JPG 均可）。

| 输出文件名 | 对应项目 / 模块 | 获取方式建议 | 接入目标页面 |
| :--- | :--- | :--- | :--- |
| `work/covers/seame.png` | **SeaMe AI 电商工具平台**（海艺互娱实习） | **优先实拍**：直接打开 `https://www.seame.com.cn/` 截取 `1440×900` 官网首页，或在其真实前端截图外叠加鲜明暗紫/钴蓝展示框 | `casebook.html`、`launches.html`、`cases/ecommerce-ai-tools.html` |
| `work/covers/careerpilot.png` | **职航 CareerPilot**（星火杯全球总决赛二等奖） | 基于真实底座截图 `../assets/gradloop-public-qa.png`，用 GPT 按 Code Island / MiniBox 落地页风重塑封面 | `casebook.html`、`launches.html`、`cases/careerpilot.html` |
| `work/covers/ascend-rag.png` | **华为昇腾 RAGSDK 开源贡献**（PR #130 / #172） | 优先结合 `https://gitcode.com/Ascend/RAGSDK/pull/130` 真实页面截图，用 GPT 合成暗黑开发者风格封面 | `how-i-work.html`（`#contributions`） |
| `work/covers/strategy.png` | **产品判断「把策略想清楚」**（AI 产品方法论） | 用 GPT 按 Linear / Stripe / Figma 扁平平面编辑风生成三阶段决策蓝图封面 | `how-i-work.html`（`#approach`） |
| `work/covers/multimodal-qc.png` | **MultiModal-QC 工业多模态质检**（可选） | 当前已还原为真实截图 `../assets/multimodal-qc.png`；若要美化，仅做鲜明对比底框与暗黑科技修饰，保留真实界面 | `launches.html`、`cases/multimodal-qc.html` |

> 其余封面（`airi-gemma.png`、`hero-airi-character-original.png`、`minibox.png`、`code-island.png`、`image2-local-studio.png`、`gradloop-public-qa.png`）已确认满意，保持原样即可。

---

## 三、各封面真实业务事实与 GPT 绘图 Prompt

### 1. `work/covers/ascend-rag.png`（华为昇腾 RAGSDK 开源贡献）
- **真实事实**：仓库 `Ascend/RAGSDK`（GitCode）；`PR #130`（教培数学 RAG 最佳实践，已合并 Merged）；`PR #172`（RAGSDK 原生问答链路增强，CI 通过，昇腾 910B3 21 项单测通过）。
- **推荐 Prompt**：
  ```text
  Design a crisp, authentic dark-mode developer landing-page hero screenshot (16:9 landscape, 1440x810) inspired by Linear, Vercel, and Code Island — strictly flat modern UI & editorial typography, NO glossy 3D AI art, NO neon sci-fi cliches.
  - Background: Matte obsidian-black (#0b0a10) with a subtle dark indigo-violet glow on the right edge and faint 1px architectural grid lines.
  - Right / Background visual: A dimmed, realistic dark GitHub/GitCode pull-request window cropped subtly on the right, showing a clean mint-green "Merged" pill badge ("PR #130") and neat monospace unit-test output ("Ascend 910B3 · 21 passed").
  - Left foreground: Small mint-green uppercase label "● HUAWEI ASCEND · OPEN SOURCE", bold crisp white sans-serif title "Ascend / RAGSDK", clean muted gray subtitle "Math RAG Best Practice & Native Retrieval Pipeline on 910B3", and two sharp flat UI badges ("PR #130 Merged" in mint green, "PR #172 CI Passed" in subtle outline).
  - Style: Looks 100% like an authentic designer-built open-source product website screenshot.
  ```

### 2. `work/covers/strategy.png`（产品判断「把策略想清楚」）
- **真实事实**：三大 AI 产品核心原则——① 先收窄问题，用统一骨架降本（880 行 Prompt 统一 6 类工具 / 纯文本 MVP）；② 切分「模型生成」与「确定性规则/工程」边界（防幻觉门控 / 冲突审核台 / 透明代理计费）；③ 保留固定评测集与无提升结论（n=173 89.02% Acc / 固定 5 例未获提升保留 Base）。
- **推荐 Prompt**：
  ```text
  Design a sleek, Swiss-editorial dark-mode web product hero banner (16:9 landscape, 1440x810) for an AI Product Manager portfolio — strictly crisp flat graphic & UI design like Linear, Stripe, or Figma, NO 3D prisms, NO sci-fi glowing brains.
  - Background: Deep midnight plum-black (#0c0617) with a restrained cobalt-to-mint top ambient gradient and crisp subtle 1px hairline grid.
  - Center layout: A clean horizontal 3-card product decision architecture diagram linked by thin minimal arrows:
    1. "01 FRAME" — Narrow Scope & Unified Skeleton (indigo tag)
    2. "02 GUARD" — Split LLM Generation vs. Hard Rules (violet tag)
    3. "03 VERIFY" — Fixed Baseline & Honest Eval (mint tag "89.02% Acc")
  - Typography & framing: Generous whitespace, razor-sharp 1px translucent card borders, authentic modern SaaS web screenshot aesthetic.
  ```

### 3. `work/covers/careerpilot.png`（职航 CareerPilot）
- **真实事实**：星火杯全球总决赛二等奖；三人团队负责人；独立完成除评测外全部 Agent 状态流编排；核心卖点为「锚定真实履历证据 + 严禁无来源扩写 + 人工确认流转 + 20 条固定 Badcase 回归集」；真实检索底座界面见 `../assets/gradloop-public-qa.png`。
- **推荐 Prompt**（建议把 `../assets/gradloop-public-qa.png` 作为参考图附给 GPT）：
  ```text
  Design a vibrant, modern C-end AI product landing-page hero screenshot (16:9 landscape, 1440x810) inspired by Code Island and MiniBox website hero covers — authentic editorial web UI design, NO generic 3D AI robot illustrations.
  - Background: High-contrast split dark-emerald (#091e24) and deep indigo backdrop with sharp emerald-mint (#02c39d) graphic accents.
  - Left column: Clean uppercase tag "EVIDENCE-GROUNDED INTERVIEW AGENT", bold white geometric sans-serif title "CareerPilot", concise subtitle, and two sharp badges ("Zero Hallucination" & "20-Case Regression").
  - Right column: A crisp modern desktop browser window displaying a structured resume-to-interview Q&A interface with highlighted source citations and a mint-green "Human Confirmed" status bar.
  - Style: Looks like a real shipped startup website hero screenshot, ultra-crisp flat graphics and sharp typography.
  ```

### 4. `work/covers/seame.png`（SeaMe AI 电商工具平台）
- **优先方案**：直接在本地浏览器打开 `https://www.seame.com.cn/`，以 `1440×900` 分辨率截取首页首屏保存为 `work/covers/seame.png`。
- **若需再包装**：参考 `../assets/code-island.png` 的做法——将真实 SeaMe 官网首页截图放在右侧/背景，叠加暗紫-钴蓝高对比渐变蒙版，左侧放干净的 `SeaMe AI Studio` 标题、`6 Tool Categories · Unified Workbench` 标签与简洁装饰边框。

---

## 四、交接约定（给 GPT 的边界说明）

1. **职责边界**：本次仅需 **生成并输出封面图片文件**，存入 `/Users/iroha-p/Documents/ChatGPT/Project/iroha-portfolio/site/work/covers/`（优先：`ascend-rag.png`、`strategy.png`、`careerpilot.png`；若提供/合成了 SeaMe 封面也一并保存为 `seame.png`；如需美化 MultiModal-QC 框体可保存为 `multimodal-qc.png`）。
2. **禁止改代码**：**请勿修改** 任何 `.html`、`.css`、`.js`、测试文件或 `assets/` 现有文件；页面接入、响应式排版和本地测试校验会在图片交接后由主开发流程统一完成。
3. **交接汇报格式**：生图完成后，请列出生成的图片文件名、对应项目、图片尺寸（推荐 16:9 / 16:10 横图）以及参考了哪份原始素材，方便直接接入。
