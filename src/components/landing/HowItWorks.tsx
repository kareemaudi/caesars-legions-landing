import { useLanguage } from '../../contexts/LanguageContext'
import { t } from '../../lib/translations'

interface StepCardProps {
  number: string
  emoji: string
  title: string
  description: string
}

function StepCard({ number, emoji, title, description }: StepCardProps) {
  return (
    <div className="group relative text-center">
      {/* Number badge */}
      <div className="absolute -top-2 left-1/2 -translate-x-1/2 z-10">
        <div className="w-12 h-12 rounded-full bg-gold text-background flex items-center justify-center text-xl font-bold shadow-lg shadow-gold/30">
          {number}
        </div>
      </div>

      {/* Card */}
      <div className="pt-8 p-6 rounded-2xl border border-white/10 bg-white/[0.02] backdrop-blur-sm transition-all duration-300 hover:border-gold/30 hover:bg-white/[0.04] hover:shadow-xl hover:shadow-gold/10">
        {/* Icon */}
        <div className="text-6xl mb-4">{emoji}</div>

        {/* Title */}
        <h3 className="text-xl font-bold text-white mb-2">{title}</h3>

        {/* Description */}
        <p className="text-sm text-white/60 leading-relaxed">{description}</p>
      </div>

      {/* Connector line (hidden on mobile) */}
      {number !== '3' && (
        <div className="hidden md:block absolute top-1/3 left-[60%] w-[80%] h-0.5 bg-gradient-to-r from-gold/50 to-transparent" />
      )}
    </div>
  )
}

export function HowItWorks() {
  const { lang } = useLanguage()

  const steps = [
    {
      number: '1',
      emoji: '💬',
      titleKey: 'how_step1_title',
      descKey: 'how_step1_desc'
    },
    {
      number: '2',
      emoji: '⚙️',
      titleKey: 'how_step2_title',
      descKey: 'how_step2_desc'
    },
    {
      number: '3',
      emoji: '🎯',
      titleKey: 'how_step3_title',
      descKey: 'how_step3_desc'
    }
  ]

  return (
    <section id="how-it-works" className="py-20 px-4">
      <div className="container mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            {t('how_title', lang)}
          </h2>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6 max-w-6xl mx-auto relative">
          {steps.map((step) => (
            <StepCard
              key={step.number}
              number={step.number}
              emoji={step.emoji}
              title={t(step.titleKey as any, lang) as string}
              description={t(step.descKey as any, lang) as string}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
