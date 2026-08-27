# Reusable Diagram Workflow

This reference turns the successful research-diagram workflow into a repeatable brief. Adapt the content to the project; do not copy the example labels as facts.

## 1. Source-Grounding Worksheet

Before prompting ImageGen, fill a small ledger:

| ID | Node or edge | Input | Output | Status | Evidence/source | Allowed wording |
|---|---|---|---|---|---|---|
| A1 | acquisition stream | sensor/device | timestamped samples | measured | protocol + code | literal channel name |
| A2 | model path | features | prediction/estimate | validated / planned | method + results | exact model role |
| A3 | runtime control | score + gate | command | deployed / replay | runtime source | "command sent", not "actuator confirmed" unless measured |

Use one row per meaningful module or arrow. A node is allowed into the figure only when its status and source are known. Mark uncertain items as `omit`, `caption only`, or `needs confirmation` instead of filling the gap with plausible text.

## 2. Visual Brief Template

```text
Use case: scientific educational / thesis architecture figure
Aspect ratio: 16:9 landscape (or the target journal ratio)
Narrative: [one sentence describing the system story]

Zones:
1. [platform / acquisition]
2. [independent algorithm path A]
3. [independent algorithm path B]
4. [deployment / control]
5. [evidence boundary, if needed]

Main direction: [left-to-right, top-to-bottom, or explicit parallel lanes]
Node budget: [roughly 4-8 nodes per lane]
Color roles: acquisition=[blue/teal], validation=[violet], deployment=[amber], hardware=[red], evidence=[neutral]
Label policy: short literal labels; exact metrics stay in the caption unless essential
Must show: [inputs, outputs, synchronization, feedback, gates]
Must not imply: [unmeasured cascade, teacher deployment, participant count, latency, actuator confirmation]
Avoid: gradients, decorative blobs, dense card nesting, ambiguous arrows, pseudo-technical filler
```

## 3. ImageGen Prompt Pattern

ImageGen is the visual-design stage: it establishes the figure's hierarchy, domain motifs, zone balance, and reading order. Mermaid is produced afterward as the editable semantic reconstruction. Do not reverse these roles or use a Mermaid wireframe as a silent substitute for a requested scientific infographic.

Use the built-in ImageGen tool unless the user explicitly requests another path. Keep the prompt structured and concrete:

```text
Scientific educational infographic, [aspect ratio], white background, restrained academic style.
Title: "[figure title]".
Composition: [main direction], with clearly separated zones for [zones].
Show only these grounded modules:
- [module] -> [module] -> [output]
- [parallel module] -> [parallel module] -> [output]
- [runtime module] -> [gate] -> [command] -> [feedback]
Use [color roles], thin directional arrows, stable spacing, compact rounded rectangles,
and short legible labels. Keep independent paths visibly parallel and do not draw
unmeasured cascades. Do not invent modules, metrics, participants, delays, or hardware
confirmation. If exact text is difficult, preserve the layout and use fewer labels rather
than pseudo-text. This is a thesis figure, not a marketing graphic.
```

For a second pass, name one defect only: "keep the composition; correct the online-chain label," "reduce empty lower margin," or "separate the two validation paths." Avoid broad requests such as "make it better."

## 4. Mermaid Reconstruction Pattern

Use Mermaid for deterministic editing after the visual draft. A robust macro layout is:

```mermaid
flowchart TB
  subgraph P["PLATFORM AND SYNCHRONIZED ACQUISITION"]
    direction LR
    source_a --> stream_a --> sync
    source_b --> stream_b --> sync
    marker --> sync --> archive
  end

  DATA["Synchronized multimodal data and runtime streams"]
  P --> DATA

  subgraph V["INDEPENDENT OFFLINE VALIDATION"]
    direction LR
    subgraph VA["Path A"]
      direction LR
      a0 --> a1 --> a2
    end
    subgraph VB["Path B"]
      direction LR
      b0 --> b1 --> b2
    end
    note["Independent tests; no measured cascade gain"]
  end
  DATA --> V
  a2 -.-> note
  b2 -.-> note

  subgraph O["EXPERIMENT-TIME ONLINE DEPLOYMENT"]
    direction LR
    w --> score --> smooth --> gate --> command --> feedback
    feedback -. "state feedback" .-> w
  end
  DATA --> O

  subgraph E["EVIDENCE BOUNDARIES"]
    direction LR
    e1["algorithm evidence"]
    e2["replay/control evidence"]
    e3["hardware feasibility evidence"]
  end
  V --> e1
  O --> e2
  O --> e3
```

The central `DATA` node is intentional: it keeps the overview readable when direct links from every stream to every runtime component would create a tangled graph. Put implementation detail in a companion figure or caption.

## 5. Rendering and Packaging

Render the source to both SVG and PNG. Use SVG as the editable/publication artifact and PNG for quick visual review or applications that do not preserve SVG. Confirm that the PNG modification time is newer than the SVG and that its dimensions are expected; a stale or unchanged PNG is an export failure. Inspect the output at full resolution; do not judge legibility from a compressed chat thumbnail. Keep the raster draft and Mermaid source under versioned names so a later correction does not erase the provenance of the selected composition.
