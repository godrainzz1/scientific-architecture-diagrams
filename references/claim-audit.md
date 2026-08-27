# Claim Audit Checklist

Use this checklist before delivering a research architecture diagram. It is designed for systems where methods, deployment code, replay/simulation, and hardware sessions coexist.

## Semantic Audit

- [ ] Every node exists in the paper, protocol, source code, or an explicitly marked design proposal.
- [ ] Every arrow has a real data/control relationship; decorative arrows are removed.
- [ ] Inputs and outputs use the same names and units as the source.
- [ ] Parallel algorithms remain parallel unless a measured cascade is documented.
- [ ] Training-only teachers, oracle labels, ablations, and rejected candidates are not shown as deployed components.
- [ ] A score, state estimate, intent proxy, or task-state template is not relabeled as a stronger biological ground truth.

## Deployment and Evidence Audit

- [ ] Offline validation is visually separated from experiment-time deployment.
- [ ] Software-in-the-loop replay is labeled as replay/simulation, not online hardware validation.
- [ ] Screenshots or session transcripts are labeled as feasibility evidence, not participant-level algorithm comparisons unless the source supports that claim.
- [ ] Runtime gates, smoothing, freshness checks, cooldowns, mutexes, and fallback behavior are shown only when present in code.
- [ ] A feedback field parsed at runtime is not presented as an archived acquisition channel unless the archive proves it.
- [ ] "Command sent" is not upgraded to "actuator confirmed" without command-response evidence.

## Quantitative Audit

- [ ] Participant counts, trial/session counts, metrics, thresholds, delays, and parameter counts match the locked result source.
- [ ] Legacy or superseded numbers are excluded when a newer locked protocol governs the figure.
- [ ] No number is inferred merely to fill a box or make the composition symmetrical.
- [ ] If a value is illustrative, it is labeled illustrative or moved to the caption.

## Visual Audit

- [ ] The primary story can be followed without reading every small label.
- [ ] Color encodes roles consistently and is not the only way to distinguish zones.
- [ ] Arrows do not cross through text or imply a false order.
- [ ] No nested-card stack, decorative gradient, blob, or excessive iconography competes with the architecture.
- [ ] Long labels wrap inside stable boxes; nothing is clipped or overflowing.
- [ ] The AI raster is treated as provisional text; final wording is corrected in the editable source.

## Privacy Audit

- [ ] The skill output contains no author names, participant identifiers, contact details, local filesystem paths, credentials, raw samples, or private logs.
- [ ] ImageGen prompts contain only minimal visible labels and abstract relationships, not pasted manuscript sections, source code, unpublished tables, or raw data.
- [ ] Sensitive terms that do not need to appear in the figure are replaced with generic placeholders before external generation.
- [ ] If sensitive content must remain exact, the figure is built and rendered locally or the user explicitly approves transmission to the selected generation service.

## Example Boundary Pattern

For a multimodal sensing-and-control system, a defensible overview may show:

```text
independent offline method A -> offline evidence
independent offline method B -> offline evidence

experiment-time preprocessing -> deployed decoder -> safety state machine
                                      -> device command -> feedback parser

replay -> control evidence       actual sessions -> hardware feasibility evidence
```

This pattern does not imply that method A feeds method B, that replay is a new online experiment, or that a parsed feedback field was archived as a sensor stream. Those claims require separate evidence.
