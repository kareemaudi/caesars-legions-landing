import { useLanguage } from '../../contexts/LanguageContext'
import { t } from '../../lib/translations'

export function TrustBar() {
  const { lang } = useLanguage()

  const roles = ['trust_role_1', 'trust_role_2', 'trust_role_3', 'trust_role_4'] as const

  return (
    <section className="border-t border-b border-white/10 bg-background/50 backdrop-blur-sm">
      <div className="container mx-auto px-4 py-8 md:py-10">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <p className="max-w-xs text-sm font-medium text-white/70">
            {t('trust_text', lang)}
          </p>
          <div className="grid w-full grid-cols-2 gap-4 text-xs sm:grid-cols-4 md:gap-6">
            {roles.map((role) => (
              <div
                key={role}
                className="flex h-10 items-center justify-center rounded-lg border border-gold/30 bg-gold/5 text-[11px] font-semibold uppercase tracking-[0.16em] text-gold backdrop-blur-sm transition-all hover:border-gold/50 hover:bg-gold/10"
              >
                {t(role, lang)}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
