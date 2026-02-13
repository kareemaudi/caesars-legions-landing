import { useLanguage } from '../../contexts/LanguageContext'
import { t } from '../../lib/translations'

export function Footer() {
  const { lang } = useLanguage()

  return (
    <footer className="bg-gradient-to-b from-background to-black/95 py-12 text-white/70 border-t border-white/10">
      <div className="container mx-auto px-4">
        <div className="grid gap-10 md:grid-cols-[minmax(0,1.2fr)_repeat(4,minmax(0,1fr))]">
          
          {/* Logo + Tagline */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="text-2xl font-bold text-gold">مبين</div>
              <div className="text-2xl font-bold text-white">Mubyn</div>
            </div>
            <p className="max-w-xs text-xs text-white/60 leading-relaxed">
              {t('footer_logo_tagline', lang)}
            </p>
          </div>

          {/* Product */}
          <div className="space-y-3 text-xs">
            <p className="font-semibold text-white">{t('footer_product', lang)}</p>
            <ul className="space-y-2 text-white/60">
              <li>
                <a href="#" className="hover:text-gold transition-colors">
                  {t('footer_how_it_works', lang)}
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-gold transition-colors">
                  {t('footer_functions', lang)}
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-gold transition-colors">
                  {t('footer_pricing', lang)}
                </a>
              </li>
            </ul>
          </div>

          {/* Solutions */}
          <div className="space-y-3 text-xs">
            <p className="font-semibold text-white">{t('footer_solutions', lang)}</p>
            <ul className="space-y-2 text-white/60">
              <li>
                <a href="#" className="hover:text-gold transition-colors">
                  {t('footer_solo_founders', lang)}
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-gold transition-colors">
                  {t('footer_growing_teams', lang)}
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-gold transition-colors">
                  {t('footer_multi_orgs', lang)}
                </a>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div className="space-y-3 text-xs">
            <p className="font-semibold text-white">{t('footer_resources', lang)}</p>
            <ul className="space-y-2 text-white/60">
              <li>
                <a href="#" className="hover:text-gold transition-colors">
                  {t('footer_use_cases', lang)}
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-gold transition-colors">
                  {t('footer_help_center', lang)}
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-gold transition-colors">
                  {t('footer_community', lang)}
                </a>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div className="space-y-3 text-xs">
            <p className="font-semibold text-white">{t('footer_company', lang)}</p>
            <ul className="space-y-2 text-white/60">
              <li>
                <a href="#" className="hover:text-gold transition-colors">
                  {t('footer_whats_new', lang)}
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-gold transition-colors">
                  {t('footer_enterprise', lang)}
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-gold transition-colors">
                  {t('footer_legal', lang)}
                </a>
              </li>
            </ul>
          </div>
          
        </div>
        
        {/* Copyright */}
        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/50 md:flex-row md:items-center">
          <p>{t('footer_copyright', lang)}</p>
          <div className="flex gap-6">
            <a href="https://app.mubyn.com" className="hover:text-gold transition-colors">
              Mubyn Outreach
            </a>
            <a href="https://app.mubyn.com" className="hover:text-gold transition-colors">
              Makhlab مخلب
            </a>
            <a href="https://app.mubyn.com" className="hover:text-gold transition-colors">
              Mubyn CSA
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
