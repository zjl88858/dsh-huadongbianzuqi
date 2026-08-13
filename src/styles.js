export const styles = String.raw`
.hbz-root {
  position: relative;
  min-width: 0;
}

.hbz-trigger {
  display: flex;
  align-items: center;
  gap: 4px;
  min-width: 0;
  max-width: 240px;
  height: 28px;
  padding: 0 5px 0 8px;
  border: 0;
  border-radius: 24px;
  outline: none;
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  font: inherit;
  font-size: 13px;
  line-height: 20px;
  font-weight: 500;
  letter-spacing: 0;
  cursor: pointer;
}

.hbz-trigger-avatar {
  flex: 0 0 auto;
  box-sizing: border-box;
  width: 24px;
  height: 24px;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 50%;
  object-fit: cover;
}

.hbz-trigger:hover:not(:disabled) {
  background: var(--dsw-alias-interactive-bg-hover);
}

.hbz-trigger:focus-visible {
  box-shadow: 0 0 0 2px var(--dsw-alias-border-l3);
}

.hbz-trigger:disabled {
  color: var(--dsw-alias-label-dimmed);
  cursor: default;
}

.hbz-model-name {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.hbz-effort-name,
.hbz-chevron {
  flex: 0 0 auto;
  color: var(--dsw-alias-label-caption);
}

.hbz-chevron {
  width: 14px;
  height: 14px;
  transition: transform 120ms ease;
}

.hbz-chevron-open {
  transform: rotate(180deg);
}

.hbz-panel {
  --hbz-knob-size: 108px;
  --hbz-knob-hit-size: 116px;
  position: absolute;
  right: 0;
  bottom: calc(100% + 8px);
  z-index: 20;
  box-sizing: border-box;
  width: min(480px, calc(100vw - 24px));
  max-height: min(440px, calc(100vh - 96px));
  padding: 16px;
  overflow: visible;
  border: 1px solid var(--dsw-alias-border-inverted);
  border-radius: 22px;
  background: var(--dsw-specific-menu);
  color: var(--dsw-alias-label-primary);
  font-family: Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  letter-spacing: 0;
  transform: translateX(var(--hbz-panel-shift, 0px));
  transition: transform 220ms cubic-bezier(0.2, 0.8, 0.2, 1);
  --dsh-scrollbar-thumb: var(--dsw-alias-scrollbar-bg-l2);
  --dsh-scrollbar-thumb-hover: var(--dsw-alias-scrollbar-hover-l2);
}

.hbz-model-row {
  display: grid;
  grid-template-columns: 92px minmax(0, 1fr);
  align-items: center;
  gap: 16px;
  padding-bottom: 16px;
  border-bottom: 1px solid var(--dsw-alias-border-l2);
}

.hbz-field-label {
  display: flex;
  flex-direction: column;
  min-width: 0;
  color: var(--dsw-alias-label-secondary);
  font-size: 14px;
  line-height: 20px;
  font-weight: 400;
}

.hbz-field-label small,
.hbz-kicker,
.hbz-current small {
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-weight: 400;
  letter-spacing: 0;
}

.hbz-field-label small {
  color: var(--dsw-alias-label-tertiary);
  font-size: 10px;
  line-height: 14px;
}

.hbz-model-control {
  position: relative;
  min-width: 0;
}

.hbz-model-control-open::after {
  position: absolute;
  top: 0;
  left: 0;
  width: calc(100% - var(--hbz-panel-shift, 0px));
  height: 100%;
  content: '';
}

.hbz-model-button {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  box-sizing: border-box;
  min-width: 0;
  width: 100%;
  height: 40px;
  padding: 0 10px 0 12px;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 8px;
  outline: none;
  background: var(--dsw-alias-bg-module-platform);
  color: var(--dsw-alias-label-primary);
  font: inherit;
  font-size: 14px;
  line-height: 20px;
  font-weight: 400;
  letter-spacing: 0;
  text-align: left;
  cursor: pointer;
}

.hbz-model-button-copy {
  display: flex;
  align-items: baseline;
  gap: 8px;
  min-width: 0;
}

.hbz-model-button-copy small {
  flex: 0 0 auto;
  max-width: 92px;
  overflow: hidden;
  color: var(--dsw-alias-label-tertiary);
  font-size: 11px;
  line-height: 16px;
  font-weight: 400;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.hbz-model-button-copy span {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.hbz-model-button:hover:not(:disabled) {
  border-color: var(--dsw-alias-border-l3);
  background: var(--dsw-alias-interactive-bg-hover);
}

.hbz-model-button:focus-visible {
  box-shadow: 0 0 0 2px var(--dsw-alias-border-l3);
}

.hbz-model-button:disabled {
  color: var(--dsw-alias-label-dimmed);
  cursor: default;
}

.hbz-model-menu {
  position: absolute;
  top: var(--hbz-menu-top, 0);
  left: var(--hbz-menu-left, 0);
  z-index: 40;
  box-sizing: border-box;
  width: var(--hbz-menu-width, 100%);
  max-height: var(--hbz-menu-max-height, min(280px, calc(100vh - 16px)));
  padding: 4px;
  overflow: auto;
  border: 1px solid var(--dsw-alias-border-inverted);
  border-radius: 8px;
  background: var(--dsw-specific-menu);
  color: var(--dsw-alias-label-primary);
  transform-origin: left center;
  animation: hbz-model-menu-enter 180ms cubic-bezier(0.2, 0.8, 0.2, 1);
  --dsh-scrollbar-thumb: var(--dsw-alias-scrollbar-bg-l2);
  --dsh-scrollbar-thumb-hover: var(--dsw-alias-scrollbar-hover-l2);
}

@keyframes hbz-model-menu-enter {
  from {
    opacity: 0;
    transform: translateX(-8px);
  }

  to {
    opacity: 1;
    transform: translateX(0);
  }
}

.hbz-model-group + .hbz-model-group {
  margin-top: 4px;
  padding-top: 4px;
  border-top: 1px solid var(--dsw-alias-border-l2);
}

.hbz-model-group-title {
  padding: 5px 8px 3px;
  overflow: hidden;
  color: var(--dsw-alias-label-tertiary);
  font-size: 11px;
  line-height: 16px;
  font-weight: 400;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.hbz-model-option {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  box-sizing: border-box;
  width: 100%;
  min-height: 32px;
  padding: 6px 8px;
  border: 0;
  border-radius: 6px;
  outline: none;
  background: transparent;
  color: var(--dsw-alias-label-primary);
  font: inherit;
  font-size: 14px;
  line-height: 20px;
  font-weight: 400;
  letter-spacing: 0;
  text-align: left;
  cursor: pointer;
}

.hbz-model-option > span {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.hbz-model-option small {
  flex: 0 0 auto;
  color: var(--dsw-alias-label-tertiary);
  font-size: 11px;
  line-height: 16px;
  font-weight: 400;
}

.hbz-model-option:hover:not(:disabled),
.hbz-model-option:focus-visible,
.hbz-model-option-selected {
  background: var(--dsw-alias-interactive-bg-hover);
}

.hbz-model-option-selected {
  font-weight: 500;
}

.hbz-model-option:focus-visible {
  box-shadow: inset 0 0 0 1px var(--dsw-alias-border-l3);
}

.hbz-model-option:disabled {
  color: var(--dsw-alias-label-dimmed);
  cursor: default;
}

.hbz-slider-section {
  padding-top: 16px;
}

.hbz-heading {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 12px;
}

.hbz-title {
  display: block;
  margin-top: 2px;
  color: var(--dsw-alias-label-primary);
  font-size: 20px;
  line-height: 28px;
  font-weight: 400;
  letter-spacing: 0;
}

.hbz-kicker {
  display: block;
  color: var(--dsw-alias-label-tertiary);
  font-size: 10px;
  line-height: 14px;
}

.hbz-current {
  display: flex;
  align-items: baseline;
  gap: 8px;
  min-width: 0;
  padding: 5px 11px;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 9999px;
  background: transparent;
  color: var(--dsw-alias-label-secondary);
}

.hbz-current small {
  color: var(--dsw-alias-label-tertiary);
  font-size: 9px;
  line-height: 14px;
}

.hbz-current strong {
  color: var(--dsw-alias-label-primary);
  font-size: 14px;
  line-height: 20px;
  font-weight: 400;
  letter-spacing: 0;
}

.hbz-machine {
  --hbz-machine-line: color-mix(
    in srgb,
    var(--dsw-alias-border-l3),
    #9b793c var(--hbz-strength-pct)
  );
  --hbz-machine-label-muted: color-mix(
    in srgb,
    var(--dsw-alias-label-tertiary),
    #c9c6bd var(--hbz-strength-pct)
  );
  --hbz-machine-label-active: color-mix(
    in srgb,
    var(--dsw-alias-label-primary),
    #f4f1e8 var(--hbz-strength-pct)
  );
  position: relative;
  height: 190px;
  overflow: hidden;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 22px;
  background-color: color-mix(
    in srgb,
    var(--dsw-alias-bg-module-platform),
    #151515 var(--hbz-strength-pct)
  );
  background-image: radial-gradient(
    circle 150px at var(--hbz-avatar-x) 50%,
    rgb(193 154 73 / calc(var(--hbz-strength) * 0.38)) 0%,
    rgb(112 82 31 / calc(var(--hbz-strength) * 0.2)) 38%,
    transparent 74%
  );
  transition: background-color 120ms linear, border-color 120ms linear;
}

.hbz-machine::before {
  position: absolute;
  top: 16px;
  right: 58px;
  left: 58px;
  height: 10px;
  border-top: 1px solid var(--hbz-machine-line);
  border-right: 1px solid var(--hbz-machine-line);
  border-left: 1px solid var(--hbz-machine-line);
  content: '';
}

.hbz-rail {
  position: absolute;
  top: 86px;
  right: 58px;
  left: 58px;
  height: 4px;
  border: 1px solid var(--hbz-machine-line);
  border-radius: 9999px;
  background: color-mix(
    in srgb,
    var(--dsw-specific-menu),
    #211a0e var(--hbz-strength-pct)
  );
}

.hbz-rail-cap {
  position: absolute;
  top: 50%;
  width: 8px;
  height: 18px;
  border: 1px solid var(--hbz-machine-line);
  border-radius: 9999px;
  background: color-mix(
    in srgb,
    var(--dsw-specific-menu),
    #211a0e var(--hbz-strength-pct)
  );
  transform: translateY(-50%);
}

.hbz-rail-cap-left {
  left: -5px;
}

.hbz-rail-cap-right {
  right: -5px;
}

.hbz-knob {
  position: absolute;
  top: 34px;
  left: var(--hbz-knob-left);
  z-index: 3;
  box-sizing: border-box;
  width: var(--hbz-knob-size);
  height: var(--hbz-knob-size);
  padding: 5px;
  border: 1px solid var(--hbz-machine-line);
  border-radius: 50%;
  background: var(--dsw-specific-menu);
  transform: translateX(-50%);
  transition: left 160ms cubic-bezier(0.2, 0.8, 0.2, 1);
}

.hbz-machine-interacting .hbz-knob {
  transition: none;
}

.hbz-knob-ring {
  display: block;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  padding: 3px;
  border: 2px solid color-mix(
    in srgb,
    var(--dsw-alias-state-business-primary),
    #c19a49 var(--hbz-strength-pct)
  );
  border-radius: 50%;
  background: var(--dsw-specific-menu);
}

.hbz-knob img {
  display: block;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  border-radius: 50%;
  object-fit: cover;
  user-select: none;
}

.hbz-range {
  position: absolute;
  top: 30px;
  right: 0;
  left: 0;
  z-index: 4;
  width: 100%;
  height: var(--hbz-knob-hit-size);
  margin: 0;
  appearance: none;
  -webkit-appearance: none;
  border: 0;
  outline: none;
  background: transparent;
  cursor: pointer;
}

.hbz-range::-webkit-slider-runnable-track {
  height: 4px;
  background: transparent;
}

.hbz-range::-webkit-slider-thumb {
  width: var(--hbz-knob-hit-size);
  height: var(--hbz-knob-hit-size);
  margin-top: calc((4px - var(--hbz-knob-hit-size)) / 2);
  appearance: none;
  -webkit-appearance: none;
  border: 0;
  border-radius: 50%;
  background: transparent;
}

.hbz-range::-moz-range-track {
  height: 4px;
  background: transparent;
}

.hbz-range::-moz-range-thumb {
  width: var(--hbz-knob-hit-size);
  height: var(--hbz-knob-hit-size);
  border: 0;
  border-radius: 50%;
  background: transparent;
}

.hbz-range:disabled {
  cursor: default;
}

.hbz-range:focus-visible + .hbz-stations::before {
  opacity: 1;
}

.hbz-stations {
  position: absolute;
  right: 58px;
  bottom: 14px;
  left: 58px;
  height: 24px;
  pointer-events: none;
}

.hbz-stations::before {
  position: absolute;
  inset: -130px -8px -4px;
  border: 1px solid var(--dsw-alias-border-l3);
  border-radius: 22px;
  content: '';
  opacity: 0;
  transition: opacity 120ms ease;
}

.hbz-station {
  position: absolute;
  width: 64px;
  color: var(--hbz-machine-label-muted);
  font-size: 13px;
  line-height: 20px;
  font-weight: 400;
  letter-spacing: 0;
  text-align: center;
  transform: translateX(-50%);
  transition: color 160ms ease;
}

.hbz-station::before {
  position: absolute;
  top: -9px;
  left: 50%;
  width: 1px;
  height: 6px;
  background: var(--hbz-machine-line);
  content: '';
}

.hbz-station-active {
  color: var(--hbz-machine-label-active);
}

.hbz-status {
  padding: 10px 0 2px;
  color: var(--dsw-alias-label-tertiary);
  font-size: 12px;
  line-height: 18px;
}

.hbz-error {
  margin-top: 8px;
  padding: 7px 8px;
  border-radius: 8px;
  background: var(--dsw-alias-interactive-bg-hover-danger);
  color: var(--dsw-alias-state-error-primary);
  font-size: 12px;
  line-height: 18px;
}

@media (max-width: 540px) {
  .hbz-panel {
    width: min(480px, calc(100vw - 80px));
    padding: 12px;
  }

  .hbz-model-row {
    grid-template-columns: minmax(0, 1fr);
    gap: 8px;
    padding-bottom: 12px;
  }

  .hbz-slider-section {
    padding-top: 12px;
  }

  .hbz-title {
    font-size: 18px;
    line-height: 24px;
  }

  .hbz-current {
    gap: 6px;
    padding: 4px 9px;
  }

  .hbz-current small {
    display: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .hbz-panel,
  .hbz-model-menu,
  .hbz-chevron,
  .hbz-machine,
  .hbz-knob,
  .hbz-station,
  .hbz-stations::before {
    transition: none;
    animation: none;
  }
}
`
