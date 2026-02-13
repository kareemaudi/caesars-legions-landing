import { useState, useEffect } from 'react'
import { useLanguage } from '../../contexts/LanguageContext'
import { t } from '../../lib/translations'

const HERO_PHRASES_AR = [
  'كن الخطوة التالية الكبيرة',
  'دع الذكاء الاصطناعي يعمل من أجلك',
  'حوّل عملك لنظام تشغيل ذكي',
  'ابنِ. شغّل. انمُ.'
]

const HERO_PHRASES_EN = [
  'Be the next big thing.',
  'Let AI run the busywork.',
  'Turn your business into an OS.',
  'Build. Run. Grow.'
]

export function Hero() {
  const { lang } = useLanguage()
  const [phraseIndex, setPhraseIndex] = useState(0)
  const [isVisible, setIsVisible] = useState(true)

  const phrases = lang === 'ar' ? HERO_PHRASES_AR : HERO_PHRASES_EN

  useEffect(() => {
    const interval = setInterval(() => {
      setIsVisible(false)
      setTimeout(() => {
        setPhraseIndex((prev) => (prev + 1) % phrases.length)
        setIsVisible(true)
      }, 400)
    }, 3000)

    return () => clearInterval(interval)
  }, [phrases.length])

  return (
    <section className="relative min-h-screen flex items-center pt-24 pb-20 px-4 overflow-hidden">
      {/* Dark gradient background with subtle animation */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-background to-background" />
      <div className="absolute inset-0 bg-gradient-to-br from-gold/5 via-transparent to-transparent pointer-events-none" />
      
      <div className="container mx-auto relative z-10 max-w-4xl">
        <div className="text-center">
          {/* Animated Headline */}
          <div className="min-h-[160px] md:min-h-[200px] flex items-center justify-center mb-8">
            <h1
              className={`text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight text-white transition-all duration-400 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
              }`}
            >
              {phrases[phraseIndex]}
            </h1>
          </div>
          
          {/* Subtitle */}
          <p className="max-w-2xl mx-auto text-lg sm:text-xl md:text-2xl text-white/80 mb-12 leading-relaxed">
            {t('hero_subtitle', lang)}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="https://app.mubyn.com/signup"
              className="w-full sm:w-auto rounded-full bg-gold px-10 py-4 text-lg font-semibold text-background transition-all hover:bg-gold-light hover:scale-105 hover:shadow-2xl hover:shadow-gold/40"
            >
              {t('hero_cta_primary', lang)}
            </a>
            <a
              href="https://app.mubyn.com/login"
              className="w-full sm:w-auto rounded-full border-2 border-gold/50 px-10 py-4 text-lg font-semibold text-gold transition-all hover:bg-gold/10 hover:border-gold hover:scale-105"
            >
              {lang === 'ar' ? 'تسجيل الدخول' : 'Sign In'}
            </a>
          </div>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-gold/10 rounded-full blur-3xl pointer-events-none animate-pulse" style={{ animationDuration: '4s' }} />
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-gold/10 rounded-full blur-3xl pointer-events-none animate-pulse" style={{ animationDuration: '6s', animationDelay: '1s' }} />
    </section>
  )
}
