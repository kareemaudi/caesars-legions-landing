import { useLanguage } from '../../contexts/LanguageContext'
import { t } from '../../lib/translations'

interface StatCardProps {
  value: string
  label: string
}

function StatCard({ value, label }: StatCardProps) {
  return (
    <div className="group text-center p-6">
      <div className="text-5xl sm:text-6xl md:text-7xl font-bold text-gold mb-3 group-hover:scale-110 transition-transform duration-300">
        {value}
      </div>
      <p className="text-sm sm:text-base text-white/70 leading-relaxed">
        {label}
      </p>
    </div>
  )
}

export function MarketStats() {
  const { lang } = useLanguage()

  const stats = [
    {
      valueKey: 'market_stat1_value',
      labelKey: 'market_stat1_label'
    },
    {
      valueKey: 'market_stat2_value',
      labelKey: 'market_stat2_label'
    },
    {
      valueKey: 'market_stat3_value',
      labelKey: 'market_stat3_label'
    }
  ]

  return (
    <section id="market" className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        {/* Title */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            {t('market_title', lang)}
          </h2>
        </div>

        {/* Stats Card */}
        <div className="rounded-3xl border-2 border-gold/30 bg-gradient-to-br from-gold/10 via-gold/5 to-transparent p-8 sm:p-12 backdrop-blur-xl shadow-2xl shadow-gold/20">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 mb-8">
            {stats.map((stat, index) => (
              <div key={index}>
                <StatCard
                  value={t(stat.valueKey as any, lang) as string}
                  label={t(stat.labelKey as any, lang) as string}
                />
                {index < stats.length - 1 && (
                  <div className="hidden sm:block absolute top-1/2 right-0 w-px h-20 bg-gold/20 -translate-y-1/2" />
                )}
              </div>
            ))}
          </div>

          {/* Divider */}
          <div className="w-full h-px bg-gold/20 mb-8" />

          {/* Insight */}
          <div className="text-center">
            <p className="text-base sm:text-lg md:text-xl text-white/90 leading-relaxed max-w-4xl mx-auto">
              {t('market_insight', lang)}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
