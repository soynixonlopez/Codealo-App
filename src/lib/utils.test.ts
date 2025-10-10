import { describe, it, expect } from 'vitest'
import { getCompilerUrl, formatDate } from './utils'

// Solo ejecutar si TESTS=true
const shouldRunTests = process.env.TESTS === 'true'

describe.skipIf(!shouldRunTests)('Utils', () => {
  it('should return correct compiler URL for HTML', () => {
    const url = getCompilerUrl('html')
    expect(url).toBe('https://www.programiz.com/html/online-compiler/')
  })

  it('should return correct compiler URL for Python', () => {
    const url = getCompilerUrl('python')
    expect(url).toBe('https://www.programiz.com/python-programming/online-compiler/')
  })

  it('should format date correctly', () => {
    const date = new Date('2024-01-15')
    const formatted = formatDate(date)
    expect(formatted).toContain('enero')
    expect(formatted).toContain('2024')
  })
})

