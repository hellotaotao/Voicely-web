import './App.css'
import { LiveTranscriptionDemo } from './demo/LiveTranscriptionDemo'
import { type Locale, htmlLang, localeLabel, locales, localizedPath } from './locale'
import { footerPages, messagingByLocale, siteCopy } from './siteCopy'

function AppStoreCallToAction({ className, locale }: { className: string; locale: Locale }) {
  const messaging = messagingByLocale[locale]
  const copy = siteCopy[locale]
  if (messaging.appStoreUrl) {
    return (
      <a className={className} href={messaging.appStoreUrl}>
        {copy.getItFree}
      </a>
    )
  }
  return <span className={`${className} is-pending`}>{copy.comingSoon}</span>
}

function LanguageSwitch({ locale }: { locale: Locale }) {
  return (
    <div className="lang-switch" aria-label={siteCopy[locale].languageLabel}>
      {locales.map((other) =>
        other === locale ? (
          <span key={other} aria-current="true" lang={htmlLang[other]}>
            {localeLabel[other]}
          </span>
        ) : (
          <a key={other} href={localizedPath(other, '/')} lang={htmlLang[other]} hrefLang={htmlLang[other]}>
            {localeLabel[other]}
          </a>
        ),
      )}
    </div>
  )
}

function App({ locale = 'en' }: { locale?: Locale }) {
  const messaging = messagingByLocale[locale]
  const copy = siteCopy[locale]
  return (
    <main className="page-shell">
      <nav className="nav-bar" aria-label="Primary navigation">
        <a className="brand" href="#top" aria-label="Voicely">
          <img className="brand-mark" src="/brand-icon.png" alt="" width={30} height={30} />
          Voicely
        </a>
        <div className="nav-links">
          <a href="#features">{copy.navFeatures}</a>
          <a href="#how-it-works">{copy.navHowItWorks}</a>
          <a href="#privacy">{copy.navPrivacy}</a>
          <a href={localizedPath(locale, '/support')}>{copy.navSupport}</a>
        </div>
        <LanguageSwitch locale={locale} />
        <AppStoreCallToAction className="nav-cta" locale={locale} />
      </nav>

      <section id="top" className="hero-section">
        <div className="hero-copy">
          <p className="eyebrow">{messaging.hero.eyebrow}</p>
          <h1>{messaging.hero.headline}</h1>
          <p className="hero-subtitle">{messaging.hero.subheadline}</p>
          <div className="hero-actions">
            <AppStoreCallToAction className="primary-button" locale={locale} />
            <a className="secondary-button" href="#how-it-works">{copy.navHowItWorks}</a>
          </div>
        </div>

        <div className="app-shot">
          <LiveTranscriptionDemo locale={locale} />
        </div>
      </section>

      <section className="audience-strip facts-strip">
        {messaging.facts.map((item) => (
          <article key={item}>{item}</article>
        ))}
      </section>

      <section id="features" className="content-section light-section">
        <div className="section-heading centered">
          <p className="eyebrow">{copy.featuresEyebrow}</p>
          <h2>{copy.featuresHeading}</h2>
        </div>
        <div className="feature-grid four-column">
          {messaging.features.map((feature) => (
            <article className="feature-card" key={feature.title}>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="how-it-works" className="workflow-section">
        <div className="section-heading">
          <p className="eyebrow">{copy.howEyebrow}</p>
          <h2>{copy.howHeading}</h2>
        </div>
        <div className="workflow-rail four-steps">
          {messaging.workflow.map((step, index) => (
            <article className="workflow-step" key={step.action}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <h3>{step.action}</h3>
              <p>{step.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="privacy" className="proof-section">
        <div>
          <p className="eyebrow">{copy.privacyEyebrow}</p>
          <h2>{copy.privacyHeading}</h2>
          <ul className="proof-list">
            {messaging.underTheHood.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div className="trust-stack">
          {messaging.privacy.map((item) => (
            <article className="trust-card" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="final-cta">
        <p className="eyebrow">Voicely</p>
        <h2>{copy.ctaHeading}</h2>
        <ul className="requirements">
          {messaging.requirements.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <AppStoreCallToAction className="primary-button" locale={locale} />
        <div className="footer-links">
          {footerPages.map((page) => (
            <a key={page.path} href={localizedPath(locale, page.path)}>
              {page.title[locale]}
            </a>
          ))}
          <a href="mailto:hellotaotao@gmail.com">{copy.contact}</a>
        </div>
      </section>
    </main>
  )
}

export default App
