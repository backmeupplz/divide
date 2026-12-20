// *Send feedback…*: an email to support, already written, with only the app, browser, system and language in it
// (never the player's fid, username, nickname or lobby). The same text as Plaintext's feedback email.

export const SUPPORT = 'support@borodutch.com'

/** `platform` is Web or Farcaster (the mini app); the game has no version of its own, as Plaintext's web app. */
export function feedbackMail({ platform, os = '', language = '' }: { platform: string; os?: string; language?: string }) {
  const subject = `Divide feedback (${platform})`
  const details = [['App', `The Network Divide ${platform}`], ['System', os], ['Language', language]]
    .filter(([, x]) => x)
    .map(([k, x]) => `${k}: ${x}\n`)
    .join('')
  const body = `\n\n--\n${details}`
  // encodeURIComponent leaves !'()* alone, which some mail apps trip over
  const enc = (s: string) => encodeURIComponent(s).replace(/[!'()*]/g, (c) => `%${c.charCodeAt(0).toString(16).toUpperCase()}`)
  const url = `mailto:${SUPPORT}?subject=${enc(subject)}&body=${enc(body.replace(/\n/g, '\r\n'))}`
  return { subject, body, url, text: `To: ${SUPPORT}\nSubject: ${subject}\n\n${details}` }
}

/** The browser and system as the email names them, e.g. "Chrome 131 on macOS". */
export function browserName(ua: string) {
  const b = ([['Edge', /Edg(?:A|iOS)?\/(\d+)/], ['Opera', /OPR\/(\d+)/], ['Firefox', /(?:Firefox|FxiOS)\/(\d+)/], ['Chrome', /(?:Chrome|CriOS)\/(\d+)/], ['Safari', /Version\/(\d+)[.\d]* .*Safari/]] as const)
    .map(([n, r]) => [n, ua.match(r)] as const)
    .find(([, m]) => m)
  const os = ([['Android', /Android/], ['iOS', /iPhone|iPad/], ['ChromeOS', /CrOS/], ['macOS', /Mac OS X/], ['Windows', /Windows/], ['Linux', /Linux/]] as const).find(([, r]) => r.test(ua))?.[0]
  // only Android and iOS may still say their real version: desktop browsers freeze theirs, and so do Chrome on Android
  // ("Android 10; K") and Safari since iOS 26 ("OS 18_6"), where it is left out
  const frozen = /Android 10; K\)| OS 18_6[ _]/.test(ua)
  const v = frozen ? undefined : os === 'Android' ? ua.match(/Android (\d+)/)?.[1] : os === 'iOS' ? ua.match(/ OS (\d+)_/)?.[1] : undefined
  return [b && `${b[0]} ${b[1]![1]}`, v ? `${os} ${v}` : os].filter(Boolean).join(' on ')
}
