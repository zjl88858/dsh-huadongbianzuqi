# Design QA

final result: passed

## Evidence

- Source visual truth: `/Volumes/STU/Code/dsh-huadongbianzuqi/screenshot.png` plus `/Users/samw.stu/Downloads/DESIGN-x.ai.md` and the live dsh theme tokens.
- Source pixels: `944 x 560`. This is a reference composition, not a pixel-exact mock of the current dsh shell.
- Desktop implementation: `/Users/samw.stu/.codex/visualizations/2026/08/13/019ffcac-d064-79e0-9312-61a846b22af9/dsh-slider-desktop-deepseek.png` and `dsh-model-menu-desktop.png`.
- Mobile implementation: `/Users/samw.stu/.codex/visualizations/2026/08/13/019ffcac-d064-79e0-9312-61a846b22af9/dsh-model-menu-mobile-390.png`.
- Combined source/implementation comparison: `/Users/samw.stu/.codex/visualizations/2026/08/13/019ffcac-d064-79e0-9312-61a846b22af9/dsh-slider-source-comparison.png`.
- Desktop viewport and pixels: `1280 x 720`, CSS viewport `1280 x 720`, density `1`.
- Mobile viewport and pixels: `390 x 844`, CSS viewport `390 x 844`, density `1`.
- States: DeepSeek slider panel open for the avatar/radius comparison; grouped model menu open with `tokentree / gpt-5.6-sol` selected for desktop and mobile menu comparison.

## Findings

- No actionable P0, P1, or P2 findings remain.
- Full-view comparison: the implementation preserves the source's model-first header, large centered avatar on a three-stop rail, current-effort treatment, and compact console row. The former blue technical styling is intentionally replaced by dsh's neutral theme tokens per the current brief.
- Fonts and typography: dsh's UI stack and label hierarchy are retained; technical captions use the existing mono fallback. All plugin letter spacing remains `0`.
- Spacing and layout: the panel and composer both measure `22px` radius. The desktop panel measures `480px` wide and the avatar knob measures `116 x 116px`. At `390px`, the panel measures `310px`, clears the collapsed sidebar, and does not create horizontal overflow.
- Colors and tokens: menu, borders, hover states, labels, errors, and surfaces use `--dsw-*` tokens. No gradient or decorative shadow remains.
- Image quality: the three supplied raster avatars remain embedded and use circular cropping without replacement or downscaling of the large knob.
- Copy and content: Provider groups and model names come from the live dsh model directory; the current selection is announced with `menuitemradio` and `aria-checked`.
- Interaction: mouse selection, Arrow Up/Down focus movement, Escape focus return, outside-click close, real model switching, and responsive menu containment were exercised.
- Console: no plugin errors. Two `web-runtime connection lost` warnings were observed during the intentional local dsh restart.

## Comparison History

- P2 found on the first `390 x 844` pass: the panel used nearly the full viewport width and sat under dsh's collapsed sidebar; the model menu could also extend below a short panel.
- Fix: reserve the host sidebar width on narrow screens, align to the composer content edge, stack the model label, and give the open-menu panel a stable minimum height.
- Post-fix evidence: panel bounds `64..374`, menu bounds `77..361`, menu contained by the panel, no system `select`, and no document horizontal overflow.

## Focused Comparison

- Focused regions were required because the source's large avatar and the new menu interaction are not both legible in a single full-view state. The DeepSeek capture verifies the enlarged avatar and outer radius; the desktop/mobile menu captures verify native dsh menu treatment, grouping, current state, and containment.

## Implementation Checklist

- [x] Preserve the `116px` avatar knob.
- [x] Match the plugin window radius to the `22px` composer radius.
- [x] Replace the system model select with a dsh-tokenized grouped menu.
- [x] Keep Provider/model data and selection calls unchanged.
- [x] Verify desktop, `390 x 844`, keyboard interaction, console, tests, build, and installed package.

## Follow-up Polish

- No P3 follow-up is required for this scoped change.
