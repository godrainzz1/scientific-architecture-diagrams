# Scientific Architecture Diagrams

[![许可证：MIT](https://img.shields.io/badge/License-MIT-2F6FD1.svg)](LICENSE)
[![Codex Skill](https://img.shields.io/badge/Codex-Skill-2F6FD1.svg)](SKILL.md)
[![ImageGen 科研视觉层](https://img.shields.io/badge/ImageGen-visual%20layer-7B61C8.svg)](SKILL.md#hard-visual-layer-contract)
[![Mermaid 可编辑源](https://img.shields.io/badge/Mermaid-editable%20source-FF3670.svg)](https://mermaid.js.org/)

面向科研系统图和神经网络架构图的 Codex skill：使用有依据的 AI 构图，再用 Mermaid 重建可编辑的结构和矢量版本。

[English README](README.md) | [许可证](LICENSE) | [贡献者](CONTRIBUTORS.md)

## 主题标签

`scientific-diagrams` `research-visualization` `neural-network-architecture` `imagegen` `mermaid` `codex-skill`

## 概述

这个 skill 用于把论文、固定协议和源码中的真实信息，转换成清晰、简约、适合论文使用的科研架构图。它把事实提取、视觉构图、可编辑重建和语义审计分开处理，避免把离线验证、在线部署、软件重放和硬件证据混成一条未经证实的流程。

适用场景包括：学位论文插图、方法结构图、多模态感知与控制系统、神经网络流程图以及科研系统总体架构图。它不能替代对原始源码、协议和实验结果的人工核查。

## 输出内容

- 使用内置 ImageGen 流程生成的插画式科研位图构图（如果 ImageGen 只返回内联预览，则使用明确标注的、经过审阅的插画式本地 fallback）；
- 可编辑的 Mermaid 源文件（`.mmd`）；
- 适合论文编辑的 SVG 矢量图和用于视觉检查的 PNG 预览；
- 记录信息来源、事实边界和生成选择的简短说明。

插画式构图负责视觉层级、科研图案、重点强调和阅读顺序，Mermaid 负责确定性的结构、文字和后续校正。如果用户要求的是带有科研图案和视觉层级的信息图，仅交付 Mermaid 线框图不算完成。

## 视觉层硬约束

对于高质量科研信息图，ImageGen 是必需的构图阶段，不是可有可无的装饰。它必须先建立分区层级、科研视觉符号、重点关系和主阅读方向，再制作可编辑重建版本。Mermaid 负责语义结构和文字可编辑性，但不能静默替代视觉构图。

如果 ImageGen 不可用，或者只返回内联预览，必须在 provenance 中记录这一限制，并用相同的层级和科研图案制作经过审阅的本地插画式 fallback，同时明确标注 fallback。不能把 Mermaid-only 流程图称为已经完成的科研视觉架构图。

## 效果展示：公开论文示例

仓库包含一个不涉及用户私有论文的展示案例，依据已发表论文 *Neural Decoding of Imagined Speech and Visual Imagery as Intuitive Paradigms for BCI Communication* 的公开信息制作。该图是原创的总体实验与分析架构总结，不复制论文原图，也不使用用户项目中的文件或结果。

![公开论文示例：直觉式 BCI 通信总体架构](examples/public-paper-imagined-speech/figure_visual.png)

上图是插画式科研视觉构图层；可编辑 Mermaid 图作为独立的结构层提供，不替代信息图视觉层。可编辑 Mermaid 源文件、审阅后的插画式 SVG/PNG、Mermaid 预览和来源说明位于 [`examples/public-paper-imagined-speech/`](examples/public-paper-imagined-speech/)。示例只使用公开可核验的信息：两种范式、22 名受试者、13 类任务、六个频段范围、并行分析以及论文公开报告的分类结果摘要。

## 设计原则

1. **基于来源：** 每个节点和箭头都应能追溯到论文、协议、源码或明确标记的设计方案。
2. **区分状态：** 训练、离线验证、实验时部署、软件重放/仿真和真实硬件可行性必须分开表达。
3. **视觉克制：** 保持单一叙事、适度节点数量、低饱和多色配色、细箭头和短标签。
4. **两阶段制作：** ImageGen 负责视觉层级，Mermaid 负责最终可编辑结构和文字。
5. **声明审计：** 防止无依据的级联、教师模型误画成部署模块、虚构指标和证据越界。
6. **隐私最小化：** 提示词只包含生成图所需的标签和关系，不包含原始研究文件或身份信息。

## 安装

### 安装到 Codex skills 目录

将 `scientific-architecture-diagrams` 目录复制到个人 Codex skills 目录：

```text
${CODEX_HOME}/skills/scientific-architecture-diagrams/
```

如果没有设置 `CODEX_HOME`，则使用当前平台对应的 `~/.codex/skills/`。必需文件是 `SKILL.md`；`agents/openai.yaml` 提供可选的界面元数据。

PowerShell 示例：

```powershell
$skills = if ($env:CODEX_HOME) { Join-Path $env:CODEX_HOME "skills" } else { Join-Path $HOME ".codex\skills" }
Copy-Item -Recurse -Force .\scientific-architecture-diagrams (Join-Path $skills "scientific-architecture-diagrams")
```

### 可选 Mermaid 渲染器

skill 可以使用任意本地 Mermaid 渲染器。如果系统中已经有 Mermaid CLI，可以使用：

```powershell
npx --yes @mermaid-js/mermaid-cli -i figure.mmd -o figure.svg
```

在受限网络或离线环境中，应使用本地已安装的渲染器。不要为了渲染图而克隆参考仓库。

### 确定性的 SVG 到 PNG 导出

编辑 SVG 后，必须确认 PNG 确实被重新写入，不能误用旧预览。随附脚本使用本地 `sharp` 并检查输出尺寸和修改时间：

```powershell
node scripts/render_svg_png.mjs --input figure_visual.svg --output figure_visual.png
```

应在原始分辨率下检查 PNG。如果 PNG 的修改时间不晚于 SVG，或者尺寸不符合预期，则视为导出失败，并使用确定性的本地渲染器重新导出。

## 使用方式

显式调用 skill 时，应说明图的目标和权威来源：

```text
Use $scientific-architecture-diagrams to rebuild Figure 3 from the manuscript,
the locked protocol, and the implementation files. Keep independent validation
paths separate from the deployed runtime chain and provide PNG, Mermaid, and SVG.
```

为了获得更准确的结果，建议提供：

- 论文正文或相关章节；
- 固定协议/配置和正式结果来源；
- 定义数据流或部署行为的源码文件；
- 目标格式、宽高比、语言和输出目录；
- 明确要求不能被图暗示的结论。

## 工作流程

1. 定位权威来源，并解决 legacy 版本和锁定版本之间的冲突。
2. 为节点、箭头、输入、输出、状态和证据建立 claim ledger。
3. 编写视觉 brief，确定分区、方向、颜色角色、标签预算和禁止项。
4. 只使用有来源且经过最小化处理的标签，生成科研风格 ImageGen 草图。
5. 检查语义错误、AI 文字识别错误、重叠、拥挤和误导性箭头。
6. 使用命名子图和明确的并行路径，在 Mermaid 中重建同一架构。
7. 渲染 SVG 和 PNG，验证 PNG 已更新且尺寸正确，在原始分辨率下检查，并重新执行 claim audit。
8. 使用版本化文件交付，不覆盖此前的资产。

可复用模板位于 [references/workflow.md](references/workflow.md)，审计清单位于 [references/claim-audit.md](references/claim-audit.md)。

## 隐私与安全

skill 中只有通用工作流程，不包含用户论文、源码、实验数据、被试信息、本地路径或项目结果，也不会将这些内容打包进仓库。

使用 ImageGen 或其他外部生成服务时：

- 不要粘贴论文全文、源码、原始数据、未发表表格、私人日志、凭据或被试编号；
- 将不需要显示的敏感术语替换为通用占位符；
- 只发送生成图所必需的可见标签和抽象关系；
- 如果必须保留敏感原文，应优先使用本地 Mermaid/SVG 流程，或在传输前获得明确授权。

## 作者

- **Furun Yao**（[`@godrainzz1`](https://github.com/godrainzz1)）——创建者和维护者；`godrainzz1@gmail.com`
- **FiftyX**（[`@FiftyX`](https://github.com/FiftyX)）——可复用科研制图工作流的审阅与反馈；`wpj9910@gmail.com`

## 许可证

本项目采用 [MIT License](LICENSE) 开源。

## 仓库结构

```text
scientific-architecture-diagrams/
|-- SKILL.md
|-- README.md
|-- README.zh-CN.md
|-- LICENSE
|-- CONTRIBUTORS.md
|-- agents/
|   `-- openai.yaml
|-- scripts/
|   `-- render_svg_png.mjs
|-- references/
|   |-- workflow.md
|   `-- claim-audit.md
`-- examples/
    `-- public-paper-imagined-speech/
        |-- figure.mmd
        |-- figure_visual.svg
        |-- figure_visual.png
        |-- figure.svg
        |-- figure.png
        |-- visual-brief.md
        `-- provenance.md
```

## 当前限制

- ImageGen 擅长构图和视觉层级，但文字可能出现识别错误；其文字应视为草稿。
- Mermaid 自动布局具有确定性，但大型或特殊结构可能需要少量节点重组。
- skill 可以提高图的事实一致性，但不能替代对论文、源码和结果正确性的人工核验。
- 当前仓库已附带 MIT License。未来添加外部示例素材时，请另外核对其署名和许可证要求。

## 贡献

贡献应改进通用方法，不应加入任何私人项目内容。新增示例应使用占位符或公开领域概念；涉及证据边界的修改，应同步更新审计清单。
