/** @jest-environment node */
import { POST } from './route'

const sendMail = jest.fn()
jest.mock('nodemailer', () => ({
  createTransport: () => ({ sendMail: (mail: unknown) => sendMail(mail) }),
}))

const valid = { name: 'Ana', email: 'ana@example.com', message: 'Hello\nthere', website: '' }
const post = (body: unknown) =>
  POST(new Request('http://localhost/api/contact', { method: 'POST', body: JSON.stringify(body) }) as any)

describe('POST /api/contact', () => {
  beforeEach(() => sendMail.mockReset())

  it('sends a valid message and keeps its line breaks', async () => {
    expect((await post(valid)).status).toBe(200)
    expect(sendMail).toHaveBeenCalledTimes(1)
    expect(sendMail.mock.calls[0][0].replyTo).toBe('ana@example.com')
    expect(sendMail.mock.calls[0][0].html).toContain('Hello<br>there')
  })

  it('escapes HTML from every field', async () => {
    await post({ ...valid, name: '<b>Bank</b>', message: '<a href="https://evil.test">click</a>' })
    const { html } = sendMail.mock.calls[0][0]
    expect(html).not.toContain('<a href')
    expect(html).not.toContain('<b>')
    expect(html).toContain('&lt;a href=&quot;https://evil.test&quot;&gt;')
  })

  it('keeps the subject on one line', async () => {
    await post({ ...valid, name: 'Ana\r\nBcc: x@example.com' })
    expect(sendMail.mock.calls[0][0].subject).not.toMatch(/[\r\n]/)
  })

  it.each([
    ['a missing field', { ...valid, message: '' }],
    ['an object instead of text', { ...valid, message: { a: 1 } }],
    ['several addresses', { ...valid, email: 'a@example.com, b@example.com' }],
    ['a message that is too long', { ...valid, message: 'x'.repeat(10001) }],
  ])('rejects %s', async (_, body) => {
    expect((await post(body)).status).toBe(400)
    expect(sendMail).not.toHaveBeenCalled()
  })

  it('does not send when the honeypot is filled', async () => {
    expect((await post({ ...valid, website: 'spam' })).status).toBe(200)
    expect(sendMail).not.toHaveBeenCalled()
  })
})
