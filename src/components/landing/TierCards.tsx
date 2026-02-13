import { useLanguage } from '../../contexts/LanguageContext'
import { t } from '../../lib/translations'

interface PricingTierProps {
  name: string
  price: string
  description: string
  features: string[]
  isPopular: boolean
  badge?: string
}

function PricingTier({ name, price, description, features, isPopular, badge }: PricingTierProps) {
  const { lang } = useLanguage()

  return (
    <div 
      className={`relative p-8 rounded-2xl border backdrop-blur-xl transition-all duration-300 hover:scale-105 ${
        isPopular 
          ? 'border-gold bg-gold/10 shadow-xl shadow-gold/20' 
          : 'border-white/10 bg-white/[0.02]'
      }`}
    >
      {/* Popular Badge */}
      {isPopular && badge && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
          <span className="px-4 py-1 rounded-full bg-gold text-background text-xs font-bold shadow-lg">
            {badge}
          </span>
        </div>
      )}

      {/* Name */}
      <h3 className="text-2xl font-bold text-white mb-2">{name}</h3>

      {/* Description */}
      <p className="text-sm text-white/60 mb-6">{description}</p>

      {/* Price */}
      <div className="mb-8">
        <div className="flex items-baseline gap-1">
          <span className="text-5xl font-bold text-white">{price}</span>
          <span className="text-white/60">{lang === 'ar' ? '/شهر' : '/mo'}</span>
        </div>
      </div>

      {/* Features */}
      <ul className="space-y-3 mb-8">
        {features.map((feature, index) => (
          <li key={index} className="flex items-start gap-2 text-sm text-white/80">
            <span className="text-gold mt-0.5">✓</span>
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      {/* CTA Button */}
      <button 
        className={`w-full py-3 rounded-lg font-semibold transition-all ${
          isPopular
            ? 'bg-gold text-background hover:bg-gold-light hover:shadow-lg hover:shadow-gold/30'
            : 'border-2 border-white/20 bg-white/5 text-white hover:bg-white/10 hover:border-white/30'
        }`}
      >
        {lang === 'ar' ? 'ابدأ الآن' : 'Get Started'}
      </button>
    </div>
  )
}

export function TierCards() {
  const { lang } = useLanguage()

  const tiers = [
    {
      nameKey: 'tier_free_name',
      price: '$0',
      descKey: 'tier_free_desc',
      featuresKey: 'tier_free_features',
      isPopular: false
    },
    {
      nameKey: 'tier_growth_name',
      price: '$29',
      descKey: 'tier_growth_desc',
      featuresKey: 'tier_growth_features',
      badgeKey: 'tier_growth_badge',
      isPopular: true
    },
    {
      nameKey: 'tier_scale_name',
      price: '$99',
      descKey: 'tier_scale_desc',
      featuresKey: 'tier_scale_features',
      isPopular: false
    }
  ]

  return (
    <section id="pricing" className="py-20 px-4">
      <div className="container mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            {t('pricing_title', lang)}
          </h2>
          <p className="text-lg text-white/60 max-w-2xl mx-auto">
            {t('pricing_subtitle', lang)}
          </p>
        </div>

        {/* Pricing Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {tiers.map((tier, index) => (
            <PricingTier
              key={index}
              name={t(tier.nameKey as any, lang) as string}
              price={tier.price}
              description={t(tier.descKey as any, lang) as string}
              features={t(tier.featuresKey as any, lang) as string[]}
              isPopular={tier.isPopular}
              badge={tier.badgeKey ? t(tier.badgeKey as any, lang) as string : undefined}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
