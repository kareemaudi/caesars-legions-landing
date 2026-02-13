import { useLanguage } from '../../contexts/LanguageContext'
import { t } from '../../lib/translations'
import { Globe, Layers, Zap } from '../icons/Icons'

export function Extensibility() {
  const { lang } = useLanguage()

  const features = [
    {
      icon: Globe,
      titleKey: 'extensibility_integrations',
      descKey: 'extensibility_integrations_desc',
    },
    {
      icon: Zap,
      titleKey: 'extensibility_automations',
      descKey: 'extensibility_automations_desc',
    },
    {
      icon: Layers,
      titleKey: 'extensibility_apis',
      descKey: 'extensibility_apis_desc',
    },
  ] as const

  return (
    <section className="border-b bg-background">
      <div className="container mx-auto px-4 py-16 md:py-20">
        <div className="grid gap-10 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1.2fr)] md:items-center">
          
          {/* Left side: Text */}
          <div className="space-y-5">
            <h2 className="text-3xl font-bold tracking-tight text-white md:text-4xl lg:text-5xl">
              {t('extensibility_title', lang)}
            </h2>
            <p className="max-w-lg text-sm text-white/70 md:text-base leading-relaxed">
              {t('extensibility_desc', lang)}
            </p>
            <div className="grid gap-4 text-sm text-white sm:grid-cols-3">
              {features.map(({ icon: Icon, titleKey, descKey }) => (
                <div key={titleKey} className="space-y-2">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gold/10 text-gold mb-3">
                    <Icon className="w-5 h-5" />
                  </div>
                  <p className="font-semibold text-white">{t(titleKey as any, lang)}</p>
                  <p className="text-xs text-white/60 leading-relaxed">
                    {t(descKey as any, lang)}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right side: API Preview Card */}
          <div>
            <div className="rounded-3xl border border-gold/20 bg-gradient-to-br from-gold/5 via-background to-background backdrop-blur-sm p-6 shadow-2xl">
              <div className="mb-4">
                <span className="inline-block px-3 py-1 rounded-full bg-gold/20 text-gold text-xs font-semibold uppercase tracking-[0.16em] mb-3">
                  {t('extensibility_card_badge', lang)}
                </span>
                <p className="text-sm text-white/70 leading-relaxed">
                  {t('extensibility_card_title', lang)}
                </p>
              </div>
              <div className="space-y-3 text-[11px] text-white/70">
                <div className="rounded-xl border border-white/10 bg-background/60 p-4 font-mono">
                  <span className="text-gold">POST</span>{' '}
                  <span className="text-white">/agents/run</span>{' '}
                  <span className="ml-2 rounded bg-gold/20 px-2 py-0.5 text-[10px] uppercase tracking-[0.16em] text-gold">
                    {t('extensibility_api_badge', lang)}
                  </span>
                </div>
                <p className="leading-relaxed">
                  {t('extensibility_api_desc', lang)}
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
