import { z } from 'zod'

export type Section = { type: string; props: unknown }

const heroSchema = z.object({ title: z.string().default('Your AI OS'), subtitle: z.string().default('From chaos to clarity') })
const featuresSchema = z.object({ items: z.array(z.string()).default(['Fast', 'Simple', 'Powerful']) })
const pricingSchema = z.object({ plans: z.array(z.object({ name: z.string(), price: z.string() })).default([]) })
const ctaSchema = z.object({ label: z.string().default('Get Started'), href: z.string().default('#') })

export function SectionRenderer({ section }: { section: Section }) {
  switch (section.type) {
    case 'hero': {
      const props = heroSchema.parse(section.props)
      return (
        <section className="py-10 text-center">
          <h2 className="text-3xl font-bold">{props.title}</h2>
          <p className="mt-2 text-black/70">{props.subtitle}</p>
        </section>
      )
    }
    case 'features': {
      const props = featuresSchema.parse(section.props)
      return (
        <section className="py-8">
          <ul className="container grid gap-2 sm:grid-cols-3">
            {props.items.map((it) => (
              <li key={it} className="rounded-md border border-black/10 p-4">{it}</li>
            ))}
          </ul>
        </section>
      )
    }
    case 'pricing': {
      const props = pricingSchema.parse(section.props)
      return (
        <section className="container grid gap-4 py-8 sm:grid-cols-3">
          {props.plans.map((p) => (
            <div key={p.name} className="rounded-md border border-black/10 p-4">
              <div className="font-semibold">{p.name}</div>
              <div className="text-2xl">{p.price}</div>
            </div>
          ))}
        </section>
      )
    }
    case 'cta': {
      const props = ctaSchema.parse(section.props)
      return (
        <div className="py-8 text-center">
          <a href={props.href} className="btn btn-primary">{props.label}</a>
        </div>
      )
    }
    default:
      return null
  }
}
