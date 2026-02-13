export type BusinessFacts = {
  name?: string
  tagline?: string
  offer?: string
  target_audience?: string
  brand_tone?: string
  keywords?: string[]
}

export function extractFacts(messages: { role: 'user' | 'assistant'; content: string }[]): BusinessFacts {
  const text = messages.map((m) => m.content).join('\n').toLowerCase()
  const facts: BusinessFacts = {}
  facts.name = findAfter(text, /name[:\-]\s*([^\n]+)/)
  facts.tagline = findAfter(text, /tagline[:\-]\s*([^\n]+)/)
  facts.offer = findAfter(text, /offer[:\-]\s*([^\n]+)/)
  facts.target_audience = findAfter(text, /(audience|target)[:\-]\s*([^\n]+)/)
  facts.brand_tone = findAfter(text, /(tone|voice)[:\-]\s*([^\n]+)/)
  const kw = findAfter(text, /keywords?[:\-]\s*([^\n]+)/)
  if (kw) facts.keywords = kw.split(',').map((s) => s.trim()).filter(Boolean)
  return facts
}

function findAfter(text: string, re: RegExp): string | undefined {
  const m = text.match(re)
  return m?.[1]?.trim()
}
