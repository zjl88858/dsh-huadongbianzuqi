const DISPLAY_NAMES = Object.freeze([
  '小难梁',
  '牢梁',
  '梁子',
  '梁圣',
  '梁祖',
])

/** Return the UI-only name for an effort based on its model-owned ordering. */
export function effortDisplayName(effort, index, effortCount) {
  if (effortCount <= 0 || index < 0 || index >= effortCount) return effort.name
  const displayIndex = effortCount === 1
    ? 0
    : Math.round(index / (effortCount - 1) * (DISPLAY_NAMES.length - 1))
  return DISPLAY_NAMES[displayIndex]
}

/** Build a selection while preserving the adapter-owned effort id verbatim. */
export function selectionWithEffort(current, effortId) {
  return {
    provider: current.provider,
    model: current.model,
    reasoningEffort: effortId,
  }
}

/** Build the selection represented by one advertised model row. */
export function selectionForModel(group, model) {
  return {
    provider: group.id,
    model: model.id,
  }
}
