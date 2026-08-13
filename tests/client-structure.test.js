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
})
