import { describe, expect, test } from 'bun:test'
import { styles } from '../src/styles.js'

describe('xAI 视觉语言与 dsh 宿主一致性', () => {
  test('弹层使用 dsh 主题令牌和输入框同款 22px 圆角', () => {
    expect(styles).toContain('background: var(--dsw-specific-menu)')
    expect(styles).toContain('border: 1px solid var(--dsw-alias-border-inverted)')
    expect(styles).toContain('border-radius: 22px')
    expect(styles).not.toContain('box-shadow: var(--dsw-shadow')
  })

  test('模型列表显示在主弹窗外侧且层级更高', () => {
    expect(styles).not.toContain('.hbz-panel-model-menu-open')
    expect(styles).toMatch(/\.hbz-panel \{[\s\S]*?overflow: visible/)
    expect(styles).toMatch(/\.hbz-model-menu \{[\s\S]*?left: var\(--hbz-menu-left, 0\)/)
    expect(styles).toMatch(/\.hbz-model-menu \{[\s\S]*?z-index: 40/)
  })

  test('主弹窗与右侧模型列表使用平滑展开动画', () => {
    expect(styles).toMatch(/\.hbz-panel \{[\s\S]*?transition: transform 220ms/)
    expect(styles).toMatch(/\.hbz-model-menu \{[\s\S]*?animation: hbz-model-menu-enter 180ms/)
    expect(styles).toContain('@keyframes hbz-model-menu-enter')
    expect(styles).toMatch(/@media \(prefers-reduced-motion: reduce\) \{[\s\S]*?\.hbz-panel,[\s\S]*?\.hbz-model-menu/)
  })

  test('模型列表展开时保留原模型栏的悬停桥接区域', () => {
    expect(styles).toMatch(/\.hbz-model-control-open::after \{[\s\S]*?width: calc\(100% - var\(--hbz-panel-shift, 0px\)\)/)
    expect(styles).toMatch(/\.hbz-model-button \{[\s\S]*?position: relative;[\s\S]*?z-index: 1/)
  })

  test('头像与内框圆角保持稳定约束', () => {
    expect(styles).toContain('--hbz-knob-size: 108px')
    expect(styles).toContain('--hbz-knob-hit-size: 116px')
    expect(styles).toContain('top: 34px')
    expect(styles).toMatch(/\.hbz-machine \{[\s\S]*?border-radius: 22px/)
    expect(styles).toMatch(/\.hbz-stations::before \{[\s\S]*?border-radius: 22px/)
    expect(styles).toContain('translateX(var(--hbz-panel-shift, 0px))')
    expect(styles).toContain('@media (max-width: 540px)')
    expect(styles).toContain('width: min(480px, calc(100vw - 80px))')
  })

  test('推理档位内框随强度变为黑金且金色光晕跟随头像', () => {
    expect(styles).toContain('background-color: color-mix(')
    expect(styles).toContain('#151515 var(--hbz-strength-pct)')
    expect(styles).toContain('radial-gradient(')
    expect(styles).toContain('at var(--hbz-avatar-x) 50%')
    expect(styles).toContain('calc(var(--hbz-strength) * 0.38)')
    expect(styles).toContain('#c19a49 var(--hbz-strength-pct)')
    expect(styles).toContain('--hbz-machine-label-active: color-mix(')
    expect(styles).toContain('color: var(--hbz-machine-label-active)')
  })

  test('不保留已移除英文状态行的样式', () => {
    expect(styles).not.toContain('.hbz-console')
  })
})
