import { createClient } from '@supabase/supabase-js'

const url = process.env.SUPABASE_URL
const key = process.env.SUPABASE_SERVICE_ROLE_KEY
if (!url || !key) {
  console.error('Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY')
  process.exit(1)
}
const supabase = createClient(url, key)

const templates = [
  {
    slug: 'ai-os',
    name: 'AI OS (Mubyn default)',
    category: 'ai',
    sections: [
      { type: 'hero', props: { title: 'Mubyn AI OS', subtitle: 'Chaos → Clarity' } },
      { type: 'features', props: { items: ['Chat-first builder', 'Funnel + lead magnet', 'Agents: Lead/Sales/Support'] } },
      { type: 'pricing', props: { plans: [{ name: 'Starter', price: '$0' }, { name: 'Growth', price: '$29' }] } },
      { type: 'cta', props: { label: 'Start Free', href: '#' } }
    ]
  },
  {
    slug: 'saas-basic',
    name: 'SaaS Basic',
    category: 'saas',
    sections: [
      { type: 'hero', props: { title: 'Launch your SaaS', subtitle: 'From idea to revenue' } },
      { type: 'features', props: { items: ['Onboarding', 'Pricing', 'Blog-ready'] } },
      { type: 'cta', props: { label: 'Try Demo', href: '#' } }
    ]
  },
  {
    slug: 'services-clean',
    name: 'Services Clean',
    category: 'services',
    sections: [
      { type: 'hero', props: { title: 'Professional services', subtitle: 'Clear value, clear outcomes' } },
      { type: 'features', props: { items: ['Packages', 'Testimonials', 'Lead form'] } },
      { type: 'cta', props: { label: 'Book a Call', href: '#' } }
    ]
  },
  {
    slug: 'restaurant-elegant',
    name: 'Restaurant Elegant',
    category: 'local',
    sections: [
      { type: 'hero', props: { title: 'Fine Dining', subtitle: 'Reserve your table today' } },
      { type: 'features', props: { items: ['Seasonal menu', 'Private events', 'Gift cards'] } },
      { type: 'cta', props: { label: 'Reserve', href: '#' } }
    ]
  }
]

for (const t of templates) {
  const { error } = await supabase.from('site_templates').upsert(t, { onConflict: 'slug' })
  if (error) {
    console.error('Error upserting template', t.slug, error)
    process.exit(1)
  }
}

console.log('Seeded templates:', templates.map((t) => t.slug).join(', '))
