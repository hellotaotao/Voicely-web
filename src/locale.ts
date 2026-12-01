/** The languages the site is published in. English lives at the root, the others under their own prefix. */
export type Locale = 'en' | 'zh-Hans' | 'zh-Hant'

export const locales: Locale[] = ['en', 'zh-Hans', 'zh-Hant']

/** Path prefix of each language: '' for English, '/zh-hans' and '/zh-hant' for Chinese. */
export const localePrefix: Record<Locale, string> = {
  en: '',
  'zh-Hans': '/zh-hans',
  'zh-Hant': '/zh-hant',
}

/** The value for <html lang> and hreflang. */
export const htmlLang: Record<Locale, string> = {
  en: 'en',
  'zh-Hans': 'zh-Hans',
  'zh-Hant': 'zh-Hant',
}

/** How each language names itself in the language switcher. */
export const localeLabel: Record<Locale, string> = {
  en: 'English',
  'zh-Hans': '简体中文',
  'zh-Hant': '繁體中文',
}

export function localeFromPath(pathname: string): Locale {
  if (pathname === '/zh-hans' || pathname.startsWith('/zh-hans/')) return 'zh-Hans'
  if (pathname === '/zh-hant' || pathname.startsWith('/zh-hant/')) return 'zh-Hant'
  return 'en'
}

/** The same page in another language: `path` is the English path, such as '/support'. */
export function localizedPath(locale: Locale, path: string): string {
  const prefix = localePrefix[locale]
  if (path === '/') return prefix ? `${prefix}/` : '/'
  return `${prefix}${path}`
}
