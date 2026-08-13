export const FRAME_COUNT = 241
export const SLIDER_MIN = 0
export const SLIDER_MAX = 30
export const SLIDER_STEP = 0.01

export function clampPosition(position) {
  return Math.min(SLIDER_MAX, Math.max(SLIDER_MIN, Number(position) || 0))
}

export function frameIndexForPosition(position) {
  const progress = clampPosition(position) / (SLIDER_MAX - SLIDER_MIN)
  return Math.round(progress * (FRAME_COUNT - 1))
}

export function effortIndexForPosition(position, effortCount) {
  if (effortCount <= 1) return 0
  const progress = clampPosition(position) / (SLIDER_MAX - SLIDER_MIN)
  return Math.round(progress * (effortCount - 1))
}

export function positionForEffortIndex(index, effortCount) {
  if (effortCount <= 1) return SLIDER_MIN
  const clampedIndex = Math.min(effortCount - 1, Math.max(0, index))
  return SLIDER_MIN + clampedIndex / (effortCount - 1) * (SLIDER_MAX - SLIDER_MIN)
}

export function snappedPositionForPosition(position, effortCount) {
  return positionForEffortIndex(
    effortIndexForPosition(position, effortCount),
    effortCount,
  )
}
