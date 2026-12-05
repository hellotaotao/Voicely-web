import { voicelyMessaging } from './productMessaging'

type Messaging = typeof voicelyMessaging

/** Traditional Chinese, in the words used in Taiwan. */
export const voicelyMessagingZhHant: Messaging = {
  ...voicelyMessaging,
  hero: {
    eyebrow: 'iPhone、iPad 和 Mac 的會議逐字稿',
    headline: '會議逐字稿，在你的裝置上完成。',
    subheadline:
      'Voicely 邊錄邊轉，按下停止後幾秒就完成。語音模型在你的裝置上執行，錄音不會被上傳到任何地方轉寫。',
  },
  facts: ['免費', '不用帳號', '離線也能轉寫', '多種語言，中英夾雜也行'],
  features: [
    {
      title: '錄音時就有文字和說話者',
      description:
        '會議進行中就能看到逐字稿；第二個人開口後，每段都會標出是誰說的。按下停止，Voicely 轉完最後幾秒，筆記就完成了。',
    },
    {
      title: '鎖定螢幕也會繼續',
      description: '鎖定 iPhone 或切到其他 App，錄音和轉寫都會繼續。可以在鎖定畫面和動態島暫停或繼續。',
    },
    {
      title: '中英夾雜',
      description:
        '「中文和其他語言」支援約 30 種語言，也能處理同一場會議裡切換語言，例如中英夾雜。只有英文或其他歐洲語言的錄音，選「英文和歐洲語言」會轉得更快。',
    },
    {
      title: '準時停止',
      description: '錄音前或錄音中都能設定長度或結束時間。停止前會提醒你，一鍵就能延長，忘了按停止也不會錄上好幾個小時。',
    },
    {
      title: '點一句就播放',
      description: '從你點的那一句開始播放，播放時逐字稿會跟著捲動。',
    },
    {
      title: '資料夾和搜尋',
      description: '把筆記分到最多四個資料夾。可以搜尋標題和完整逐字稿，筆記裡每個符合的地方都會標出來。',
    },
    {
      title: '匯入音訊檔',
      description: '從「檔案」或其他 App 匯入錄音，用同樣的方式轉寫。',
    },
    {
      title: '透過 iCloud 同步',
      description: '為 Voicely 開啟 iCloud，筆記就會出現在你的其他裝置上，用的是你自己的 iCloud 帳號。',
    },
  ],
  workflow: [
    { action: '錄音', detail: '會議開始時點錄音，也可以設定到結束時間自動停止。' },
    { action: '跟著看', detail: '大家說話時，逐字稿就出現在你手上的裝置。' },
    { action: '停止', detail: '轉完最後幾秒，筆記就完成了。' },
    { action: '使用', detail: '複製或分享文字，之後也能在所有筆記裡搜尋到它。' },
  ],
  privacy: [
    {
      title: '在裝置上轉寫',
      description: '語音辨識在你的 iPhone、iPad 或 Mac 上執行，不需要網路，錄音不會被傳到任何地方轉寫。',
    },
    {
      title: '我們什麼也看不到',
      description:
        '沒有帳號、沒有廣告、沒有分析追蹤，也沒有開發者伺服器。錄音和逐字稿只留在你的裝置上，開啟 iCloud 的話，也在你自己的 iCloud 帳號裡。',
    },
    {
      title: '如實說明限制',
      description:
        'Voicely 沒有任何合規認證，也不能取代你所在機構對錄音同意和保存的規定。準確度取決於錄音條件：距離、噪音，以及多人同時說話。',
    },
  ],
  underTheHood: [
    '千問 Qwen3-ASR 0.6B 處理所有語言：Mac 上用 GPU，iPhone 和 iPad 上用神經網路引擎',
    'Parakeet Ultra（以 NVIDIA Parakeet TDT 0.6B v3 為基礎）處理英文和其他 24 種歐洲語言的段落',
    'Nemotron 3 說話者辨識，錄音時就標出是誰在說話',
    '語音活動偵測：跳過靜音，在停頓處切分錄音',
    'Mac 版三個模型都隨 App 安裝。iPhone 和 iPad 上（iOS / iPadOS 26 或更新版本），Parakeet Ultra（約 560 MB）會在安裝 App 時透過 Wi-Fi 自動下載；下載完成前，以及在 iOS 18 上，全部由千問轉寫',
  ],
  requirements: [
    'iOS / iPadOS 18 或更新版本的 iPhone 或 iPad',
    '搭載 Apple 晶片、macOS 15 或更新版本的 Mac',
    '約 1.7 GB 儲存空間，大部分是語音模型',
  ],
}

