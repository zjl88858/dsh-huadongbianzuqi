import { describe, expect, test } from 'bun:test'
import {
  effortDisplayName,
  selectionForModel,
  selectionWithEffort,
} from '../src/effort.js'

describe('前端档位显示映射', () => {
  test('五种思考模式完整对应五个状态', () => {
    const efforts = ['none', 'low', 'medium', 'high', 'max']
    expect(efforts.map((id, index) =>
      effortDisplayName({ id, name: id }, index, efforts.length))).toEqual([
      '小难梁',
      '牢梁',
      '梁子',
      '梁圣',
      '梁祖',
    ])
  })

  test('思考模式少于五档时按能力顺序均匀映射', () => {
    const efforts = ['off', 'high', 'max']
    expect(efforts.map((id, index) =>
      effortDisplayName({ id, name: id }, index, efforts.length))).toEqual([
      '小难梁',
      '梁子',
      '梁祖',
    ])
  })
})

describe('模型调用参数', () => {
  test('滑块提交原始 effort id', () => {
    expect(selectionWithEffort(
      { provider: 'deepseek-official', model: 'deepseek-v4-flash' },
      'max',
    )).toEqual({
      provider: 'deepseek-official',
      model: 'deepseek-v4-flash',
      reasoningEffort: 'max',
    })
  })

  test('模型切换不擅自添加 effort id', () => {
    expect(selectionForModel(
      { id: 'deepseek-official' },
      { id: 'deepseek-v4-flash', reasoning: { defaultEffort: 'high' } },
    )).toEqual({
      provider: 'deepseek-official',
      model: 'deepseek-v4-flash',
    })
  })
})
