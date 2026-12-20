import { expect, test } from 'bun:test'
import { browserName, feedbackMail } from '../src/client/feedback'

test('the feedback email: subject, details under --, nothing else, percent-encoded', () => {
  const f = feedbackMail({ platform: 'Farcaster', os: 'Safari 18 on iOS', language: 'en-US' })
  expect(f.subject).toBe('Divide feedback (Farcaster)')
  expect(f.body).toBe('\n\n--\nApp: The Network Divide Farcaster\nSystem: Safari 18 on iOS\nLanguage: en-US\n')
  expect(f.url).toBe(
    'mailto:support@borodutch.com?subject=Divide%20feedback%20%28Farcaster%29&body=%0D%0A%0D%0A--%0D%0AApp%3A%20The%20Network%20Divide%20Farcaster%0D%0ASystem%3A%20Safari%2018%20on%20iOS%0D%0ALanguage%3A%20en-US%0D%0A',
  )
  expect(f.text).toBe('To: support@borodutch.com\nSubject: Divide feedback (Farcaster)\n\nApp: The Network Divide Farcaster\nSystem: Safari 18 on iOS\nLanguage: en-US\n')
  // empty details are left out
  expect(feedbackMail({ platform: 'Web' }).body).toBe('\n\n--\nApp: The Network Divide Web\n')
})

test('browser names', () => {
  expect(browserName('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36')).toBe('Chrome 131 on macOS')
  expect(browserName('Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Mobile/15E148 Safari/604.1')).toBe('Safari 18 on iOS 18')
  expect(browserName('Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:133.0) Gecko/20100101 Firefox/133.0')).toBe('Firefox 133 on Windows')
  expect(browserName('Mozilla/5.0 (Linux; Android 14; Pixel 9) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36 EdgA/131')).toBe('Edge 131 on Android 14')
  expect(browserName('Mozilla/5.0 (iPad; CPU OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) CriOS/131.0.6778.73 Mobile/15E148 Safari/604.1')).toBe('Chrome 131 on iOS 17')
  // frozen user agents: Chrome on Android always says Android 10, Safari on iOS 26 says iOS 18.6
  expect(browserName('Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36')).toBe('Chrome 131 on Android')
  expect(browserName('Mozilla/5.0 (iPhone; CPU iPhone OS 18_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.0 Mobile/15E148 Safari/604.1')).toBe('Safari 26 on iOS')
  expect(browserName('')).toBe('')
})
