**Design QA**

- Source visual truth: user-provided `1142 x 920` alignment reference screenshot; the temporary clipboard file is not retained in the repository.
- Implementation evidence: verified in the local browser at `1280 x 720`; temporary QA captures were removed after the comparison passed.
- Browser viewport: `1280 x 720` CSS px, desktop dark theme, device scale factor `1`
- Source pixels: `1142 x 920`; implementation pixels: `1280 x 720`
- Normalization: both images scaled to `720px` height for the combined visual comparison. The requested right-edge relationship was additionally checked from live CSS geometry to avoid crop and density ambiguity.
- State: main reasoning panel open, external model menu closed, current model `DeepSeek-V4-Flash`.

**Full-View Comparison**

- The main panel keeps its existing `480 x 355px` dimensions, typography, color tokens, avatar crop, spacing, border radii, and copy.
- The requested horizontal placement now matches the reference: the panel right edge and the lower model trigger/arrow right edge both resolve to `1111px`, a `0px` difference after animation completion.
- No persistent control is clipped or covered after the panel moves right.

**Focused Region Comparison**

- Right alignment line: reference red line marks the lower trigger arrow as the target. Live implementation geometry confirms `panel.right === trigger.right`.
- Hover-open state: panel moves to `left 464 / right 944`; the `320px` model menu opens at `left 952`, retaining the intended `8px` gap.
- The transparent hover bridge keeps the menu open after `700ms` while the panel moves, preventing the prior hover rebound.

**Required Fidelity Surfaces**

- Fonts and typography: unchanged from the verified existing component; no wrapping, truncation, weight, line-height, or letter-spacing regression observed.
- Spacing and layout rhythm: requested right-edge alignment passes; panel size, internal padding, gaps, and radii remain unchanged.
- Colors and visual tokens: unchanged; existing dsh theme tokens and black-gold progression remain intact.
- Image quality and asset fidelity: existing WebP portrait frame remains sharp and correctly masked; no asset substitution or scaling change.
- Copy and content: unchanged; current model and reasoning-state labels remain correct.

**Comparison History**

- Earlier finding, P1: the closed panel permanently reserved `328px` for the external menu, placing it visibly left of the reference alignment line.
- Fix: reserve right-side menu space only while the menu is open, compute the menu from the panel's final animated position, and add a transparent hover bridge across the movement path.
- Post-fix evidence: closed-state right-edge difference is `0px`; open-state gap is `8px`; hover remains open beyond the `320ms` close delay.

**Findings**

- No remaining P0, P1, or P2 mismatch for the requested alignment change.

**Implementation Checklist**

- [x] Align closed panel right edge with lower model trigger arrow.
- [x] Preserve external menu placement and panel height.
- [x] Prevent hover rebound while the panel animates left.
- [x] Verify the live browser state and interaction geometry.

final result: passed
