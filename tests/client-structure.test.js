import { describe, expect, test } from 'bun:test'

const clientSource = await Bun.file(
  new URL('../src/client.jsx', import.meta.url),
).text()

describe('模型选择交互结构', () => {
  test('使用 dsh 风格分组菜单，不使用系统 select', () => {
    expect(clientSource).not.toContain('<select')
    expect(clientSource).toContain('role="menu"')
    expect(clientSource).toContain('role="menuitemradio"')
    expect(clientSource).toContain('role="group"')
    expect(clientSource).toContain('aria-checked={selected}')
    expect(clientSource).toContain("event.key === 'ArrowDown'")
    expect(clientSource).toContain("event.key !== 'Escape'")
  })

  test('模型列表作为主弹窗外侧浮层，不撑高主弹窗', () => {
    expect(clientSource).not.toContain('hbz-panel-model-menu-open')
    expect(clientSource).toContain('const modelMenuRef = useRef(null)')
    expect(clientSource).toContain("menu.style.setProperty('--hbz-menu-left'")
    expect(clientSource).toContain("menu.style.setProperty('--hbz-menu-top'")
    expect(clientSource).toContain('!modelMenuRef.current?.contains(event.target)')
  })

  test('鼠标悬停展开右侧模型列表，移出后延迟收起', () => {
    expect(clientSource).toContain('const modelMenuCloseTimerRef = useRef(null)')
    expect(clientSource).toContain('onMouseEnter={() => openModelMenu()}')
    expect(clientSource).toContain('onMouseLeave={scheduleModelMenuClose}')
    expect(clientSource).toContain('window.setTimeout(() =>')
    expect(clientSource).toContain("modelControlRef.current?.matches(':hover')")
    expect(clientSource).toContain("modelMenuRef.current?.matches(':hover')")
    expect(clientSource).not.toContain('suppressModelMenuHoverRef')
    expect(clientSource).not.toContain('leftSpace')
    expect(clientSource).toContain('finalPanelLeft + panel.offsetWidth + gap')
    expect(clientSource).toContain('const reservedRight = modelMenuOpen && canFitRight ? gap + menuWidth : 0')
    expect(clientSource).toContain('className={`hbz-model-control${modelMenuOpen ? \' hbz-model-control-open\' : \'\'}`}')
  })

  test('悬停展开不抢焦点，键盘展开仍能定位选项', () => {
    expect(clientSource).toContain('const focusModelMenuRef = useRef(false)')
    expect(clientSource).toContain('if (focusModelMenuRef.current)')
    expect(clientSource).toContain('openModelMenu(event.key === \'ArrowUp\' ? choices.length - 1 : selectedIndex, true)')
  })
})

describe('连续人像帧交互结构', () => {
  test('滑杆使用 0.01 连续值预览，结束操作后提交合法 effort', () => {
    expect(clientSource).toContain('step={String(SLIDER_STEP)}')
    expect(clientSource).toContain('onChange={previewEffort}')
    expect(clientSource).toContain('onPointerUp={commitEffort}')
    expect(clientSource).toContain('onPointerCancel={commitEffort}')
    expect(clientSource).toContain('onKeyDown={moveEffortWithKeyboard}')
    expect(clientSource).toContain('effortIndexForPosition(position, efforts.length)')
  })

  test('拖动期间不被模型状态回弹，松开后吸附到最近模式点', () => {
    expect(clientSource).toContain('setInteracting(true)')
    expect(clientSource).toContain('if (interacting || pendingEffort !== null')
    expect(clientSource).toContain('snappedPositionForPosition(position, efforts.length)')
    expect(clientSource).toContain('setSliderPosition(snappedPosition)')
    expect(clientSource).toContain("event.key === 'ArrowLeft'")
    expect(clientSource).toContain("event.key === 'ArrowRight'")
  })

  test('旋钮使用连续帧，状态刻度仍来自模型 reasoning efforts', () => {
    expect(clientSource).toContain('FRAME_URLS[frameIndex]')
    expect(clientSource).toContain('efforts.map((effort, index) =>')
    expect(clientSource).toContain('effortDisplayName(effort, index, efforts.length)')
  })

  test('推理档位内框黑金背景跟随连续强度和头像位置变化', () => {
    expect(clientSource).toContain("'--hbz-strength': String(strength)")
    expect(clientSource).toContain("'--hbz-strength-pct': `${progress}%`")
    expect(clientSource).toContain("'--hbz-avatar-x': knobLeft")
  })

  test('不显示强度与帧编号英文信息行', () => {
    expect(clientSource).not.toContain('hbz-console')
    expect(clientSource).not.toContain('INTENSITY')
    expect(clientSource).not.toContain('FRAME ')
  })
})
