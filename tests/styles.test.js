import { describe, expect, test } from 'bun:test'
import { styles } from '../src/styles.js'

describe('xAI 视觉语言与 dsh 宿主一致性', () => {
  test('弹层使用 dsh 主题令牌和输入框同款 22px 圆角，不使用渐变或阴影', () => {
    expect(styles).toContain('background: var(--dsw-specific-menu)')
    expect(styles).toContain('border: 1px solid var(--dsw-alias-border-inverted)')
    expect(styles).toContain('border-radius: 22px')
    expect(styles).not.toContain('gradient(')
    expect(styles).not.toContain('box-shadow: var(--dsw-shadow')
  })

  test('大头像旋钮和窄屏适配保持为稳定约束', () => {
    expect(styles).toContain('--hbz-knob-size: 116px')
    expect(styles).toContain('translateX(var(--hbz-panel-shift, 0px))')
    expect(styles).toContain('@media (max-width: 540px)')
    expect(styles).toContain('width: min(480px, calc(100vw - 80px))')
    expect(styles).toContain('min-height: min(395px, calc(100vh - 96px))')
  })
})
