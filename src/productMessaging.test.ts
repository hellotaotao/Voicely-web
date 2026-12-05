import { describe, expect, it } from 'vitest'
import { voicelyMessaging } from './productMessaging'

const messagingText = () => JSON.stringify(voicelyMessaging).toLowerCase()

describe('voicelyMessaging', () => {
  it('presents Voicely as on-device meeting transcription on all three platforms', () => {
    const heroText = `${voicelyMessaging.hero.eyebrow} ${voicelyMessaging.hero.headline} ${voicelyMessaging.hero.subheadline}`.toLowerCase()

    expect(voicelyMessaging.productName).toBe('Voicely')
    expect(voicelyMessaging.platforms).toEqual(['iPhone', 'iPad', 'Mac'])
    expect(heroText).toContain('meeting')
    expect(heroText).toContain('on your device')
    expect(heroText).toContain('never uploaded')
  })

  it('links to the live App Store listing', () => {
    expect(voicelyMessaging.appStoreUrl).toBe('https://apps.apple.com/app/id6746871154')
  })

  it('no longer mentions the retired Whisper engine, and says how the English model reaches iPhone', () => {
    const allText = messagingText()

    expect(allText).not.toContain('whisper')
    expect(allText).not.toContain('download a model')
    expect(allText).toContain('downloads over wi-fi while the app installs')
  })

  it('states the privacy facts and the limits', () => {
    const privacyText = voicelyMessaging.privacy.map((item) => `${item.title} ${item.description}`).join(' ').toLowerCase()

    expect(privacyText).toContain('no account, no ads, no analytics')
    expect(privacyText).toContain('no developer server')
    expect(privacyText).toContain('no compliance certification')
  })

  it('walks from recording to using the transcript', () => {
    expect(voicelyMessaging.workflow.map((step) => step.action)).toEqual([
      'Record',
      'Read along',
      'Stop',
      'Use it',
    ])
  })

  it('promises only that audio stays on the device, not where the text goes', () => {
    const allText = messagingText()

    for (const phrase of ['ai assistant', 'chatgpt', 'claude', 'summar', 'action items', 'minutes']) {
      expect(allText).not.toContain(phrase)
    }
  })

  it('lists the requirements a buyer needs before installing', () => {
    const requirements = voicelyMessaging.requirements.join(' ')

    expect(requirements).toContain('iOS / iPadOS 18')
    expect(requirements).toContain('Apple silicon')
    expect(requirements).toContain('1.7 GB')
  })
})
