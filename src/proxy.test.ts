/** @jest-environment node */
import { NextRequest } from 'next/server'
import { proxy } from './proxy'

const visit = (headers: Record<string, string>) =>
  proxy(new NextRequest('https://mnopi.com/?utm_source=x', { headers })).headers.get('location')

describe('proxy language detection', () => {
  it('redirects to the browser language and keeps the query string', () => {
    expect(visit({ 'accept-language': 'es-ES,es;q=0.9,en;q=0.8' })).toBe('https://mnopi.com/es?utm_source=x')
  })

  it.each([
    ['English browsers', { 'accept-language': 'en-GB,en;q=0.9,es;q=0.8' }],
    ['unsupported languages', { 'accept-language': 'ja' }],
    ['clients that send no language, such as crawlers', {}],
  ])('stays at / for %s', (_, headers) => {
    expect(visit(headers as Record<string, string>)).toBeNull()
  })

  it('respects the language chosen in the selector', () => {
    expect(visit({ 'accept-language': 'es', cookie: 'NEXT_LOCALE=en' })).toBeNull()
    expect(visit({ 'accept-language': 'es', cookie: 'NEXT_LOCALE=de' })).toBe('https://mnopi.com/de?utm_source=x')
  })

  it('ignores an unknown value in the cookie', () => {
    expect(visit({ 'accept-language': 'es', cookie: 'NEXT_LOCALE=//evil.test' })).toBe('https://mnopi.com/es?utm_source=x')
  })
})
