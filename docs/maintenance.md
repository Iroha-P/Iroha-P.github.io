# 作品集内容与发布维护

[返回仓库首页](../README.md) · [在线作品集](https://iroha-p.github.io/)

本仓库是静态作品集。功能 Demo 与模型实验由各自仓库维护，作品集不启动模型，也不上传资料。

## 本地预览与检查

纯 HTML/CSS/JavaScript，无构建依赖。安装 Node.js 后，在仓库根目录执行：

```sh
node --check script.js
node --check projects/gradloop/script.js
node --test tests/*.test.cjs
```

在仓库根目录用 Python 3.9 或更高版本启动本机预览。

```sh
python3 -B .github/scripts/portfolio.py preview
```

脚本从 Git 的当前提交和固定历史提交生成独立的临时站点，完成发布检查后只监听本机 `127.0.0.1`。未提交的改动不会出现在预览里。端口占用时可加 `--port 0`，以终端打印的地址为准。按 Ctrl+C 退出并清理本次临时目录。不要把仓库根目录用作静态服务目录，Git 忽略规则无法限定 HTTP 可读范围。

`localhost` / `127.0.0.1` 使用 2026-10-09 核对的内置公开项目索引；线上尝试同步 GitHub API，失败时保留内置索引并提示时效。成功同步不会重新加入已缺失、私有或归档的仓库。

## 项目内容

- **GradLoop**：证据约束的 RAG 学习与面试训练 Agent，使用 LangGraph 工作流、FastAPI/SSE、人工确认与有限重试。[应用仓](https://github.com/Iroha-P/gradloop-ragsdk-omni)与[模型实验仓](https://github.com/Iroha-P/gradloop-ragsdk-omni-training)独立维护；公开 Demo 仅用合成语料，不代替真实模型推理验证。
- **MultiModal-QC**：Qwen2-VL + QLoRA 工业图文质检，保留传统分类基线、指标与 Agent Pipeline。
- **AIRI Memory Agent**：基于 AIRI 的扩展，本地优先的长期记忆、RAG、知识审核与 LoRA 候选数据链路。
- **MiniBox**：GPT-SoVITS、LLM 与 ESP32-S3 组成的角色语音交互闭环。
- **Code Island / Image2 Local Studio**：AI Coding 状态与权限工具、本地生图与可复用 Prompt Skills。

不将 Fork 当作原创项目，不将 smoke 通过当作模型质量提升。GradLoop 的 Ascend 实验结论见[固定评测报告](https://github.com/Iroha-P/gradloop-ragsdk-omni-training/blob/main/docs/stage-b-npu-results-2026-07-29.md)。

## GradLoop 技术页面

独立介绍位于 `projects/gradloop/`，共四个原生可跳转页面，共享 CSS 与导航脚本：

- [项目与架构](../projects/gradloop/index.html)：产品定位、六层职责与技术章节入口。
- [知识与 RAG](../projects/gradloop/rag.html)：数据契约、摄取、隐私分区、题库、BM25 / 门控与 RAGSDK 适配。
- [Agent 工作流](../projects/gradloop/agent.html)：真实状态图、固定工具、人工中断、checkpoint、学习状态与 SSE。
- [模型与评测](../projects/gradloop/models.html)：来源关联划分、Ascend Base / LoRA、协议差异、文档 Worker 与人工双评。

采用原始品牌标志、真实公开合成界面和独立蓝绿色调，借鉴既有项目页的排版与阅读节奏，不复制其他项目的素材。技术事实链接锁定应用公开提交 `ad9aafdd79e4e7fbbd4fc6984e507c282eec62db` 与 Training 公开提交 `0364c69f5a9116f927932867dc22d370bb696a87`；历史实验、fixture 与待验收项分别标明。主页保留详情入口。

四页包含 7 幅可访问的原生图示：问答架构、隐私摄取、检索后端、七意图路由、人工中断恢复、来源组件划分与 Base / LoRA 冻结比较；配合能力边界、门控和人工双评表格。流程图是静态 HTML/CSS，不依赖绘图库；比较图保留零值与无提升结论，不把示意图当作实机截图。手机自动纵向排列，表格支持键盘横向滚动，精确节点清单可展开。

## 内容更新约定

新增案例时同时核对公开 README、验证报告与真实截图；保留模型、数据集、样本量与验证边界。不上传私有数据、凭据、模型权重或运行日志。

README 图文总览复用 `assets/` 中的现有公开图片；区分应用界面与项目展示页，不把展示页图片当作模型推理成功的证据。项目介绍链接进入相应 Pages 页面，源码与评测链接进入相应仓库。

## 发布

GitHub Pages 使用 [GitHub Actions 发布流程](../.github/workflows/pages.yml)。每次推送 `main` 时，工作流同时发布仓库当前版本和固定提交的米白紫色版。内容变更先在独立分支预览，验收后合入 `main`。

### 发布前检查

`docs/antigravity/` 仅供本机交接。提交前在仓库根运行以下检查。第一项应命中忽略规则，第二项应无输出。

```sh
git check-ignore -v docs/antigravity/
git ls-files -- ':(icase)docs/antigravity'
```

若已跟踪私人文件，先停止推送并核查暂存区和历史。忽略规则无法阻止强制添加，也无法撤回已推送的内容。公开仓库本身和 Pages 站点要分别核对。

本地预览和 Pages 调用[同一打包脚本](../.github/scripts/portfolio.py)。两个提交如含交接归档、个人管理文件或符号链接，构建即停止。公开项目规则可保留在 Git 中，打包会排除各层的 `AGENTS.md`、`AGENTS.override.md`、`GEMINI.md` 和 `CLAUDE.md`。上传前还会逐层检查产物，覆盖隐藏目录中的受保护路径、大小写变体、列明的管理文件与两个首页。

保护依据是脚本列明的路径和文件名。改名后的私人文件或放在普通网页里的私人文字仍要人工审查。发布流程运行前提交可能已到远端，提交前请先核对暂存内容。不要将本地管理模板、机器路径或私人交接内容写入公开规则。

发布完成后，在 GitHub Pages 核对新版首页、受影响的项目入口和截图。线上验收通过后，停止对应的本地预览服务，清理临时构建、预览副本、验收截图和历史缓存。仓库引用的素材和仍用于未发布改动的预览按各自的使用范围保留。

## 版本与回退

2026-11-20 由作品集本人确认。`history/` 同时链接当前首页与固定历史存档。米白紫色最终版由提交 `5460a50b876b43fad25f5c81663b7f1f7adb086e` 生成，标签为 `portfolio-cream-purple-final`，发布路径是 `/history/cream-purple/`。后续迭代更新 `main`，保留既有存档的标签、提交和发布路径。指定新的历史版本时，使用新标签和新路径。历史网页副本仅在 GitHub Actions 的发布产物中生成。

需要回退时，先用提交 SHA 核对并预览目标版本，再新增回退提交。验收通过后，按现有 GitHub Pages 流程发布。

相关记录：[内容更新记录](content-update-20261009.md) · [视觉验收记录](../design-qa.md)。

## 产品作品集首页

首页使用米白与紫色视觉，默认展示产品视角，技术视角切换由 `portfolio.js` 管理。首屏后紧接 AIRI Memory Agent 角色大图与长期记忆系统面板，精选案例页依次展示 EGAgent、SeaMe AI、CareerPilot 和 AIRI。EGAgent 提供合成样本试审、产品官网与复盘入口。

九篇独立案例位于 `cases/`（含 `ecommerce-ai-tools.html`、`careerpilot.html`、`airi-memory.html`、`gradloop.html` 等），分别说明目标用户、个人职责、产品流程、关键设计取舍、验证证据与建议验证方向。案例是对公开实现与实习维护规范的结构化整理，不代表已完成商业增长实验。已有 `projects/gradloop/` 技术专题继续保留。首页和案例均预渲染为静态 HTML，禁用 JavaScript 仍能阅读与跳转。`history/` 展示当前发布基线「AI 产品经理作品集」和已指定的历史存档。前端 Demo 由 GradLoop 应用仓库的静态构建生成，路径为 `demo/gradloop/`。

公开名称统一 Wednesday / Iroha-P；发布前同时检查 HTML、JavaScript 和元数据中的身份信息。
