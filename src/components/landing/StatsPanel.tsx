import { useLanguage } from '../../contexts/LanguageContext'
import { t } from '../../lib/translations'

export function StatsPanel() {
  const { lang } = useLanguage()

  const stats = [
    { value: 'stat_hours', label: 'stat_hours_label' },
    { value: 'stat_functions', label: 'stat_functions_label' },
    { value: 'stat_faster', label: 'stat_faster_label' },
    { value: 'stat_247', label: 'stat_247_label' },
  ] as const

  return (
    <div className="space-y-6 rounded-3xl border border-gold/30 bg-gradient-to-br from-gold/10 to-gold/5 backdrop-blur-sm p-6 shadow-2xl">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold">
        {t('stats_title', lang)}
      </p>
      <div className="grid grid-cols-2 gap-4">
        {stats.map(({ value, label }) => (
          <div key={value} className="space-y-1">
            <p className="text-3xl font-bold text-gold">
              {t(value, lang)}
            </p>
            <p className="text-xs text-white/70 leading-tight">
              {t(label, lang)}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}
