import type { Locale } from './locale'
import { voicelyMessaging } from './productMessaging'
import { voicelyMessagingZhHans, voicelyMessagingZhHant } from './productMessagingZh'

export const messagingByLocale: Record<Locale, typeof voicelyMessaging> = {
  en: voicelyMessaging,
  'zh-Hans': voicelyMessagingZhHans,
  'zh-Hant': voicelyMessagingZhHant,
}

/** Pages linked from the landing page footer, by their English path. Every one exists in all three languages. */
export const footerPages: { path: string; title: Record<Locale, string> }[] = [
  { path: '/privacy', title: { en: 'Privacy Policy', 'zh-Hans': '隐私政策', 'zh-Hant': '隱私權政策' } },
  { path: '/support', title: { en: 'Support', 'zh-Hans': '支持', 'zh-Hant': '支援' } },
  { path: '/compare/transcription-apps', title: { en: 'Compare transcription apps', 'zh-Hans': '转写 App 比较', 'zh-Hant': '轉寫 App 比較' } },
  { path: '/guides/does-my-transcription-app-upload-audio', title: { en: 'Does my app upload audio?', 'zh-Hans': 'App 会不会上传录音？', 'zh-Hant': 'App 會不會上傳錄音？' } },
  { path: '/compare/voicely-vs-whisper-notes', title: { en: 'Voicely vs Whisper Notes', 'zh-Hans': 'Voicely 对比 Whisper Notes', 'zh-Hant': 'Voicely 與 Whisper Notes 比較' } },
  { path: '/compare/voicely-vs-aiko', title: { en: 'Voicely vs Aiko', 'zh-Hans': 'Voicely 对比 Aiko', 'zh-Hant': 'Voicely 與 Aiko 比較' } },
  { path: '/compare/voicely-vs-otter', title: { en: 'Voicely vs Otter', 'zh-Hans': 'Voicely 对比 Otter', 'zh-Hant': 'Voicely 與 Otter 比較' } },
  { path: '/compare/voicely-vs-yating', title: { en: 'Voicely vs Yating', 'zh-Hans': 'Voicely 对比雅婷逐字稿', 'zh-Hant': 'Voicely 與雅婷逐字稿比較' } },
  { path: '/compare/voicely-vs-iphone-voice-memos', title: { en: 'Voicely vs Voice Memos', 'zh-Hans': 'Voicely 对比语音备忘录', 'zh-Hant': 'Voicely 與語音備忘錄比較' } },
  { path: '/compare/speech-recognition-models', title: { en: 'Speech models compared', 'zh-Hans': '语音识别模型对比', 'zh-Hant': '語音辨識模型比較' } },
  { path: '/guides/transcribe-meetings-on-mac-locally', title: { en: 'Transcribe meetings on a Mac', 'zh-Hans': '在 Mac 上本地转写会议', 'zh-Hant': '在 Mac 上本機轉寫會議' } },
  { path: '/guides/iphone-offline-meeting-transcription', title: { en: 'Transcribe meetings offline on iPhone', 'zh-Hans': 'iPhone 离线转写会议录音', 'zh-Hant': 'iPhone 離線轉逐字稿' } },
  { path: '/guides/lecture-recording-transcription', title: { en: 'Lecture recordings to text', 'zh-Hans': '上课录音转文字', 'zh-Hant': '上課錄音轉文字' } },
  { path: '/guides/interview-transcription', title: { en: 'Transcribe an interview', 'zh-Hans': '访谈录音转文字稿', 'zh-Hant': '訪談錄音轉逐字稿' } },
  { path: '/guides/transcribe-audio-files', title: { en: 'Transcribe audio files', 'zh-Hans': '录音文件转文字', 'zh-Hant': '錄音檔轉文字' } },
  { path: '/guides/speaker-labels-in-transcripts', title: { en: 'Speaker labels', 'zh-Hans': '区分说话人', 'zh-Hant': '區分說話者' } },
  { path: '/guides/mixed-language-meeting-transcription', title: { en: 'Meetings that mix languages', 'zh-Hans': '中英夹杂的会议', 'zh-Hant': '中英夾雜的會議' } },
]

type SiteCopy = {
  navFeatures: string
  navHowItWorks: string
  navPrivacy: string
  navSupport: string
  getItFree: string
  comingSoon: string
  featuresEyebrow: string
  featuresHeading: string
  howEyebrow: string
  howHeading: string
  privacyEyebrow: string
  privacyHeading: string
  ctaHeading: string
  contact: string
  languageLabel: string
  title: string
  description: string
}

export const siteCopy: Record<Locale, SiteCopy> = {
  en: {
    navFeatures: 'Features',
    navHowItWorks: 'How it works',
    navPrivacy: 'Privacy',
    navSupport: 'Support',
    getItFree: 'Get it free on the App Store',
    comingSoon: 'Coming soon to the App Store',
    featuresEyebrow: 'Features',
    featuresHeading: 'Made for meetings that run an hour, not ten-second memos.',
    howEyebrow: 'How it works',
    howHeading: 'From a long meeting to a searchable transcript.',
    privacyEyebrow: 'Privacy and how it runs',
    privacyHeading: 'The transcript is made where the recording is.',
    ctaHeading: 'Free for iPhone, iPad and Mac.',
    contact: 'Contact',
    languageLabel: 'Language',
    title: 'Voicely - Meeting transcription on your device',
    description:
      'Voicely records meetings on iPhone, iPad and Mac and transcribes them on the device, with no account and no audio uploaded. Free, works offline, handles many languages, even mixed in one meeting.',
  },
  'zh-Hant': {
    navFeatures: '功能',
    navHowItWorks: '使用方式',
    navPrivacy: '隱私',
    navSupport: '支援',
    getItFree: '在 App Store 免費下載',
    comingSoon: '即將在 App Store 推出',
    featuresEyebrow: '功能',
    featuresHeading: '為一小時的會議設計，不是十秒的備忘。',
    howEyebrow: '使用方式',
    howHeading: '從一場長會議，到可以搜尋的逐字稿。',
    privacyEyebrow: '隱私與運作方式',
    privacyHeading: '錄音在哪裡，逐字稿就在哪裡產生。',
    ctaHeading: 'iPhone、iPad 和 Mac 都能免費使用。',
    contact: '聯絡我們',
    languageLabel: '語言',
    title: 'Voicely - 在裝置上完成的會議逐字稿',
    description:
      'Voicely 在 iPhone、iPad 和 Mac 上錄下會議並直接在裝置上轉成逐字稿，不用帳號，錄音不上傳。免費、離線可用，支援多種語言，中英夾雜也能轉。',
  },
  'zh-Hans': {
    navFeatures: '功能',
    navHowItWorks: '使用方法',
    navPrivacy: '隐私',
    navSupport: '支持',
    getItFree: '在 App Store 免费下载',
    comingSoon: '即将在 App Store 推出',
    featuresEyebrow: '功能',
    featuresHeading: '为一小时的会议设计，不是十秒的备忘。',
    howEyebrow: '使用方法',
    howHeading: '从一场长会议，到可以搜索的文字稿。',
    privacyEyebrow: '隐私与运行方式',
    privacyHeading: '录音在哪里，文字稿就在哪里生成。',
    ctaHeading: 'iPhone、iPad 和 Mac 都能免费使用。',
    contact: '联系我们',
    languageLabel: '语言',
    title: 'Voicely - 在设备上完成的会议录音转文字',
    description:
      'Voicely 在 iPhone、iPad 和 Mac 上录下会议并直接在设备上转成文字，无需账号，录音不上传。免费、离线可用，支持多种语言，中英夹杂也能转。',
  },
}
