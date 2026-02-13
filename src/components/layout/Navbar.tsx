import { useLanguage } from '../../contexts/LanguageContext'
import { t } from '../../lib/translations'

export function Navbar() {
  const { lang, toggleLanguage, isRTL } = useLanguage()

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-background/80 backdrop-blur-sm">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
        {/* Logo */}
        <a href="/" className="flex items-center gap-2 font-bold text-white">
          <span className="text-xl">{isRTL ? 'مبين Mubyn' : 'Mubyn مبين'}</span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          <a 
            href="#products" 
            className="text-sm text-white/70 transition-colors hover:text-white"
          >
            {t('nav_products', lang)}
          </a>
          <a 
            href="#pricing" 
            className="text-sm text-white/70 transition-colors hover:text-white"
          >
            {t('nav_pricing', lang)}
          </a>
          <a 
            href="#enterprise" 
            className="text-sm text-white/70 transition-colors hover:text-white"
          >
            {t('nav_enterprise', lang)}
          </a>

          {/* Language Toggle */}
          <button
            onClick={toggleLanguage}
            className="px-3 py-1.5 rounded-md text-sm font-medium bg-white/5 hover:bg-white/10 transition-colors border border-white/10"
          >
            {lang === 'ar' ? 'EN' : 'عربي'}
          </button>

          {/* CTA Button */}
          <a 
            href="#start" 
            className="rounded-lg bg-gold px-5 py-2 text-sm font-semibold text-background transition-all hover:bg-gold-light hover:shadow-lg hover:shadow-gold/20"
          >
            {t('nav_cta', lang)}
          </a>
        </nav>

        {/* Mobile Menu Toggle */}
        <div className="flex md:hidden items-center gap-3">
          <button
            onClick={toggleLanguage}
            className="px-2.5 py-1 rounded text-xs font-medium bg-white/5 border border-white/10"
          >
            {lang === 'ar' ? 'EN' : 'عربي'}
          </button>
          <button className="text-white">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  )
}
