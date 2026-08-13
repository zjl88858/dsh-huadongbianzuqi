import { readdir } from 'node:fs/promises'
import { describe, expect, test } from 'bun:test'

const buildSource = await Bun.file(new URL('../build.mjs', import.meta.url)).text()
const frameFiles = (await readdir(new URL('../frames/', import.meta.url)))
  .filter(name => /^frame-\d{3}\.webp$/.test(name))
  .sort()

describe('连续 WebP 人像素材', () => {
  test('包含完整编号的 241 帧', () => {
    expect(frameFiles).toHaveLength(241)
    expect(frameFiles[0]).toBe('frame-000.webp')
    expect(frameFiles.at(-1)).toBe('frame-240.webp')
  })

  test('构建器将全部 WebP 帧内嵌到浏览器包', () => {
    expect(buildSource).toContain("data:image/webp;base64")
    expect(buildSource).toContain('__HBZ_FRAMES__')
    expect(buildSource).toContain('FRAME_COUNT')
  })
})
