
import { describe, it, expect } from 'vitest'
import { buildQuery } from './buildQuery'

describe('buildQuery', () => {
  it('формує повний запит', () => {
    expect(buildQuery({
      name: 'Rick',
      status: 'alive',
      page: 2,
    })).toBe('name=Rick&status=alive&page=2')
  })

  it('пропускає порожнє ім’я', () => {
    expect(buildQuery({
      name: '',
      status: 'alive',
      page: 1,
    })).toBe('status=alive')
  })

  it('пропускає порожній статус', () => {
    expect(buildQuery({
      name: 'Rick',
      status: '',
      page: 1,
    })).toBe('name=Rick')
  })

  it('кодує спеціальні символи', () => {
    expect(buildQuery({
      name: 'Rick & Morty',
      status: '',
      page: 1,
    })).toBe('name=Rick+%26+Morty')
  })
})
