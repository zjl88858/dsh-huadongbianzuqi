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
import { styles } from './styles.js'

export const inject = ['modelDirectories', 'sessions', 'slots']

const AVATARS = [__HBZ_AVATAR_1__, __HBZ_AVATAR_2__, __HBZ_AVATAR_3__]

function avatarFor(effort, index) {
  const mapped = { none: 0, off: 0, high: 1, max: 2 }[effort?.id]
  return AVATARS[mapped ?? Math.min(index, AVATARS.length - 1)]
}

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
  const [actionError, setActionError] = useState(null)
  const rootRef = useRef(null)
  const panelRef = useRef(null)
  const triggerRef = useRef(null)
  const modelButtonRef = useRef(null)
  const modelControlRef = useRef(null)
  const modelOptionRefs = useRef([])
  const initialModelFocusRef = useRef(0)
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
  const effortIndex = Math.max(0, efforts.findIndex(effort => effort.id === visibleEffort))
  const effortLabel = efforts[effortIndex] === undefined
    ? undefined
    : effortDisplayName(efforts[effortIndex])
  const effortAvatar = avatarFor(efforts[effortIndex], effortIndex)
  const modelLabel = currentChoice?.model.name ?? '选择模型'
  const busy = state.status === 'selecting'
  const progress = efforts.length <= 1 ? 0 : effortIndex / (efforts.length - 1) * 100

  useEffect(() => {
    if (available) load()
  }, [available, load])

  useEffect(() => {
    if (!open) return undefined
    const onPointerDown = (event) => {
      if (modelMenuOpen && !modelControlRef.current?.contains(event.target)) {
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
    if (locked) {
      setModelMenuOpen(false)
      setOpen(false)
    }
  }, [locked])

  useLayoutEffect(() => {
    if (!modelMenuOpen || choices.length === 0) return undefined
    const frame = requestAnimationFrame(() => {
      modelOptionRefs.current[initialModelFocusRef.current]?.focus()
    })
    return () => cancelAnimationFrame(frame)
  }, [choices.length, modelMenuOpen])

  useLayoutEffect(() => {
    if (!open) return undefined
    const alignPanel = () => {
      const panel = panelRef.current
      if (panel === null) return
      panel.style.setProperty('--hbz-panel-shift', '0px')
      const rect = panel.getBoundingClientRect()
      const composerLeft = document.querySelector('[data-composer-card]')
        ?.getBoundingClientRect().left
      const leftInset = window.innerWidth <= 540 && composerLeft !== undefined
        ? Math.max(8, composerLeft - 8)
        : 8
      const rightInset = 8
      let shift = rect.left < leftInset ? leftInset - rect.left : 0
      if (rect.right + shift > window.innerWidth - rightInset) {
        shift += window.innerWidth - rightInset - rect.right - shift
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
  }, [open])

  if (!available) return null

  const chooseModel = async (index) => {
    const choice = choices[index]
    if (choice === undefined) return
    setActionError(null)
    const accepted = await select(selectionForModel(choice.group, choice.model))
    if (!accepted) setActionError(directory.getSnapshot().error ?? '模型切换失败')
  }

  const openModelMenu = (focusIndex = selectedIndex) => {
    initialModelFocusRef.current = focusIndex < 0 ? 0 : focusIndex
    setModelMenuOpen(true)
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
    setPendingEffort(effort.id)
    setActionError(null)
    const accepted = await select(selectionWithEffort(state.current, effort.id))
    if (!accepted) {
      setPendingEffort(null)
      setActionError(directory.getSnapshot().error ?? '档位切换失败')
    }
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
          className={`hbz-panel${modelMenuOpen ? ' hbz-panel-model-menu-open' : ''}`}
          role="dialog"
          aria-label="滑动变祖器"
        >
          <div className="hbz-model-row">
            <span className="hbz-field-label">
              <small>MODEL</small>
              <span>模型</span>
            </span>
            <div className="hbz-model-control" ref={modelControlRef}>
              <button
                ref={modelButtonRef}
                type="button"
                className="hbz-model-button"
                aria-haspopup="menu"
                aria-expanded={modelMenuOpen}
                aria-controls={modelMenuOpen ? modelMenuId : undefined}
                title={currentChoice === undefined ? '选择模型' : `${currentChoice.group.name} · ${modelLabel}`}
                disabled={busy || choices.length === 0}
                onClick={() => {
                  if (modelMenuOpen) setModelMenuOpen(false)
                  else openModelMenu()
                }}
                onKeyDown={event => {
                  if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return
                  event.preventDefault()
                  openModelMenu(event.key === 'ArrowUp' ? choices.length - 1 : selectedIndex)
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
                  id={modelMenuId}
                  className="hbz-model-menu"
                  role="menu"
                  aria-label="模型列表"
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
              <div className="hbz-machine">
                <div className="hbz-rail" aria-hidden="true">
                  <span className="hbz-rail-cap hbz-rail-cap-left" />
                  <span className="hbz-rail-cap hbz-rail-cap-right" />
                </div>
                <div
                  className="hbz-knob"
                  aria-hidden="true"
                  style={{ '--hbz-knob-left': `calc(${progress}% + ${58 - progress * 1.16}px)` }}
                >
                  <span className="hbz-knob-ring">
                    <img src={effortAvatar} alt="" />
                  </span>
                </div>
                <input
                  className="hbz-range"
                  type="range"
                  min="0"
                  max={String(Math.max(0, efforts.length - 1))}
                  step="1"
                  value={String(effortIndex)}
                  disabled={efforts.length <= 1}
                  aria-label="推理档位"
                  aria-valuetext={effortLabel}
                  style={{ '--hbz-progress': `${progress}%` }}
                  onChange={event => { void chooseEffort(Number(event.target.value)) }}
                />
                <div className="hbz-stations" aria-hidden="true">
                  {efforts.map((effort, index) => (
                    <span
                      className={`hbz-station${index === effortIndex ? ' hbz-station-active' : ''}`}
                      key={effort.id}
                      style={{ left: `${efforts.length <= 1 ? 50 : index / (efforts.length - 1) * 100}%` }}
                    >
                      {effortDisplayName(effort)}
                    </span>
                  ))}
                </div>
              </div>
              <div className="hbz-console" aria-hidden="true">
                <span>EFFORT PROFILE</span>
                <strong>{effortLabel}</strong>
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