/** Simplified Chinese, in the words used on the mainland. */
export const voicelyMessagingZhHans: Messaging = {
  ...voicelyMessaging,
  hero: {
    eyebrow: 'iPhone、iPad 和 Mac 上的会议录音转文字',
    headline: '会议文字稿，在你的设备上完成。',
    subheadline:
      'Voicely 边录边转，按下停止后几秒就完成。语音模型在你的设备上运行，录音不会被上传到任何地方转写。',
  },
  facts: ['免费', '无需账号', '离线也能转写', '多种语言，中英夹杂也行'],
  features: [
    {
      title: '录音时就有文字和说话人',
      description:
        '会议进行中就能看到文字稿；第二个人开口后，每段都会标出是谁说的。按下停止，Voicely 转完最后几秒，笔记就完成了。',
    },
    {
      title: '锁屏也会继续',
      description: '锁定 iPhone 或切到其他 App，录音和转写都会继续。可以在锁定屏幕和灵动岛上暂停或继续。',
    },
    {
      title: '中英夹杂',
      description:
        '「中文和其他语言」支持约 30 种语言，也能处理同一场会议里切换语言，例如中英夹杂。只有英语或其他欧洲语言的录音，选「英语和欧洲语言」会转得更快。',
    },
    {
      title: '准时停止',
      description: '录音前或录音中都能设置时长或结束时间。停止前会提醒你，一键就能延长，忘了按停止也不会录上好几个小时。',
    },
    {
      title: '点一句就播放',
      description: '从你点的那一句开始播放，播放时文字稿会跟着滚动。',
    },
    {
      title: '文件夹和搜索',
      description: '把笔记分到最多四个文件夹。可以搜索标题和完整文字稿，笔记里每个匹配的地方都会标出来。',
    },
    {
      title: '导入音频文件',
      description: '从「文件」或其他 App 导入录音，用同样的方式转写。',
    },
    {
      title: '通过 iCloud 同步',
      description: '为 Voicely 打开 iCloud，笔记就会出现在你的其他设备上，用的是你自己的 iCloud 账号。',
    },
  ],
  workflow: [
    { action: '录音', detail: '会议开始时点录音，也可以设置到结束时间自动停止。' },
    { action: '跟着看', detail: '大家说话时，文字稿就出现在你手上的设备里。' },
    { action: '停止', detail: '转完最后几秒，笔记就完成了。' },
    { action: '使用', detail: '复制或分享文字，之后也能在所有笔记里搜索到它。' },
  ],
  privacy: [
    {
      title: '在设备上转写',
      description: '语音识别在你的 iPhone、iPad 或 Mac 上运行，不需要联网，录音不会被传到任何地方转写。',
    },
    {
      title: '我们什么也看不到',
      description:
        '没有账号、没有广告、没有统计分析，也没有开发者服务器。录音和文字稿只留在你的设备上，打开 iCloud 的话，也在你自己的 iCloud 账号里。',
    },
    {
      title: '如实说明限制',
      description:
        'Voicely 没有任何合规认证，也不能取代你所在机构对录音同意和保存的规定。准确度取决于录音条件：距离、噪音，以及多人同时说话。',
    },
  ],
  underTheHood: [
    '千问 Qwen3-ASR 0.6B 处理所有语言：Mac 上用 GPU，iPhone 和 iPad 上用神经网络引擎',
    'Parakeet Ultra（基于 NVIDIA Parakeet TDT 0.6B v3）处理英语和其他 24 种欧洲语言的段落',
    'Nemotron 3 说话人识别，录音时就标出是谁在说话',
    '语音活动检测：跳过静音，在停顿处切分录音',
    'Mac 版三个模型都随 App 安装。iPhone 和 iPad 上（iOS / iPadOS 26 或更新版本），Parakeet Ultra（约 560 MB）会在安装 App 时通过 Wi-Fi 自动下载；下载完成前，以及在 iOS 18 上，全部由千问转写',
  ],
  requirements: [
    'iOS / iPadOS 18 或更新版本的 iPhone 或 iPad',
    '搭载 Apple 芯片、macOS 15 或更新版本的 Mac',
    '约 1.7 GB 存储空间，大部分是语音模型',
  ],
}
