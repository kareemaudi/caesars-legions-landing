import { useLanguage } from '../../contexts/LanguageContext'
import { t } from '../../lib/translations'
import { Target, Megaphone, Cog, DollarSign, Users } from '../icons/Icons'

export function OneOS() {
  const { lang } = useLanguage()

  const departments = [
    { key: 'oneos_dept_management', icon: Target },
    { key: 'oneos_dept_marketing', icon: Megaphone },
    { key: 'oneos_dept_operations', icon: Cog },
    { key: 'oneos_dept_finance', icon: DollarSign },
    { key: 'oneos_dept_customer', icon: Users },
  ] as const

  return (
    <section className="border-b border-white/10 py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid gap-10 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1.2fr)] md:items-center">
          {/* Left side: Text */}
          <div className="space-y-6">
            <h2 className="max-w-xl text-3xl font-bold tracking-tight text-white md:text-4xl lg:text-5xl">
              {t('oneos_title', lang)}
            </h2>
            <p className="max-w-lg text-base text-white/70 leading-relaxed md:text-lg">
              {t('oneos_description', lang)}
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm p-5 transition-all hover:border-gold/30 hover:bg-white/10">
                <p className="text-sm font-semibold text-gold mb-2">
                  {t('oneos_card1_title', lang)}
                </p>
                <p className="text-sm text-white/60 leading-relaxed">
                  {t('oneos_card1_desc', lang)}
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm p-5 transition-all hover:border-gold/30 hover:bg-white/10">
                <p className="text-sm font-semibold text-gold mb-2">
                  {t('oneos_card2_title', lang)}
                </p>
                <p className="text-sm text-white/60 leading-relaxed">
                  {t('oneos_card2_desc', lang)}
                </p>
              </div>
            </div>
          </div>

          {/* Right side: Department Grid Card */}
          <div>
            <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm shadow-2xl overflow-hidden">
              <div className="border-b border-white/10 px-6 py-5">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold mb-1">
                  {t('oneos_card_title', lang)}
                </p>
                <p className="text-sm text-white/60">
                  {t('oneos_card_subtitle', lang)}
                </p>
              </div>
              <div className="p-6">
                <div className="grid gap-3 md:grid-cols-3">
                  {departments.map(({ key, icon: Icon }) => (
                    <div
                      key={key}
                      className="flex flex-col gap-3 rounded-xl border border-white/10 bg-gradient-to-br from-gold/10 to-gold/5 p-4 transition-all hover:border-gold/30 hover:from-gold/20 hover:to-gold/10 hover:scale-105"
                    >
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gold/20 text-gold">
                        <Icon className="w-5 h-5" />
                      </div>
                      <p className="text-xs font-semibold text-white leading-tight">
                        {t(key, lang)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
