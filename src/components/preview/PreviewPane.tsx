import { SectionRenderer, type Section } from './SectionRenderer'

const demoSections: Section[] = [
  { type: 'hero', props: { title: 'Mubyn AI OS', subtitle: 'Talk to your business' } },
  { type: 'features', props: { items: ['Website Generator', 'Funnels + Lead Magnet', 'Agents (Lead/Sales/Support)'] } },
  { type: 'cta', props: { label: 'Get Started', href: '#' } }
]

export function PreviewPane({ sections = demoSections }: { sections?: Section[] }) {
  return (
    <div className="h-full overflow-auto">
      {sections.map((s, i) => (
        <SectionRenderer key={i} section={s} />
      ))}
    </div>
  )
}
