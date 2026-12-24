<div align="center">

# Wednesday / Iroha-P

**AI 产品与 Agent 应用开发**<br>
AI Products &amp; Agent Development

<a href="https://iroha-p.github.io/"><img src="assets/resume.svg" width="142" height="34" alt="个人简历 · Résumé"></a>
<a href="https://iroha-p.github.io/experience/"><img src="assets/portfolio.svg" width="152" height="34" alt="3D 作品集 · 3D Portfolio"></a>

[精选案例 · Cases](https://iroha-p.github.io/casebook.html)　·　[九个项目 · 9 Projects](https://iroha-p.github.io/launches.html)

</div>

[简历版](https://iroha-p.github.io/)记录项目背景、设计取舍与验证方法。[3D 作品集](https://iroha-p.github.io/experience/)收录九个项目的演示。

The [résumé site](https://iroha-p.github.io/) explains the problem, design decisions and testing behind each project. The [3D portfolio](https://iroha-p.github.io/experience/) features demos of all nine.

[精选项目 · Featured](#featured) · [技术专题 · Engineering](#engineering) · [更多作品 · More](#more)

<a id="featured"></a>

## 精选项目 · Featured Projects

<h3>EGAgent</h3>
<a href="https://iroha-p.github.io/cases/egagent.html">
  <img src="experience/covers/egagent.jpg" align="right" width="32%" alt="EGAgent 跨境商品审核封面">
</a>
<p><strong>跨境商品审核 · Listing Review</strong></p>
<p>核对商品材料，追溯驳回原因，让运营人员能向商家解释审核结果。</p>
<p>Reviewers can trace a rejection to the product documents and rules that explain it, then share the reason with the seller.</p>
<p><a href="https://iroha-p.github.io/cases/egagent.html">产品复盘 · Case study</a> · <a href="https://iroha-p.github.io/projects/egagent/">产品官网 · Product site</a> · <a href="https://iroha-p.github.io/demo/egagent/">试审一件商品 · Try a review</a></p>
<br clear="all">

<h3>SeaMe AI</h3>
<a href="https://iroha-p.github.io/cases/ecommerce-ai-tools.html">
  <img src="assets/seame-cover.png" align="right" width="32%" alt="SeaMe AI 电商 AI 工具平台封面">
</a>
<p><strong>电商 AI 工具平台 · E-commerce Tools</strong></p>
<p>为六类生成工具统一操作流程，让用户找回中断的任务，让团队看清每次生成的成本。</p>
<p>Six creative tools share a workflow so users can resume interrupted tasks and teams can track the cost of each generation.</p>
<p><a href="https://iroha-p.github.io/cases/ecommerce-ai-tools.html">产品复盘 · Case study</a> · <a href="https://www.seame.com.cn/">SeaMe 官方市集 · Marketplace</a></p>
<br clear="all">

<h3>GradLoop</h3>
<a href="https://iroha-p.github.io/projects/gradloop/">
  <img src="assets/gradloop-public-qa.png" align="right" width="32%" alt="GradLoop 公开合成资料问答界面">
</a>
<p><strong>RAG 学习与面试训练 Agent · Study &amp; Interview Coach</strong></p>
<p>证据引用、LangGraph 工作流、人工确认与学习复盘。应用工程与模型实验独立维护。</p>
<p>The LangGraph workflow cites sources, pauses for confirmation and supports study reviews. The app and model experiments live in separate repositories.</p>
<p><code>RAG</code> <code>LangGraph</code> <code>FastAPI / SSE</code></p>
<p><a href="https://iroha-p.github.io/projects/gradloop/">项目介绍 · Overview</a> · <a href="https://iroha-p.github.io/demo/gradloop/">公开 Demo · Demo</a><br><a href="https://github.com/Iroha-P/gradloop-ragsdk-omni">应用源码 · App code</a> · <a href="https://github.com/Iroha-P/gradloop-ragsdk-omni-training">模型实验 · Experiments</a></p>
<br clear="all">

<h3>职航 CareerPilot</h3>
<a href="https://iroha-p.github.io/cases/careerpilot.html">
  <img src="assets/careerpilot-interview.png" align="right" width="32%" alt="CareerPilot 模拟面试演示，围绕候选人的项目经历追问">
</a>
<p><strong>求职训练 · Interview Prep</strong></p>
<p>基于 GradLoop 构建求职流程，用 20 条固定用例检查简历改写是否引入无来源的经历。</p>
<p>Built on GradLoop, CareerPilot uses 20 regression cases to check whether résumé rewrites invent experience.</p>
<p><a href="https://iroha-p.github.io/cases/careerpilot.html">产品复盘 · Case study</a></p>
<br clear="all">

<h3>AIRI Memory Agent</h3>
<a href="https://iroha-p.github.io/airi-gemma/">
  <img src="assets/airi-gemma.png" align="right" width="32%" alt="AIRI Gemma 本地部署与记忆 Agent 展示页">
</a>
<p><strong>本地优先的长期记忆 Agent · Local-First Memory</strong></p>
<p>基于 AIRI 的扩展，探索长期记忆、RAG、知识审核与 LoRA 候选数据链路。</p>
<p>This AIRI extension explores long-term memory, retrieval, knowledge review and the selection of training examples for LoRA.</p>
<p><code>Gemma / Ollama</code> <code>Memory</code> <code>RAG</code></p>
<p><a href="https://iroha-p.github.io/airi-gemma/">项目介绍 · Overview</a> · <a href="https://github.com/Iroha-P/airi-gemma">扩展仓库 · Extension</a> · <a href="https://github.com/moeru-ai/airi">AIRI 上游 · Upstream</a></p>
<br clear="all">

<h3>MultiModal-QC</h3>
<a href="https://iroha-p.github.io/MultiModal-QC/">
  <img src="assets/multimodal-qc.png" align="right" width="32%" alt="MultiModal-QC 工业多模态质检展示页">
</a>
<p><strong>工业图文质检与模型微调 · Visual Inspection</strong></p>
<p>Qwen2-VL + QLoRA 缺陷识别与描述，结合传统分类基线、Agent Pipeline 和检测记录。</p>
<p>A QLoRA-adapted Qwen2-VL model identifies and describes defects. The project includes a classification baseline, an agent workflow and inspection records.</p>
<p><code>Qwen2-VL</code> <code>QLoRA</code> <code>Gradio</code></p>
<p><a href="https://iroha-p.github.io/MultiModal-QC/">项目介绍 · Overview</a> · <a href="https://github.com/Iroha-P/MultiModal-QC">源码与评测 · Code &amp; evaluation</a></p>
<br clear="all">

<a id="more"></a>

## 更多作品 · More Projects

<h3>MiniBox</h3>
<a href="https://iroha-p.github.io/MiniBox/">
  <img src="assets/minibox.png" align="right" width="32%" alt="MiniBox 语音聊天工作台与 ESP32-S3 展示页">
</a>
<p><strong>角色语音交互与实体硬件 · Voice &amp; Hardware</strong></p>
<p>串联语音输入、LLM 对话与 GPT-SoVITS 语音合成，并接入 ESP32-S3 实体设备。</p>
<p>MiniBox connects voice input, an LLM and GPT-SoVITS speech synthesis to an ESP32-S3 device.</p>
<p><code>GPT-SoVITS</code> <code>LLM</code> <code>ESP32-S3</code></p>
<p><a href="https://iroha-p.github.io/MiniBox/">项目介绍 · Overview</a> · <a href="https://github.com/Iroha-P/MiniBox">源码与演示 · Code &amp; demo</a></p>
<br clear="all">

<h3>Code Island</h3>
<a href="https://iroha-p.github.io/Code-Island/">
  <img src="assets/code-island.png" align="right" width="32%" alt="Code Island Windows 桌面状态工具展示页">
</a>
<p><strong>Windows AI Coding 桌面工具 · Coding Assistant for Windows</strong></p>
<p>在桌面集中查看 AI 编程助手状态、处理权限请求，并接收任务完成提醒。</p>
<p>Monitor AI coding assistants, respond to permission requests and get notified when a task finishes, all from the Windows desktop.</p>
<p><code>Windows</code> <code>.NET / WPF</code> <code>Agent Hooks</code></p>
<p><a href="https://iroha-p.github.io/Code-Island/">项目介绍 · Overview</a> · <a href="https://github.com/Iroha-P/Code-Island">源码与下载 · Code &amp; download</a></p>
<br clear="all">

<h3>Image2 Local Studio</h3>
<a href="https://iroha-p.github.io/image2-local-studio/">
  <img src="assets/image2-local-studio.png" align="right" width="32%" alt="Image2 Local Studio 生图工作台与 Prompt Skill 展示页">
</a>
<p><strong>本地 API 生图工作台 · Image Generation Studio</strong></p>
<p>整合生图参数、中文 Prompt Skills、本地超分和图片墙，API 配置保存在本机。</p>
<p>Manage generation settings, Chinese prompt skills, local upscaling and an image gallery in one place. API settings stay on your machine.</p>
<p><code>Node.js</code> <code>Image API</code> <code>Prompt Skills</code></p>
<p><a href="https://iroha-p.github.io/image2-local-studio/">项目介绍 · Overview</a> · <a href="https://github.com/Iroha-P/image2-local-studio">源码与启动 · Code &amp; setup</a></p>
<br clear="all">

预览图来自公开演示或项目展示页。各仓库分别说明了在线演示、功能实现与模型评测的范围。

Previews come from public demos and project pages. Each repository documents what the demo covers, which features are implemented and how models were evaluated.

<a id="engineering"></a>

## 技术专题 · Engineering Notes

GradLoop 的四篇技术笔记涵盖系统架构、检索、工作流和模型评测。<br>
Four GradLoop guides cover the architecture, retrieval, workflows and model evaluation.

| 专题 · Guide | 主要内容 · Topics |
| --- | --- |
| [项目与架构 · Architecture](https://iroha-p.github.io/projects/gradloop/) | 产品定位、六层职责与工程边界<br>Product goals, six architectural layers and their responsibilities |
| [知识与 RAG · Retrieval](https://iroha-p.github.io/projects/gradloop/rag.html) | 资料摄取与隐私分区、BM25、证据门控、RAGSDK 适配<br>Ingestion, privacy boundaries, BM25, evidence checks and RAGSDK integration |
| [Agent 工作流 · Workflows](https://iroha-p.github.io/projects/gradloop/agent.html) | 状态图、固定工具、人工中断、检查点与 SSE<br>State graphs, predefined tools, human review, checkpoints and SSE |
| [模型与评测 · Evaluation](https://iroha-p.github.io/projects/gradloop/models.html) | 数据划分、昇腾上的 Base 与 LoRA 对照、协议差异与人工双评<br>Data splits, Base vs. LoRA on Ascend, protocol differences and two human reviewers |

公开演示使用合成语料。模型实验见[固定评测报告](https://github.com/Iroha-P/gradloop-ragsdk-omni-training/blob/main/docs/stage-b-npu-results-2026-07-29.md)。项目单独标注 Fork 和上游扩展，分别报告连通性与模型效果。

The public demo uses synthetic data. See the [evaluation report](https://github.com/Iroha-P/gradloop-ragsdk-omni-training/blob/main/docs/stage-b-npu-results-2026-07-29.md) for model results. Forks and upstream extensions are identified separately, as are connectivity checks and model performance.

## 版本历史 · History

[版本历史 · All versions](https://iroha-p.github.io/history/) · [米白紫色版 · Cream &amp; Purple](https://iroha-p.github.io/history/cream-purple/) · [固定源码快照 · Snapshot](https://github.com/Iroha-P/Iroha-P.github.io/tree/5460a50b876b43fad25f5c81663b7f1f7adb086e)

## 仓库维护 · Maintenance

本站使用原生 HTML、CSS 和 JavaScript，通过 GitHub Pages 发布。<br>
This static site uses HTML, CSS and JavaScript and is published on GitHub Pages.

<details>
<summary><strong>本地预览与检查 · Local preview and checks</strong></summary>

安装 Node.js 后，在仓库根目录运行以下检查。<br>
Install Node.js, then run these checks from the repository root.

```sh
node --check portfolio.js
node --check script.js
node --check projects/gradloop/script.js
node --test tests/*.test.cjs
```

运行 `python3 -B .github/scripts/portfolio.py preview`，打开终端显示的本机地址。预览只包含已提交的网页和固定历史版本。按 Ctrl+C 停止。请勿直接共享仓库根目录。

Run `python3 -B .github/scripts/portfolio.py preview` and open the local URL printed in the terminal. The preview includes committed pages and pinned historical versions. Press Ctrl+C to stop. Do not serve the repository root directly.

部署配置、项目索引同步与内容更新流程见[维护指南 · Maintenance guide](docs/maintenance.md)。<br>
The guide covers deployment, project index synchronization and content updates.

</details>

[内容与发布维护 · Publishing](docs/maintenance.md) · [内容更新记录 · Changelog](docs/content-update-20261009.md) · [视觉验收记录 · Visual QA](design-qa.md)

---

<div align="center">

<strong><a href="https://iroha-p.github.io/">浏览作品集 · Portfolio</a></strong> · <a href="https://github.com/Iroha-P?tab=repositories">全部公开仓库 · Repositories</a>

</div>
