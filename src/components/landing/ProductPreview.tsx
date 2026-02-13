import { useLanguage } from '../../contexts/LanguageContext'

export function ProductPreview() {
  const { lang } = useLanguage()
  const isArabic = lang === 'ar'

  return (
    <section className="relative py-20 px-4 overflow-hidden">
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-gold/5 to-transparent pointer-events-none" />
      
      <div className="container mx-auto max-w-6xl relative z-10">
        {/* Section header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4" dir={isArabic ? 'rtl' : 'ltr'}>
            {isArabic ? 'قابل فريقك الجديد من الذكاء الاصطناعي' : 'Meet Your AI Team'}
          </h2>
          <p className="text-lg text-white/60 max-w-2xl mx-auto" dir={isArabic ? 'rtl' : 'ltr'}>
            {isArabic 
              ? 'قيصر — مدير أعمالك الذكي. يتحدث العربية والإنجليزية، يفهم عملك، ويعمل ٢٤/٧.'
              : 'Caesar — your AI business manager. Bilingual, context-aware, working 24/7.'}
          </p>
        </div>

        {/* Browser mockup */}
        <div className="relative mx-auto max-w-5xl">
          {/* Glow effect behind the mockup */}
          <div className="absolute -inset-4 bg-gradient-to-r from-gold/20 via-gold/10 to-gold/20 rounded-3xl blur-2xl opacity-50" />
          
          {/* Browser frame */}
          <div className="relative bg-[#0B1420] rounded-2xl overflow-hidden shadow-2xl border border-white/10">
            {/* Browser top bar */}
            <div className="flex items-center gap-2 px-4 py-3 bg-[#0B1420] border-b border-white/10">
              {/* Traffic lights */}
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
              </div>
              {/* URL bar */}
              <div className="flex-1 flex justify-center">
                <div className="bg-white/5 rounded-lg px-4 py-1.5 text-sm text-white/40 flex items-center gap-2">
                  <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A13.916 13.916 0 008 11a4 4 0 118 0c0 1.017-.07 2.019-.203 3m-2.118 6.844A21.88 21.88 0 0015.171 17m3.839 1.132c.645-2.266.99-4.659.99-7.132A8 8 0 008 4.07M3 15.364c.64-1.319 1-2.8 1-4.364 0-1.457.39-2.823 1.07-4" />
                  </svg>
                  app.mubyn.com
                </div>
              </div>
            </div>
            
            {/* Dashboard screenshot */}
            <div className="relative">
              <img 
                src="/dashboard-preview.png" 
                alt="Mubyn Dashboard - AI Business OS"
                className="w-full h-auto"
              />
              {/* Subtle overlay to blend edges */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B1420]/20 to-transparent pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Feature callouts */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 max-w-4xl mx-auto">
          <div className="text-center p-6 rounded-xl bg-white/5 border border-white/10">
            <div className="text-gold text-3xl font-bold mb-2">24/7</div>
            <div className="text-white/60 text-sm" dir={isArabic ? 'rtl' : 'ltr'}>
              {isArabic ? 'يعمل بدون توقف' : 'Always running'}
            </div>
          </div>
          <div className="text-center p-6 rounded-xl bg-white/5 border border-white/10">
            <div className="text-gold text-3xl font-bold mb-2" dir={isArabic ? 'rtl' : 'ltr'}>
              {isArabic ? 'عربي + إنجليزي' : 'AR + EN'}
            </div>
            <div className="text-white/60 text-sm" dir={isArabic ? 'rtl' : 'ltr'}>
              {isArabic ? 'ثنائي اللغة' : 'Fully bilingual'}
            </div>
          </div>
          <div className="text-center p-6 rounded-xl bg-white/5 border border-white/10">
            <div className="text-gold text-3xl font-bold mb-2">1 AI CEO</div>
            <div className="text-white/60 text-sm" dir={isArabic ? 'rtl' : 'ltr'}>
              {isArabic ? 'يدير كل شيء' : 'Runs everything'}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
