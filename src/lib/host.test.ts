import { getHost } from '@/lib/host'

jest.mock('next/headers', () => ({
  headers: async () =>
    new Map([
      ['host', 'mnopi.com'],
      ['x-vercel-oidc-token', 'canary-secret'],
      ['x-vercel-proxy-signature', 'Bearer canary-secret'],
      ['cookie', 'session=canary-secret'],
    ]),
}))

describe('getHost', () => {
  it('exposes only public host fields, never request headers', async () => {
    const info = await getHost()

    expect(info).toEqual({
      domain: 'mnopi.com',
      host: 'mnopi.com',
      name: 'mnopi',
      url: 'https://mnopi.com',
    })
    expect(JSON.stringify(info)).not.toContain('canary-secret')
  })
})
