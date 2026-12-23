import sitemap from './sitemap'
import robots from './robots'

jest.mock('next/headers', () => ({ headers: jest.fn() }))

describe('sitemap and robots', () => {
  const urls = sitemap().map((entry) => entry.url)

  it('lists every page in every language on mnopi.com', () => {
    expect(urls).toHaveLength(21)
    expect(new Set(urls).size).toBe(21)
    expect(urls.every((url) => url.startsWith('https://mnopi.com'))).toBe(true)
  })

  it('uses URLs that exist for the default language', () => {
    expect(urls).toContain('https://mnopi.com')
    expect(urls).toContain('https://mnopi.com/en/privacy')
    expect(urls).not.toContain('https://mnopi.com/privacy')
  })

  it('points robots to the same sitemap', () => {
    expect(robots().sitemap).toBe('https://mnopi.com/sitemap.xml')
  })
})
