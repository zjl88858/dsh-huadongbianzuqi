import * as React from 'react'
import {
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react'
import {
  effortDisplayName,
  selectionForModel,
  selectionWithEffort,
} from './effort.js'
import {
  SLIDER_MAX,
  SLIDER_MIN,
  SLIDER_STEP,
  clampPosition,
  effortIndexForPosition,
  frameIndexForPosition,
  positionForEffortIndex,
  snappedPositionForPosition,
} from './progression.js'
import { styles } from './styles.js'

export const inject = ['modelDirectories', 'sessions', 'slots']

const FRAME_URLS = __HBZ_FRAMES__

function Chevron({ open }) {
  return (
    <svg
      className={`hbz-chevron${open ? ' hbz-chevron-open' : ''}`}
      viewBox="0 0 14 14"
      fill="none"
      aria-hidden="true"
    >
      <path d="m3.5 5.25 3.5 3.5 3.5-3.5" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function SliderModelSelect({ locked, available, directory, load, select }) {
  const state = useSyncExternalStore(
    notify => directory.subscribe(notify),
    () => directory.getSnapshot(),
  )
  const [open, setOpen] = useState(false)
  const [modelMenuOpen, setModelMenuOpen] = useState(false)
  const [pendingEffort, setPendingEffort] = useState(null)
  const [sliderPosition, setSliderPosition] = useState(null)
  const [interacting, setInteracting] = useState(false)
  const [actionError, setActionError] = useState(null)
  const rootRef = useRef(null)
  const panelRef = useRef(null)
  const triggerRef = useRef(null)
  const modelButtonRef = useRef(null)
  const modelControlRef = useRef(null)
  const modelMenuRef = useRef(null)
  const modelOptionRefs = useRef([])
  const initialModelFocusRef = useRef(0)
  const focusModelMenuRef = useRef(false)
  const modelMenuCloseTimerRef = useRef(null)
  const panelId = useId()
  const modelMenuId = useId()

  const choices = useMemo(() => state.groups.flatMap(group =>
    group.models.map(model => ({ group, model }))), [state.groups])
  const selectedIndex = state.current === null
    ? -1
    : choices.findIndex(({ group, model }) =>
      group.id === state.current.provider && model.id === state.current.model)
  const currentChoice = choices[selectedIndex]
  const reasoning = currentChoice?.model.reasoning
  const efforts = reasoning?.efforts ?? []
  const resolvedEffort = state.current?.reasoningEffort ?? reasoning?.defaultEffort
  const visibleEffort = pendingEffort ?? resolvedEffort
  const selectedEffortIndex = Math.max(0, efforts.findIndex(effort => effort.id === visibleEffort))
  const position = sliderPosition
    ?? positionForEffortIndex(selectedEffortIndex, efforts.length)
  const effortIndex = effortIndexForPosition(position, efforts.length)
  const effortLabel = efforts[effortIndex] === undefined
    ? undefined
    : effortDisplayName(efforts[effortIndex], effortIndex, efforts.length)
  const frameIndex = frameIndexForPosition(position)
  const effortAvatar = FRAME_URLS[frameIndex]
  const modelLabel = currentChoice?.model.name ?? '选择模型'
  const busy = state.status === 'selecting'
  const strength = position / SLIDER_MAX
  const progress = strength * 100
  const knobLeft = `calc(${progress}% + ${58 - progress * 1.16}px)`

  useEffect(() => {
    if (available) load()
  }, [available, load])

  useEffect(() => {
    if (!open) return undefined
    const onPointerDown = (event) => {
      if (modelMenuOpen
        && !modelControlRef.current?.contains(event.target)
        && !modelMenuRef.current?.contains(event.target)) {
        setModelMenuOpen(false)
      }
      if (!rootRef.current?.contains(event.target)) setOpen(false)
    }
    const onKeyDown = (event) => {
      if (event.key !== 'Escape') return
      event.preventDefault()
      if (modelMenuOpen) {
        setModelMenuOpen(false)
        queueMicrotask(() => modelButtonRef.current?.focus())
        return
      }
      setOpen(false)
      queueMicrotask(() => triggerRef.current?.focus())
    }
    document.addEventListener('mousedown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [modelMenuOpen, open])

  useEffect(() => {
    if (pendingEffort === null) return
    if (state.current?.reasoningEffort === pendingEffort || state.status === 'error') {
      setPendingEffort(null)
    }
  }, [pendingEffort, state.current?.reasoningEffort, state.status])

  useEffect(() => {
    setSliderPosition(null)
  }, [state.current?.provider, state.current?.model])

  useEffect(() => {
    if (interacting || pendingEffort !== null || sliderPosition === null) return
    const positionEffort = efforts[effortIndexForPosition(sliderPosition, efforts.length)]
    if (positionEffort?.id !== resolvedEffort) setSliderPosition(null)
  }, [efforts, interacting, pendingEffort, resolvedEffort, sliderPosition])

  useEffect(() => {
    if (locked) {
      setModelMenuOpen(false)
      setOpen(false)
    }
  }, [locked])

  useEffect(() => () => {
    if (modelMenuCloseTimerRef.current !== null) {
      window.clearTimeout(modelMenuCloseTimerRef.current)
    }
  }, [])

  useLayoutEffect(() => {
    if (!modelMenuOpen || choices.length === 0) return undefined
    const alignModelMenu = () => {
      const menu = modelMenuRef.current
      const control = modelControlRef.current
      const panel = panelRef.current
      if (menu === null || control === null || panel === null) return

      const inset = 8
      const gap = 8
      const controlRect = control.getBoundingClientRect()
      const panelRect = panel.getBoundingClientRect()
      const rootRect = rootRef.current?.getBoundingClientRect()
      const menuWidth = Math.min(
        320,
        window.innerWidth - inset * 2,
        Math.max(240, controlRect.width),
      )
      const maxHeight = Math.min(280, window.innerHeight - inset * 2)
      const panelShift = Number.parseFloat(
        panel.style.getPropertyValue('--hbz-panel-shift'),
      ) || 0
      const finalPanelLeft = (rootRect?.right ?? panelRect.right)
        - panel.offsetWidth + panelShift
      const finalControlLeft = finalPanelLeft + controlRect.left - panelRect.left
      const rightSideLeft = finalPanelLeft + panel.offsetWidth + gap
      const left = Math.max(
        inset,
        Math.min(rightSideLeft, window.innerWidth - inset - menuWidth),
      )

      menu.style.setProperty('--hbz-menu-width', `${menuWidth}px`)
      menu.style.setProperty('--hbz-menu-max-height', `${maxHeight}px`)
      const menuHeight = Math.min(menu.scrollHeight, maxHeight)
      const top = Math.min(
        window.innerHeight - inset - menuHeight,
        Math.max(inset, controlRect.top),
      )
      menu.style.setProperty('--hbz-menu-left', `${left - finalControlLeft}px`)
      menu.style.setProperty('--hbz-menu-top', `${top - controlRect.top}px`)
      if (focusModelMenuRef.current) {
        focusModelMenuRef.current = false
        modelOptionRefs.current[initialModelFocusRef.current]?.focus()
      }
    }
    let frame
    const scheduleAlignment = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(alignModelMenu)
    }
    scheduleAlignment()
    window.addEventListener('resize', scheduleAlignment)
    window.addEventListener('scroll', scheduleAlignment, true)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', scheduleAlignment)
      window.removeEventListener('scroll', scheduleAlignment, true)
    }
  }, [choices.length, modelMenuOpen])

  useLayoutEffect(() => {
    if (!open) return undefined
    const alignPanel = () => {
      const panel = panelRef.current
      const root = rootRef.current
      if (panel === null || root === null) return
      const rootRect = root.getBoundingClientRect()
      const panelWidth = panel.offsetWidth
      const baseRight = rootRect.right
      const baseLeft = baseRight - panelWidth
      const composerLeft = document.querySelector('[data-composer-card]')
        ?.getBoundingClientRect().left
      const leftInset = window.innerWidth <= 540 && composerLeft !== undefined
        ? Math.max(8, composerLeft - 8)
        : 8
      const rightInset = 8
      const gap = 8
      const controlWidth = modelControlRef.current?.getBoundingClientRect().width ?? 320
      const menuWidth = Math.min(
        320,
        window.innerWidth - rightInset * 2,
        Math.max(240, controlWidth),
      )
      const canFitRight = panelWidth + gap + menuWidth
        <= window.innerWidth - leftInset - rightInset
      const reservedRight = modelMenuOpen && canFitRight ? gap + menuWidth : 0
      const maxRight = window.innerWidth - rightInset - reservedRight
      let shift = baseLeft < leftInset ? leftInset - baseLeft : 0
      if (baseRight + shift > maxRight) {
        shift += maxRight - baseRight - shift
      }
      panel.style.setProperty('--hbz-panel-shift', `${shift}px`)
    }
    let frame
    const scheduleAlignment = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(alignPanel)
    }
    alignPanel()
    scheduleAlignment()
    window.addEventListener('resize', scheduleAlignment)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', scheduleAlignment)
    }
  }, [modelMenuOpen, open])

  if (!available) return null

  const chooseModel = async (index) => {
    const choice = choices[index]
    if (choice === undefined) return
    setActionError(null)
    const accepted = await select(selectionForModel(choice.group, choice.model))
    if (!accepted) setActionError(directory.getSnapshot().error ?? '模型切换失败')
  }

  const clearModelMenuClose = () => {
    if (modelMenuCloseTimerRef.current === null) return
    window.clearTimeout(modelMenuCloseTimerRef.current)
    modelMenuCloseTimerRef.current = null
  }

  const openModelMenu = (focusIndex = selectedIndex, focusMenu = false) => {
    clearModelMenuClose()
    initialModelFocusRef.current = focusIndex < 0 ? 0 : focusIndex
    focusModelMenuRef.current = focusMenu
    setModelMenuOpen(true)
  }

  const scheduleModelMenuClose = () => {
    clearModelMenuClose()
    modelMenuCloseTimerRef.current = window.setTimeout(() => {
      modelMenuCloseTimerRef.current = null
      if (modelControlRef.current?.matches(':hover')
        || modelMenuRef.current?.matches(':hover')) return
      focusModelMenuRef.current = false
      setModelMenuOpen(false)
    }, 320)
  }

  const moveModelFocus = (event) => {
    const lastIndex = choices.length - 1
    const currentIndex = modelOptionRefs.current.findIndex(option => option === document.activeElement)
    let nextIndex
    if (event.key === 'ArrowDown') nextIndex = currentIndex >= lastIndex ? 0 : currentIndex + 1
    else if (event.key === 'ArrowUp') nextIndex = currentIndex <= 0 ? lastIndex : currentIndex - 1
    else if (event.key === 'Home') nextIndex = 0
    else if (event.key === 'End') nextIndex = lastIndex
    else if (event.key === 'Tab') {
      setModelMenuOpen(false)
      return
    } else return
    event.preventDefault()
    modelOptionRefs.current[nextIndex]?.focus()
  }

  const chooseEffort = async (index) => {
    const effort = efforts[index]
    if (effort === undefined || state.current === null) return
    if (effort.id === (pendingEffort ?? resolvedEffort)) return
    setPendingEffort(effort.id)
    setActionError(null)
    const accepted = await select(selectionWithEffort(state.current, effort.id))
    if (!accepted) {
      setPendingEffort(null)
      setSliderPosition(null)
      setActionError(directory.getSnapshot().error ?? '档位切换失败')
    }
  }

  const previewEffort = (event) => {
    setInteracting(true)
    setSliderPosition(clampPosition(event.currentTarget.value))
  }

  const commitEffort = (event) => {
    const position = clampPosition(event.currentTarget.value)
    const effortIndex = effortIndexForPosition(position, efforts.length)
    const snappedPosition = snappedPositionForPosition(position, efforts.length)
    setInteracting(false)
    setSliderPosition(snappedPosition)
    void chooseEffort(effortIndex)
  }

  const moveEffortWithKeyboard = (event) => {
    let nextIndex
    if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') {
      nextIndex = Math.max(0, effortIndex - 1)
    } else if (event.key === 'ArrowRight' || event.key === 'ArrowUp') {
      nextIndex = Math.min(efforts.length - 1, effortIndex + 1)
    } else if (event.key === 'Home') {
      nextIndex = 0
    } else if (event.key === 'End') {
      nextIndex = efforts.length - 1
    } else {
      return
    }
    event.preventDefault()
    setInteracting(false)
    setSliderPosition(positionForEffortIndex(nextIndex, efforts.length))
    void chooseEffort(nextIndex)
  }

  const triggerText = effortLabel === undefined ? modelLabel : `${modelLabel} ${effortLabel}`

  return (
    <div className="hbz-root" ref={rootRef}>
      <button
        ref={triggerRef}
        type="button"
        className="hbz-trigger"
        aria-label={`选择模型，当前 ${triggerText}`}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={open ? panelId : undefined}
        disabled={locked}
        title={triggerText}
        onClick={() => {
          if (open) setModelMenuOpen(false)
          setOpen(value => !value)
          setActionError(null)
          if (!open) load()
        }}
      >
        {effortLabel !== undefined && (
          <img className="hbz-trigger-avatar" src={effortAvatar} alt="" />
        )}
        <span className="hbz-model-name">{modelLabel}</span>
        {effortLabel !== undefined && <span className="hbz-effort-name">{effortLabel}</span>}
        <Chevron open={open} />
      </button>

      {open && (
        <div
          ref={panelRef}
          id={panelId}
          className="hbz-panel"
          role="dialog"
          aria-label="滑动变祖器"
        >
          <div className="hbz-model-row">
            <span className="hbz-field-label">
              <small>MODEL</small>
              <span>模型</span>
            </span>
            <div
              className={`hbz-model-control${modelMenuOpen ? ' hbz-model-control-open' : ''}`}
              ref={modelControlRef}
              onMouseEnter={() => openModelMenu()}
              onMouseLeave={scheduleModelMenuClose}
            >
              <button
                ref={modelButtonRef}
                type="button"
                className="hbz-model-button"
                aria-haspopup="menu"
                aria-expanded={modelMenuOpen}
                aria-controls={modelMenuOpen ? modelMenuId : undefined}
                title={currentChoice === undefined ? '选择模型' : `${currentChoice.group.name} · ${modelLabel}`}
                disabled={busy || choices.length === 0}
                onKeyDown={event => {
                  if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return
                  event.preventDefault()
                  openModelMenu(event.key === 'ArrowUp' ? choices.length - 1 : selectedIndex, true)
                }}
              >
                <span className="hbz-model-button-copy">
                  <small>{currentChoice?.group.name ?? 'PROVIDER'}</small>
                  <span>{modelLabel}</span>
                </span>
                <Chevron open={modelMenuOpen} />
              </button>

              {modelMenuOpen && (
                <div
                  ref={modelMenuRef}
                  id={modelMenuId}
                  className="hbz-model-menu"
                  role="menu"
                  aria-label="模型列表"
                  onMouseEnter={clearModelMenuClose}
                  onMouseLeave={scheduleModelMenuClose}
                  onKeyDown={moveModelFocus}
                >
                  {state.groups.map(group => (
                    <div className="hbz-model-group" role="group" aria-label={group.name} key={group.id}>
                      <div className="hbz-model-group-title" aria-hidden="true">{group.name}</div>
                      {group.models.map(model => {
                        const index = choices.findIndex(choice =>
                          choice.group.id === group.id && choice.model.id === model.id)
                        const selected = index === selectedIndex
                        return (
                          <button
                            ref={element => { modelOptionRefs.current[index] = element }}
                            type="button"
                            className={`hbz-model-option${selected ? ' hbz-model-option-selected' : ''}`}
                            role="menuitemradio"
                            aria-checked={selected}
                            disabled={busy}
                            tabIndex={-1}
                            key={`${group.id}/${model.id}`}
                            onClick={() => {
                              clearModelMenuClose()
                              setModelMenuOpen(false)
                              modelButtonRef.current?.focus()
                              void chooseModel(index)
                            }}
                          >
                            <span>{model.name}</span>
                            {selected && <small>当前</small>}
                          </button>
                        )
                      })}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {state.status === 'loading' && choices.length === 0 && (
            <div className="hbz-status">正在加载模型目录...</div>
          )}

          {efforts.length > 0 && (
            <section className="hbz-slider-section" aria-label="推理档位">
              <div className="hbz-heading">
                <span>
                  <small className="hbz-kicker">REASONING DRIVE</small>
                  <strong className="hbz-title">推理档位</strong>
                </span>
                <span className="hbz-current">
                  <small>CURRENT</small>
                  <strong>{effortLabel}</strong>
                </span>
              </div>
              <div
                className={`hbz-machine${interacting ? ' hbz-machine-interacting' : ''}`}
                style={{
                  '--hbz-strength': String(strength),
                  '--hbz-strength-pct': `${progress}%`,
                  '--hbz-avatar-x': knobLeft,
                }}
              >
                <div className="hbz-rail" aria-hidden="true">
                  <span className="hbz-rail-cap hbz-rail-cap-left" />
                  <span className="hbz-rail-cap hbz-rail-cap-right" />
                </div>
                <div
                  className="hbz-knob"
                  aria-hidden="true"
                  style={{ '--hbz-knob-left': knobLeft }}
                >
                  <span className="hbz-knob-ring">
                    <img src={effortAvatar} alt="" />
                  </span>
                </div>
                <input
                  className="hbz-range"
                  type="range"
                  min={String(SLIDER_MIN)}
                  max={String(SLIDER_MAX)}
                  step={String(SLIDER_STEP)}
                  value={position.toFixed(2)}
                  disabled={efforts.length <= 1}
                  aria-label="推理档位"
                  aria-valuetext={`${effortLabel}，强度 ${position.toFixed(2)}`}
                  style={{ '--hbz-progress': `${progress}%` }}
                  onPointerDown={() => setInteracting(true)}
                  onKeyDown={moveEffortWithKeyboard}
                  onChange={previewEffort}
                  onPointerUp={commitEffort}
                  onPointerCancel={commitEffort}
                />
                <div className="hbz-stations" aria-hidden="true">
                  {efforts.map((effort, index) => (
                    <span
                      className={`hbz-station${index === effortIndex ? ' hbz-station-active' : ''}`}
                      key={effort.id}
                      style={{ left: `${efforts.length <= 1 ? 50 : index / (efforts.length - 1) * 100}%` }}
                    >
                      {effortDisplayName(effort, index, efforts.length)}
                    </span>
                  ))}
                </div>
              </div>
            </section>
          )}

          {reasoning !== undefined && efforts.length === 0 && (
            <div className="hbz-status">当前模型没有可选推理档位</div>
          )}
          {(actionError ?? state.error) !== null && (
            <div className="hbz-error" role="alert">{actionError ?? state.error}</div>
          )}
        </div>
      )}
    </div>
  )
}

export function apply(ctx) {
  ctx.effect(() => {
    const tag = document.createElement('style')
    tag.dataset.plugin = 'dsh-huadong-bianzuqi'
    tag.textContent = styles
    document.head.appendChild(tag)
    return () => tag.remove()
  })

  ctx.slots.inject('conversation.input.model', () => ctx.slots.register({
    name: 'conversation.input.model',
    priority: -10,
    inject: (sessionId) => {
      const directory = ctx.modelDirectories.directoryFor(sessionId)
      const available = ctx.sessions.subagentAddress(sessionId) === undefined
      return {
        available,
        directory: directory.store,
        load: () => {
          if (available) void directory.load().catch(() => {})
        },
        select: selection => available
          ? directory.select(selection).then(() => true, () => false)
          : Promise.resolve(false),
      }
    },
  }, SliderModelSelect))
}
