# Public-paper example

This example is an original summary diagram created from the public record of:

> Lee, S. H., Lee, M., & Lee, S. W. (2020). *Neural Decoding of Imagined Speech and Visual Imagery as Intuitive Paradigms for BCI Communication*. IEEE Transactions on Neural Systems and Rehabilitation Engineering, 28(12), 2647–2659. DOI: [10.1109/TNSRE.2020.3040289](https://doi.org/10.1109/TNSRE.2020.3040289).

## Scope

The figure summarizes the paper's public abstract and bibliographic record:

- two intuitive paradigms: imagined speech and visual imagery;
- 22 subjects and 12 words/phrases plus a rest class (13 classes);
- EEG spectral features evaluated across six frequency ranges;
- 13-class decoding, single-channel/cortical-group analysis, word-property analysis, and multiclass scalability;
- reported high-frequency results and the two public classification summaries.

It is an original educational composition, not a reproduction of a published figure. The paper's full text is subscription-controlled, so details not visible in the public record are intentionally omitted.

## Files

- `figure_visual.svg`: reviewed illustrated composition for publication-style viewing;
- `figure_visual.png`: high-resolution README showcase image rendered from the current SVG;
- `figure.mmd`: editable Mermaid source and authoritative labels;
- `figure.svg`: rendered vector preview;
- `figure.png`: high-resolution README preview;
- `visual-brief.md`: sanitized composition brief used before ImageGen;
- `provenance.md`: source and privacy note.

The image-generation step used the same grounded visual-brief method described by the parent skill. In this environment the ImageGen result was returned as an inline preview rather than a local file, so `figure_visual.svg/png` is the reviewed illustrated local fallback built from that brief. It is intentionally richer than a Mermaid wireframe; Mermaid remains the deterministic, editable source for wording and claims.

The PNG is rendered from the SVG with the deterministic `scripts/render_svg_png.mjs` helper. The export is accepted only when the PNG is newer than the SVG, non-empty, and dimensionally valid; this prevents an older raster preview from being shipped after a vector correction.
