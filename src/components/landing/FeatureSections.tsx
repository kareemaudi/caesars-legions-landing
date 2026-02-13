import { useLanguage } from '../../contexts/LanguageContext'
import { t } from '../../lib/translations'
import { CheckCircle } from '../icons/Icons'

export function FeatureSections() {
  const { lang } = useLanguage()

  return (
    <section className="border-b border-white/10 py-20 bg-background">
      <div className="container mx-auto px-4 space-y-20">
        
        {/* Management & Leadership */}
        <div className="grid gap-10 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1.1fr)] md:items-center">
          <div className="space-y-5">
            <h2 className="text-3xl font-bold tracking-tight text-white md:text-4xl lg:text-5xl">
              {t('feature_mgmt_title', lang)}
            </h2>
            <p className="text-base text-white/70 md:text-lg leading-relaxed">
              {t('feature_mgmt_desc', lang)}
            </p>
            <ul className="space-y-3 text-sm text-white/70">
              <li className="flex items-start gap-3">
                <CheckCircle className="mt-0.5 h-5 w-5 text-gold flex-shrink-0" />
                <span>{t('feature_mgmt_check1', lang)}</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="mt-0.5 h-5 w-5 text-gold flex-shrink-0" />
                <span>{t('feature_mgmt_check2', lang)}</span>
              </li>
            </ul>
          </div>
          <div>
            <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm shadow-2xl overflow-hidden">
              <div className="border-b border-white/10 px-6 py-4">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold">
                  {t('feature_mgmt_card_title', lang)}
                </p>
              </div>
              <div className="p-6 space-y-4">
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="rounded-xl bg-gradient-to-br from-gold/10 to-gold/5 p-4">
                    <p className="font-semibold text-white mb-2">{t('feature_mgmt_card1', lang)}</p>
                    <p className="text-[11px] text-white/60 leading-relaxed">
                      {t('feature_mgmt_card1_desc', lang)}
                    </p>
                  </div>
                  <div className="rounded-xl bg-gradient-to-br from-gold/10 to-gold/5 p-4">
                    <p className="font-semibold text-white mb-2">{t('feature_mgmt_card2', lang)}</p>
                    <p className="text-[11px] text-white/60 leading-relaxed">
                      {t('feature_mgmt_card2_desc', lang)}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Marketing & Sales - Reversed */}
        <div className="grid gap-10 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1.1fr)] md:items-center">
          <div className="order-2 md:order-1">
            <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm shadow-2xl overflow-hidden">
              <div className="border-b border-white/10 px-6 py-4">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold">
                  {t('feature_marketing_card_title', lang)}
                </p>
              </div>
              <div className="p-6 space-y-4">
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="rounded-xl bg-gradient-to-br from-gold/10 to-gold/5 p-4">
                    <p className="font-semibold text-white mb-2">{t('feature_marketing_card1', lang)}</p>
                    <p className="text-[11px] text-white/60 leading-relaxed">
                      {t('feature_marketing_card1_desc', lang)}
                    </p>
                  </div>
                  <div className="rounded-xl bg-gradient-to-br from-gold/10 to-gold/5 p-4">
                    <p className="font-semibold text-white mb-2">{t('feature_marketing_card2', lang)}</p>
                    <p className="text-[11px] text-white/60 leading-relaxed">
                      {t('feature_marketing_card2_desc', lang)}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="order-1 space-y-5 md:order-2">
            <h2 className="text-3xl font-bold tracking-tight text-white md:text-4xl lg:text-5xl">
              {t('feature_marketing_title', lang)}
            </h2>
            <p className="text-base text-white/70 md:text-lg leading-relaxed">
              {t('feature_marketing_desc', lang)}
            </p>
            <ul className="space-y-3 text-sm text-white/70">
              <li className="flex items-start gap-3">
                <CheckCircle className="mt-0.5 h-5 w-5 text-gold flex-shrink-0" />
                <span>{t('feature_marketing_check1', lang)}</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="mt-0.5 h-5 w-5 text-gold flex-shrink-0" />
                <span>{t('feature_marketing_check2', lang)}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Operations, Finance & CS */}
        <div className="grid gap-10 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1.1fr)] md:items-center">
          <div className="space-y-5">
            <h2 className="text-3xl font-bold tracking-tight text-white md:text-4xl lg:text-5xl">
              {t('feature_ops_title', lang)}
            </h2>
            <p className="text-base text-white/70 md:text-lg leading-relaxed">
              {t('feature_ops_desc', lang)}
            </p>
            <ul className="space-y-3 text-sm text-white/70">
              <li className="flex items-start gap-3">
                <CheckCircle className="mt-0.5 h-5 w-5 text-gold flex-shrink-0" />
                <span>{t('feature_ops_check1', lang)}</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="mt-0.5 h-5 w-5 text-gold flex-shrink-0" />
                <span>{t('feature_ops_check2', lang)}</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="mt-0.5 h-5 w-5 text-gold flex-shrink-0" />
                <span>{t('feature_ops_check3', lang)}</span>
              </li>
            </ul>
          </div>
          <div>
            <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm shadow-2xl overflow-hidden">
              <div className="border-b border-white/10 px-6 py-4">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold">
                  {t('feature_ops_card_title', lang)}
                </p>
              </div>
              <div className="p-6">
                <div className="grid gap-3 md:grid-cols-3 text-xs">
                  <div className="rounded-xl bg-gradient-to-br from-gold/10 to-gold/5 p-4">
                    <p className="font-semibold text-white mb-2">{t('feature_ops_card1', lang)}</p>
                    <p className="text-[11px] text-white/60 leading-relaxed">
                      {t('feature_ops_card1_desc', lang)}
                    </p>
                  </div>
                  <div className="rounded-xl bg-gradient-to-br from-gold/10 to-gold/5 p-4">
                    <p className="font-semibold text-white mb-2">{t('feature_ops_card2', lang)}</p>
                    <p className="text-[11px] text-white/60 leading-relaxed">
                      {t('feature_ops_card2_desc', lang)}
                    </p>
                  </div>
                  <div className="rounded-xl bg-gradient-to-br from-gold/10 to-gold/5 p-4">
                    <p className="font-semibold text-white mb-2">{t('feature_ops_card3', lang)}</p>
                    <p className="text-[11px] text-white/60 leading-relaxed">
                      {t('feature_ops_card3_desc', lang)}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
