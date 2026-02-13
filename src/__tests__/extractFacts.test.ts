import { extractFacts } from '../lib/extractFacts'

test('extractFacts parses labeled lines', () => {
  const facts = extractFacts([
    { role: 'user', content: 'Name: Acme AI' },
    { role: 'assistant', content: 'Tagline - Build faster' },
    { role: 'user', content: 'Offer: AI OS' },
    { role: 'user', content: 'Audience: startups' },
    { role: 'assistant', content: 'Keywords: ai, os, founders' }
  ])
  expect(facts.name).toBe('acme ai')
  expect(facts.tagline?.toLowerCase()).toContain('build')
  expect(facts.offer?.toLowerCase()).toBe('ai os')
  expect(facts.target_audience).toBe('startups')
  expect(facts.keywords).toContain('ai')
})
