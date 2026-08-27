# Scientific Architecture Diagrams

[![License: MIT](https://img.shields.io/badge/License-MIT-2F6FD1.svg)](LICENSE)
[![Codex Skill](https://img.shields.io/badge/Codex-Skill-2F6FD1.svg)](SKILL.md)
[![ImageGen visual layer](https://img.shields.io/badge/ImageGen-visual%20layer-7B61C8.svg)](SKILL.md#hard-visual-layer-contract)
[![Mermaid editable source](https://img.shields.io/badge/Mermaid-editable%20source-FF3670.svg)](https://mermaid.js.org/)

Grounded AI composition plus editable Mermaid reconstruction for research system and neural-network architecture figures.

[中文说明](README.zh-CN.md) | [License](LICENSE) | [Contributors](CONTRIBUTORS.md)

## Topics

`scientific-diagrams` `research-visualization` `neural-network-architecture` `imagegen` `mermaid` `codex-skill`

## Overview

This Codex skill helps turn a paper, protocol, and source code into a clear scientific architecture diagram. It separates factual extraction from visual composition, keeps offline validation distinct from deployment and hardware evidence, and produces both a polished raster draft and an editable vector-friendly representation.

The workflow is intended for thesis figures, method diagrams, multimodal sensing-and-control systems, neural-network pipelines, and related research schematics. It is not a replacement for checking the original implementation or results.

## What It Produces

- An illustrated scientific raster composition created with the built-in ImageGen workflow (or a clearly labelled reviewed illustrated fallback when ImageGen only returns an inline preview).
- An editable Mermaid source file (`.mmd`) with deterministic labels and structure.
- A rendered SVG for publication editing and a PNG preview for visual QA.
- A short provenance note describing sources, factual boundaries, and generation choices.

The illustrated composition owns the visual hierarchy, domain motifs, emphasis, and reading order; Mermaid is the deterministic editable correction layer. When a request asks for a polished infographic, a Mermaid-only wireframe is not considered a complete visual deliverable.

## Hard Visual-Layer Contract

For a polished research figure, ImageGen is a required composition stage, not optional decoration. It must establish the hierarchy, zone balance, scientific motifs, and main reading direction before the editable reconstruction is made. Mermaid owns structure and wording, but it must not silently replace the visual composition.

If ImageGen is unavailable or returns only an inline preview, record that limitation in provenance and create a reviewed illustrated local fallback with the same hierarchy and domain motifs. Label the fallback clearly. Do not present a Mermaid-only flowchart as the finished visual figure.

## Visual Showcase: Public Example

The repository includes a privacy-safe demonstration based on the published paper *Neural Decoding of Imagined Speech and Visual Imagery as Intuitive Paradigms for BCI Communication*. It is an original summary diagram, not a copy of the paper's artwork and not derived from the user's private research files.

![Public-paper example: intuitive BCI communication architecture](examples/public-paper-imagined-speech/figure_visual.png)

The image above is the illustrated visual-composition layer. The editable Mermaid diagram is intentionally shown as a separate structural layer rather than a replacement for the infographic. The editable source, reviewed illustrated SVG/PNG, Mermaid preview, and provenance note are in [`examples/public-paper-imagined-speech/`](examples/public-paper-imagined-speech/). The example intentionally uses only public facts: two paradigms, 22 subjects, 13 classes, six frequency ranges, parallel analyses, and the reported public classification summaries.

## Design Principles

1. **Source-grounded:** every node and arrow is traced to the manuscript, protocol, code, or an explicitly marked proposal.
2. **Status-aware:** training, offline validation, experiment-time deployment, replay/simulation, and hardware feasibility are shown as different statuses.
3. **Visually economical:** one clear narrative, a small node budget, restrained multi-hue accents, thin arrows, and short labels.
4. **Two-stage production:** ImageGen establishes visual hierarchy; Mermaid is the authoritative editable structure.
5. **Claim-audited:** the workflow prevents unsupported cascades, teacher-model misplacement, invented metrics, and evidence overclaiming.
6. **Privacy-minimized:** prompts contain only the labels and relationships needed for the figure, never raw research files or identifiers.

## Installation

### Codex skill directory

Copy the `scientific-architecture-diagrams` directory into your personal Codex skills directory:

```text
${CODEX_HOME}/skills/scientific-architecture-diagrams/
```

If `CODEX_HOME` is not set, use the equivalent `~/.codex/skills/` directory for your platform. The required file is `SKILL.md`; `agents/openai.yaml` provides optional UI metadata.

PowerShell example:

```powershell
$skills = if ($env:CODEX_HOME) { Join-Path $env:CODEX_HOME "skills" } else { Join-Path $HOME ".codex\skills" }
Copy-Item -Recurse -Force .\scientific-architecture-diagrams (Join-Path $skills "scientific-architecture-diagrams")
```

### Optional Mermaid renderer

The skill can use any local Mermaid renderer. When Mermaid CLI is available, a typical render command is:

```powershell
npx --yes @mermaid-js/mermaid-cli -i figure.mmd -o figure.svg
```

Use a locally installed renderer in restricted or offline environments. Do not clone a reference repository merely to render a diagram.

### Deterministic SVG-to-PNG export

After editing an SVG, verify that the PNG was actually rewritten rather than reusing a stale preview. The included helper uses a local `sharp` installation and checks output size and modification time:

```powershell
node scripts/render_svg_png.mjs --input figure_visual.svg --output figure_visual.png
```

Inspect the PNG at full resolution. If its modification time is not newer than the SVG, or its dimensions are unexpected, treat the export as failed and rerender with a deterministic local tool.

## Usage

Invoke the skill explicitly with a request that identifies the figure and its authoritative sources:

```text
Use $scientific-architecture-diagrams to rebuild Figure 3 from the manuscript,
the locked protocol, and the implementation files. Keep independent validation
paths separate from the deployed runtime chain and provide PNG, Mermaid, and SVG.
```

For best results, provide:

- The manuscript or relevant section.
- The locked protocol/configuration and result source.
- The implementation files that define data flow or deployment behavior.
- The intended output format, aspect ratio, language, and destination folder.
- Any claims that must not be implied by the figure.

## Workflow

1. Locate authoritative sources and resolve legacy-versus-locked conflicts.
2. Build a claim ledger for nodes, arrows, inputs, outputs, status, and evidence.
3. Write a visual brief with zones, direction, color roles, label budget, and an avoid list.
4. Generate a scientific ImageGen composition using only grounded, minimal labels.
5. Inspect the image for semantic errors, OCR-like text corruption, overlap, and misleading arrows.
6. Rebuild the same architecture in Mermaid with named subgraphs and explicit parallel paths.
7. Render SVG and PNG, verify that the PNG is fresh and dimensionally correct, inspect at full resolution, and rerun the claim audit.
8. Deliver versioned outputs without overwriting earlier assets.

Detailed templates are in [references/workflow.md](references/workflow.md). The audit checklist is in [references/claim-audit.md](references/claim-audit.md).

## Privacy and Safety

The skill contains instructions, not the user's paper or source code. It does not bundle research data, participant information, local paths, or project-specific results.

When using ImageGen or another external generation service:

- Do not paste the full manuscript, source code, raw data, unpublished tables, private logs, credentials, or subject identifiers.
- Replace unnecessary sensitive terms with generic placeholders.
- Send only the visible labels and abstract relationships required to compose the figure.
- If exact sensitive content must remain private, use a local Mermaid/SVG workflow or obtain explicit approval before transmission.

## Authors

- **Furun Yao** ([`@godrainzz1`](https://github.com/godrainzz1)) — creator and maintainer; `godrainzz1@gmail.com`
- **FiftyX** ([`@FiftyX`](https://github.com/FiftyX)) — review and feedback on the reusable scientific-diagram workflow; `wpj9910@gmail.com`

## License

This project is open-sourced under the [MIT License](LICENSE).

## Repository Layout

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

## Limitations

- ImageGen is useful for visual hierarchy but may produce imperfect lettering. Treat its text as provisional.
- Mermaid auto-layout is deterministic but may need minor node regrouping for unusually large systems.
- The skill improves diagram fidelity; it cannot prove that a paper, implementation, or result is correct.
- The repository includes an MIT License. Review attribution and licensing requirements for any external assets added to future examples.

## Contributing

Contributions should improve reusable guidance without adding private project content. New examples should use placeholders or public-domain concepts. Changes that affect claim boundaries should include an update to the audit checklist.
