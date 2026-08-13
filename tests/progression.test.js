import { describe, expect, test } from 'bun:test'
import {
  FRAME_COUNT,
  SLIDER_MAX,
  SLIDER_MIN,
  SLIDER_STEP,
  effortIndexForPosition,
  frameIndexForPosition,
  positionForEffortIndex,
  snappedPositionForPosition,
} from '../src/progression.js'

describe('241 帧连续强度坐标', () => {
  test('滑杆保持 0.01 精度并覆盖首尾 241 帧', () => {
    expect({ min: SLIDER_MIN, max: SLIDER_MAX, step: SLIDER_STEP }).toEqual({
      min: 0,
      max: 30,
      step: 0.01,
    })
    expect(FRAME_COUNT).toBe(241)
    expect(frameIndexForPosition(0)).toBe(0)
    expect(frameIndexForPosition(30)).toBe(240)
  })

  test('任意小数位置映射到最近的人像帧并钳制越界值', () => {
    expect(frameIndexForPosition(12.35)).toBe(99)
    expect(frameIndexForPosition(-1)).toBe(0)
    expect(frameIndexForPosition(31)).toBe(240)
  })
})

describe('模型思考能力档位映射', () => {
  test('不同模型声明的 effort 数量都均匀映射到连续滑杆', () => {
    expect([0, 1, 2].map(index => positionForEffortIndex(index, 3))).toEqual([0, 15, 30])
    expect([0, 1, 2, 3].map(index => positionForEffortIndex(index, 4))).toEqual([0, 10, 20, 30])
  })

  test('连续位置只选择模型实际提供的最近 effort 索引', () => {
    expect(effortIndexForPosition(0, 3)).toBe(0)
    expect(effortIndexForPosition(12.35, 3)).toBe(1)
    expect(effortIndexForPosition(30, 3)).toBe(2)
    expect(effortIndexForPosition(30, 1)).toBe(0)
  })

  test('松开滑杆时吸附到最近的模型 effort 模式点', () => {
    expect(snappedPositionForPosition(4.99, 3)).toBe(0)
    expect(snappedPositionForPosition(7.5, 3)).toBe(15)
    expect(snappedPositionForPosition(12.35, 3)).toBe(15)
    expect(snappedPositionForPosition(25, 4)).toBe(30)
  })
})
