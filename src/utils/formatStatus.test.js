
import { describe, it, expect } from 'vitest'
import { formatStatus } from './formatStatus'

describe('formatStatus', () => {
  it('коректно перекладає статус Alive', () => {
    expect(formatStatus('Alive')).toBe('Живий')
  })

  it('перекладає Dead', () => {
    expect(formatStatus('Dead')).toBe('Мертвий')
  })

  it('перекладає unknown', () => {
    expect(formatStatus('unknown')).toBe('Невідомо')
  })

  it('повертає запасний варіант', () => {
    expect(formatStatus('Other')).toBe('Невідомо')
  })
})
