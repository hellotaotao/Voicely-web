import { describe, expect, it } from 'vitest'
import { localeFromPath, localizedPath } from './locale'
import { voicelyMessaging } from './productMessaging'
import { voicelyMessagingZhHans, voicelyMessagingZhHant } from './productMessagingZh'
import { footerPages, siteCopy } from './siteCopy'

const chinese = { 'zh-Hans': voicelyMessagingZhHans, 'zh-Hant': voicelyMessagingZhHant }

describe('Chinese messaging', () => {
  for (const [locale, messaging] of Object.entries(chinese)) {
    const allText = JSON.stringify(messaging)

    it(`${locale} has the same structure as the English copy`, () => {
      expect(messaging.features).toHaveLength(voicelyMessaging.features.length)
      expect(messaging.workflow).toHaveLength(voicelyMessaging.workflow.length)
      expect(messaging.privacy).toHaveLength(voicelyMessaging.privacy.length)
      expect(messaging.underTheHood).toHaveLength(voicelyMessaging.underTheHood.length)
      expect(messaging.appStoreUrl).toBe(voicelyMessaging.appStoreUrl)
    })

    it(`${locale} keeps the requirements a buyer needs`, () => {
      const requirements = messaging.requirements.join(' ')
      expect(requirements).toContain('iOS / iPadOS 18')
      expect(requirements).toContain('macOS 15')
      expect(requirements).toContain('1.7 GB')
    })

    it(`${locale} promises only that audio stays on the device, not where the text goes`, () => {
      for (const phrase of ['whisper', 'chatgpt', 'claude', '摘要', '总结', '總結', '纪要', '紀要', 'AI 助']) {
        expect(allText.toLowerCase()).not.toContain(phrase.toLowerCase())
      }
    })
  }
})

describe('locale paths', () => {
  it('maps paths to languages and back', () => {
    expect(localeFromPath('/')).toBe('en')
    expect(localeFromPath('/zh-hans/')).toBe('zh-Hans')
    expect(localeFromPath('/zh-hant')).toBe('zh-Hant')
    expect(localizedPath('zh-Hant', '/')).toBe('/zh-hant/')
    expect(localizedPath('zh-Hans', '/support')).toBe('/zh-hans/support')
    expect(localizedPath('en', '/support')).toBe('/support')
  })

  it('names every footer page and the page head in all three languages', () => {
    for (const page of footerPages) {
      expect(Object.keys(page.title).sort()).toEqual(['en', 'zh-Hans', 'zh-Hant'])
    }
    expect(Object.keys(siteCopy).sort()).toEqual(['en', 'zh-Hans', 'zh-Hant'])
  })
})
