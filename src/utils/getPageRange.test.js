
import { describe, it, expect } from 'vitest'
import { getPageRange } from './getPageRange'

describe('getPageRange', () => {
  it('визначає першу сторінку', () => {
    expect(getPageRange(1, 5)).toEqual({
      current: 1,
      total: 5,
      isFirst: true,
      isLast: false,
    })
  })

  it('визначає останню сторінку', () => {
    expect(getPageRange(5, 5)).toEqual({
      current: 5,
      total: 5,
      isFirst: false,
      isLast: true,
    })
  })

  it('обмежує сторінку загальною кількістю', () => {
    expect(getPageRange(10, 5).current).toBe(5)
  })

  it('обробляє відсутність сторінок', () => {
    expect(getPageRange(1, 0)).toEqual({
      current: 0,
      total: 0,
      isFirst: true,
      isLast: true,
    })
  })
})
