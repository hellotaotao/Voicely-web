import { createContext } from 'react'
import type { Locale } from '../locale'
import { sentences } from './liveTranscriptionTimeline'

export type DemoNote = { title: string; when: string; length: string; folder: 'work' | 'clients'; preview: string }

/** The app's own labels in each language (from its Localizable.xcstrings), plus the sample notes. */
export type DemoCopy = {
  ariaLabel: string
  edit: string
  searchRecordings: string
  all: string
  noFolder: string
  work: string
  clients: string
  newFolder: string
  liveTranscript: string
  recording: string
  finalizing: string
  waiting: string
  selectRecording: string
  chooseNote: string
  transcript: string
  transcription: string
  retranscribe: string
  language: string
  allLanguages: string
  recordingTitle: string
  recordingWhen: string
  /** The demo sentences, in the same order and timing as the timeline. */
  sentences: string[]
  olderNotes: DemoNote[]
}

const englishNotes: DemoNote[] = [
  { title: '季度规划会', when: '6 Nov 2026 at 15:57', length: '72m 0s', folder: 'work', preview: '这个季度我们主要做三件事：iPad 版上线、改进新用户引导，还有把客服的回复时间压到一天以内。' },
  { title: 'Q3 Vendor Review', when: '5 Nov 2026 at 15:57', length: '52m 20s', folder: 'clients', preview: 'Thanks for joining. We want to go through the Q3 delivery numbers first and then talk about the renewal.' },
  { title: 'Hiring Debrief', when: '4 Nov 2026 at 15:57', length: '24m 20s', folder: 'work', preview: "Let's go around the room. Overall I'd say strong yes on the technical side. 沟通方面我觉得也不错。" },
  { title: 'Client Call: Onboarding Plan', when: '2 Nov 2026 at 15:57', length: '38m 10s', folder: 'clients', preview: "We'd like to roll this out to two teams first, about forty people, and then the rest of the office." },
]

const englishSentences = sentences.map((sentence) => sentence.text)

export const demoCopy: Record<Locale, DemoCopy> = {
  en: {
    ariaLabel:
      'Animation: Voicely starts recording a meeting, and the transcript appears sentence by sentence while people talk, switching between English and Chinese. When the recording stops, the note is finished with its transcript.',
    edit: 'Edit',
    searchRecordings: 'Search recordings',
    all: 'All',
    noFolder: 'No Folder',
    work: 'Work',
    clients: 'Clients',
    newFolder: 'New',
    liveTranscript: 'Live transcript',
    recording: 'Recording',
    finalizing: 'Finalizing',
    waiting: 'Recording… waiting for the first live transcript.',
    selectRecording: 'Select a recording',
    chooseNote: 'Choose a note or start a new recording.',
    transcript: 'Transcript',
    transcription: 'Transcription',
    retranscribe: 'Re-transcribe',
    language: 'Language',
    allLanguages: 'All languages',
    recordingTitle: 'Voice Note 10:02 AM',
    recordingWhen: '7 Nov 2026 at 10:02',
    sentences: englishSentences,
    olderNotes: englishNotes,
  },
  'zh-Hans': {
    ariaLabel: '动画：Voicely 开始录一场会议，大家说话时文字稿一句一句出现，中英文来回切换。停止录音后，这条笔记连同文字稿就完成了。',
    edit: '编辑',
    searchRecordings: '搜索录音',
    all: '全部',
    noFolder: '未归档',
    work: '工作',
    clients: '客户',
    newFolder: '新建',
    liveTranscript: '实时转写',
    recording: '录音中',
    finalizing: '收尾中',
    waiting: '录音中…正在等第一段实时文字。',
    selectRecording: '选择一条录音',
    chooseNote: '选择一条录音，或开始新的录音。',
    transcript: '文字稿',
    transcription: '转写',
    retranscribe: '重新转写',
    language: '语言',
    allLanguages: '中文和其他语言',
    recordingTitle: '录音 上午10:02',
    recordingWhen: '2026年11月7日 10:02',
    sentences: englishSentences,
    olderNotes: englishNotes.map((note) => ({ ...note, when: note.when.replace(/^(\d+) Nov 2026 at /, '2026年11月$1日 ') })),
  },
  'zh-Hant': {
    ariaLabel: '動畫：Voicely 開始錄一場會議，大家說話時逐字稿一句一句出現，中英文來回切換。停止錄音後，這則筆記連同逐字稿就完成了。',
    edit: '編輯',
    searchRecordings: '搜尋錄音',
    all: '全部',
    noFolder: '未分類',
    work: '工作',
    clients: '客戶',
    newFolder: '新增',
    liveTranscript: '即時轉寫',
    recording: '錄音中',
    finalizing: '收尾中',
    waiting: '錄音中…正在等第一段即時文字。',
    selectRecording: '選擇一則錄音',
    chooseNote: '選擇一則錄音，或開始新的錄音。',
    transcript: '逐字稿',
    transcription: '轉寫',
    retranscribe: '重新轉寫',
    language: '語言',
    allLanguages: '中文和其他語言',
    recordingTitle: '錄音 上午10:02',
    recordingWhen: '2026年11月7日 10:02',
    sentences: [
      englishSentences[0],
      englishSentences[1],
      '我這邊沒問題。那我把 release checklist 更新一下，下午發到群組裡。',
      englishSentences[3],
      '截圖我來做，週二之前給大家看初稿。',
    ],
    olderNotes: [
      { ...englishNotes[0], title: '季度規劃會', when: '2026年11月6日 15:57', preview: '這個季度我們主要做三件事：iPad 版上線、改善新使用者引導，還有把客服的回覆時間壓到一天以內。' },
      { ...englishNotes[1], when: '2026年11月5日 15:57' },
      { ...englishNotes[2], when: '2026年11月4日 15:57', preview: "Let's go around the room. Overall I'd say strong yes on the technical side. 溝通方面我覺得也不錯。" },
      { ...englishNotes[3], when: '2026年11月2日 15:57' },
    ],
  },
}

export const DemoCopyContext = createContext<DemoCopy>(demoCopy.en)
