import { useLanguage } from '../../contexts/LanguageContext'
import { t } from '../../lib/translations'

export function CTASection() {
  const { lang } = useLanguage()

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl rounded-3xl border-2 border-gold/30 bg-gradient-to-br from-gold/10 via-gold/5 to-background backdrop-blur-sm px-6 py-10 text-center shadow-2xl shadow-gold/20 md:px-10 md:py-14">
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-white md:text-4xl lg:text-5xl">
            {t('cta_title', lang)}
          </h2>
          <p className="mb-8 text-base text-white/70 md:text-lg leading-relaxed">
            {t('cta_subtitle', lang)}
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row sm:justify-center">
            <a
              href="https://app.mubyn.com/signup"
              className="w-full sm:w-auto rounded-full bg-gold px-10 py-4 text-base font-semibold text-background shadow-xl transition-all hover:bg-gold-light hover:scale-105 hover:shadow-2xl hover:shadow-gold/40"
            >
              {t('cta_button_primary', lang)}
            </a>
            <a
              href="https://mubyn.com/#products"
              className="w-full sm:w-auto rounded-full border-2 border-white/30 bg-white/10 backdrop-blur-sm px-10 py-4 text-base font-semibold text-white transition-all hover:bg-white/20 hover:border-white/50"
            >
              {t('cta_button_secondary', lang)}
            </a>
          </div>
          <p className="mt-6 text-xs text-white/50">
            {t('cta_footer_text', lang)}
          </p>
        </div>
      </div>
    </section>
  )
}
