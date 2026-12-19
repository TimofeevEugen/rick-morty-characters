
import { describe, it, expect } from 'vitest'
import { formatStatus } from './formatStatus'

describe('formatStatus', () => {
  it('перекладає Alive', () => {
    expect(formatStatus('Alive')).toBe('Невідомо')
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
