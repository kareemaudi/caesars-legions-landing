import { useState } from 'react'
import { useLanguage } from '../../contexts/LanguageContext'

// Simple chevron icon (no external dependency)
const ChevronDown = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 9l6 6 6-6" />
  </svg>
)

interface FAQItem {
  questionEn: string
  questionAr: string
  answerEn: string
  answerAr: string
}

const FAQ_ITEMS: FAQItem[] = [
  {
    questionEn: "What is Mubyn?",
    questionAr: "شو هو مبيّن؟",
    answerEn: "Mubyn is an AI-powered business operating system. It's one dashboard where you can manage leads, marketing, customer support, finance, and your website — all powered by Caesar, your AI COO.",
    answerAr: "مبيّن هو نظام تشغيل أعمال بالذكاء الاصطناعي. لوحة تحكم واحدة تدير فيها العملاء، التسويق، خدمة العملاء، المالية، والموقع — كلها بإدارة قيصر، مدير العمليات الذكي."
  },
  {
    questionEn: "How is Mubyn different from other tools?",
    questionAr: "شو الفرق بين مبيّن وباقي الأدوات؟",
    answerEn: "Most tools do one thing. Mubyn does everything — and it's Arabic-first. One AI runs your entire business instead of switching between 10 different apps.",
    answerAr: "أغلب الأدوات تسوّي شي واحد. مبيّن يسوّي كل شي — وبالعربي من الأساس. ذكاء اصطناعي واحد يشغّل كل عملك بدال ما تستخدم ١٠ تطبيقات مختلفة."
  },
  {
    questionEn: "Do I need technical skills?",
    questionAr: "لازم أكون تقني؟",
    answerEn: "Not at all. Just talk to Caesar in plain language (Arabic or English). Say 'Find me leads in Dubai' or 'Create my content calendar' and Caesar does the rest.",
    answerAr: "أبداً. بس تكلم قيصر بلغتك العادية (عربي أو إنجليزي). قول 'ألاقي لي عملاء في دبي' أو 'سوّي لي تقويم المحتوى' وقيصر يسوّي الباقي."
  },
  {
    questionEn: "What integrations do you support?",
    questionAr: "شو التطبيقات اللي تتصلون فيها؟",
    answerEn: "Shopify (products, orders, revenue), Meta Ads, Google Ads, Email (SMTP), WhatsApp Business, Telegram, and custom APIs via Supabase.",
    answerAr: "Shopify (منتجات، طلبات، إيرادات)، Meta Ads، Google Ads، إيميل (SMTP)، واتساب بزنس، تلغرام، و APIs مخصصة عبر Supabase."
  },
  {
    questionEn: "Is my data secure?",
    questionAr: "بياناتي آمنة؟",
    answerEn: "Yes. All data is encrypted, we use OAuth for integrations (no passwords stored), and each business has isolated storage. We never share your data.",
    answerAr: "نعم. كل البيانات مشفرة، نستخدم OAuth للربط (ما نحفظ كلمات مرور)، وكل شركة لها تخزين منفصل. ما نشارك بياناتك أبداً."
  },
  {
    questionEn: "How much does Mubyn cost?",
    questionAr: "كم سعر مبيّن؟",
    answerEn: "We're currently in pilot phase with select MENA businesses. Early adopters get special pricing. Contact us for details.",
    answerAr: "حالياً بمرحلة تجريبية مع شركات مختارة في الشرق الأوسط. المستخدمين الأوائل يحصلون على أسعار خاصة. تواصل معنا للتفاصيل."
  },
  {
    questionEn: "Can I try before I commit?",
    questionAr: "أقدر أجرب قبل ما ألتزم؟",
    answerEn: "Yes! Sign up free and Caesar will immediately start analyzing your business. No credit card required. Cancel anytime.",
    answerAr: "أكيد! سجّل مجاناً وقيصر يبدأ فوراً بتحليل شغلك. بدون بطاقة ائتمان. ألغِ بأي وقت."
  },
]

export function FAQ() {
  const { lang } = useLanguage()
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section className="py-24 px-4 bg-background">
      <div className="container mx-auto max-w-3xl">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            {lang === 'ar' ? 'أسئلة شائعة' : 'Frequently Asked Questions'}
          </h2>
          <p className="text-white/60 text-lg">
            {lang === 'ar' ? 'كل اللي تحتاج تعرفه عن مبيّن' : 'Everything you need to know about Mubyn'}
          </p>
        </div>

        {/* FAQ Items */}
        <div className="space-y-4">
          {FAQ_ITEMS.map((item, index) => (
            <div
              key={index}
              className="border border-white/10 rounded-xl overflow-hidden bg-white/[0.02] hover:bg-white/[0.04] transition-colors"
            >
              <button
                onClick={() => toggle(index)}
                className="w-full flex items-center justify-between p-5 text-left"
              >
                <span className="text-white font-medium text-lg">
                  {lang === 'ar' ? item.questionAr : item.questionEn}
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-gold transition-transform ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openIndex === index && (
                <div className="px-5 pb-5 text-white/70 leading-relaxed">
                  {lang === 'ar' ? item.answerAr : item.answerEn}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <p className="text-white/60 mb-4">
            {lang === 'ar' ? 'عندك سؤال ثاني؟' : 'Still have questions?'}
          </p>
          <a
            href="mailto:support@mubyn.com"
            className="inline-flex items-center gap-2 text-gold hover:text-gold-light transition-colors"
          >
            {lang === 'ar' ? 'تواصل معنا' : 'Contact us'}
            <span>→</span>
          </a>
        </div>
      </div>
    </section>
  )
}
