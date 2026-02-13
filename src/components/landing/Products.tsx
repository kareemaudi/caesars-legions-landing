import { useLanguage } from '../../contexts/LanguageContext'
import { t } from '../../lib/translations'

interface ProductCardProps {
  emoji: string
  title: string
  description: string
  link: string
}

function ProductCard({ emoji, title, description, link }: ProductCardProps) {
  return (
    <a
      href={link}
      className="group relative block p-8 rounded-2xl border border-white/10 bg-white/[0.02] backdrop-blur-sm transition-all duration-300 hover:border-gold hover:bg-white/[0.04] hover:shadow-2xl hover:shadow-gold/20 hover:scale-105"
    >
      {/* Live Badge */}
      <div className="absolute top-4 right-4">
        <span className="text-xs font-semibold px-3 py-1 rounded-full bg-green-500/20 text-green-400 border border-green-500/30">
          ✅ LIVE
        </span>
      </div>

      {/* Icon */}
      <div className="text-5xl mb-4">{emoji}</div>

      {/* Title */}
      <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-gold transition-colors">
        {title}
      </h3>

      {/* Description */}
      <p className="text-white/60 leading-relaxed">
        {description}
      </p>

      {/* Arrow hint */}
      <div className="mt-6 flex items-center gap-2 text-gold font-semibold text-sm opacity-0 group-hover:opacity-100 transition-opacity">
        <span>{link.includes('ar') ? 'زيارة' : 'Visit'}</span>
        <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
        </svg>
      </div>

      {/* Hover glow */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-gold/0 via-gold/10 to-gold/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
    </a>
  )
}

export function Products() {
  const { lang } = useLanguage()

  const products = [
    {
      emoji: '📧',
      titleKey: 'product_outreach_title',
      descKey: 'product_outreach_desc',
      link: 'https://app.mubyn.com'
    },
    {
      emoji: '🤖',
      titleKey: 'product_makhlab_title',
      descKey: 'product_makhlab_desc',
      link: 'https://app.mubyn.com'
    },
    {
      emoji: '🤝',
      titleKey: 'product_csa_title',
      descKey: 'product_csa_desc',
      link: 'https://app.mubyn.com'
    }
  ]

  return (
    <section id="products" className="py-20 px-4">
      <div className="container mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            {t('products_title', lang)}
          </h2>
          <p className="text-lg text-white/60 max-w-2xl mx-auto">
            {t('products_subtitle', lang)}
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {products.map((product, index) => (
            <ProductCard
              key={index}
              emoji={product.emoji}
              title={t(product.titleKey as any, lang) as string}
              description={t(product.descKey as any, lang) as string}
              link={product.link}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
