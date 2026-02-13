import { useLanguage } from '../../contexts/LanguageContext'
import { t } from '../../lib/translations'

interface DepartmentCardProps {
  emoji: string
  title: string
  description: string
  features: string[]
  badge: string
  isLive: boolean
}

function DepartmentCard({ emoji, title, description, features, badge, isLive }: DepartmentCardProps) {
  return (
    <div className="group relative p-6 rounded-2xl border border-white/10 bg-white/[0.02] backdrop-blur-sm transition-all duration-300 hover:border-gold/30 hover:bg-white/[0.04] hover:shadow-xl hover:shadow-gold/10">
      {/* Badge */}
      <div className="absolute top-4 right-4">
        <span className={`text-xs font-semibold px-3 py-1 rounded-full ${isLive ? 'bg-green-500/20 text-green-400 border border-green-500/30' : 'bg-gold/20 text-gold border border-gold/30'}`}>
          {badge}
        </span>
      </div>

      {/* Icon */}
      <div className="text-5xl mb-4">{emoji}</div>

      {/* Title */}
      <h3 className="text-xl font-bold text-white mb-2">{title}</h3>

      {/* Description */}
      <p className="text-sm text-white/60 mb-4 leading-relaxed">{description}</p>

      {/* Features */}
      <ul className="space-y-2">
        {features.map((feature, index) => (
          <li key={index} className="flex items-start gap-2 text-sm text-white/70">
            <span className="text-gold mt-0.5">•</span>
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      {/* Hover border glow */}
      <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" 
           style={{ background: 'linear-gradient(135deg, transparent 0%, rgba(212, 168, 67, 0.1) 50%, transparent 100%)' }} 
      />
    </div>
  )
}

export function Departments() {
  const { lang } = useLanguage()

  const departments = [
    {
      emoji: '📈',
      titleKey: 'dept_marketing_title',
      descKey: 'dept_marketing_desc',
      featuresKey: 'dept_marketing_features',
      badgeKey: 'badge_live',
      isLive: true
    },
    {
      emoji: '⚙️',
      titleKey: 'dept_operations_title',
      descKey: 'dept_operations_desc',
      featuresKey: 'dept_operations_features',
      badgeKey: 'badge_live',
      isLive: true
    },
    {
      emoji: '💬',
      titleKey: 'dept_customer_title',
      descKey: 'dept_customer_desc',
      featuresKey: 'dept_customer_features',
      badgeKey: 'badge_live',
      isLive: true
    },
    {
      emoji: '💰',
      titleKey: 'dept_finance_title',
      descKey: 'dept_finance_desc',
      featuresKey: 'dept_finance_features',
      badgeKey: 'badge_soon',
      isLive: false
    }
  ]

  return (
    <section id="departments" className="py-20 px-4">
      <div className="container mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            {t('departments_title', lang)}
          </h2>
          <p className="text-lg text-white/60 max-w-2xl mx-auto">
            {t('departments_subtitle', lang)}
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
          {departments.map((dept, index) => (
            <DepartmentCard
              key={index}
              emoji={dept.emoji}
              title={t(dept.titleKey as any, lang) as string}
              description={t(dept.descKey as any, lang) as string}
              features={t(dept.featuresKey as any, lang) as string[]}
              badge={t(dept.badgeKey as any, lang) as string}
              isLive={dept.isLive}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
