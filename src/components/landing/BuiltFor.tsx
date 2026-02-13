import { useLanguage } from '../../contexts/LanguageContext'
import { t } from '../../lib/translations'

export function BuiltFor() {
  const { lang } = useLanguage()

  return (
    <section className="border-b border-white/10 py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl text-center mb-12">
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-white md:text-4xl lg:text-5xl">
            {t('builtfor_title', lang)}
          </h2>
          <p className="text-base text-white/70 md:text-lg leading-relaxed">
            {t('builtfor_subtitle', lang)}
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {/* Solo Founders */}
          <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-6 transition-all hover:border-gold/30 hover:bg-white/10">
            <div className="space-y-3">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-gold">
                {t('builtfor_solo_badge', lang)}
              </p>
              <p className="text-xl font-semibold text-white leading-tight">
                {t('builtfor_solo_title', lang)}
              </p>
              <p className="text-sm text-white/60 leading-relaxed">
                {t('builtfor_solo_desc', lang)}
              </p>
            </div>
          </div>

          {/* Growing Teams - Highlighted */}
          <div className="flex flex-col justify-between rounded-2xl border-2 border-gold/40 bg-gradient-to-br from-gold/10 to-gold/5 backdrop-blur-sm p-6 shadow-xl shadow-gold/20 transition-all hover:border-gold/60 hover:shadow-2xl hover:shadow-gold/30 scale-105 md:scale-110">
            <div className="space-y-3">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-gold">
                {t('builtfor_team_badge', lang)}
              </p>
              <p className="text-xl font-semibold text-white leading-tight">
                {t('builtfor_team_title', lang)}
              </p>
              <p className="text-sm text-white/60 leading-relaxed">
                {t('builtfor_team_desc', lang)}
              </p>
            </div>
          </div>

          {/* Multi-function Orgs */}
          <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-6 transition-all hover:border-gold/30 hover:bg-white/10">
            <div className="space-y-3">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-gold">
                {t('builtfor_org_badge', lang)}
              </p>
              <p className="text-xl font-semibold text-white leading-tight">
                {t('builtfor_org_title', lang)}
              </p>
              <p className="text-sm text-white/60 leading-relaxed">
                {t('builtfor_org_desc', lang)}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
