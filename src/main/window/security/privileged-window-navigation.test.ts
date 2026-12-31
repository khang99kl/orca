import { describe, expect, it } from 'vitest'
import { normalizePrivilegedExternalUrl } from './privileged-window-navigation'

describe('normalizePrivilegedExternalUrl', () => {
  it('allows exact Orca support mailto and safe http(s) URLs', () => {
    expect(normalizePrivilegedExternalUrl('mailto:help@khang99kl.ai')).toBe('mailto:help@khang99kl.ai')
    expect(normalizePrivilegedExternalUrl('  MAILTO:Help@khang99kl.ai  ')).toBe(
      'MAILTO:Help@khang99kl.ai'
    )
    expect(normalizePrivilegedExternalUrl('https://console.onkhang99kl.github.io/orca')).toBe(
      'https://console.onkhang99kl.github.io/orca/'
    )
  })

  it('rejects arbitrary mailto recipients, query headers, and non-http schemes', () => {
    expect(
      normalizePrivilegedExternalUrl('mailto:help@khang99kl.ai?body=hello&attach=/etc/passwd')
    ).toBeNull()
    expect(
      normalizePrivilegedExternalUrl('mailto:help@khang99kl.ai?bcc=attacker@example.com')
    ).toBeNull()
    expect(normalizePrivilegedExternalUrl('mailto:someone-else@example.com')).toBeNull()
    expect(
      normalizePrivilegedExternalUrl('mailto:help@khang99kl.ai%0Abcc:attacker@example.com')
    ).toBeNull()
    expect(normalizePrivilegedExternalUrl('javascript:alert(1)')).toBeNull()
    expect(normalizePrivilegedExternalUrl('file:///etc/passwd')).toBeNull()
  })
})
