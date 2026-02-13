// deno-lint-ignore-file no-explicit-any
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

Deno.serve(async (req) => {
  const { projectId, templateSlug } = await req.json()
  const url = Deno.env.get('SUPABASE_URL')!
  const key = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
  const supabase = createClient(url, key)

  const { data: factsArr } = await supabase.from('business_facts').select('key,value').eq('project_id', projectId)
  const facts = Object.fromEntries((factsArr ?? []).map((f: any) => [f.key, f.value]))

  const { data: template } = await supabase.from('site_templates').select('*').eq('slug', templateSlug).single()

  const sections = (template?.sections ?? []).map((s: any) => ({ ...s }))
  if (facts.tagline && sections[0]?.type === 'hero') {
    sections[0].props = { ...(sections[0].props ?? {}), subtitle: facts.tagline }
  }

  const { data: build, error } = await supabase
    .from('builds')
    .insert({ project_id: projectId, status: 'ready', preview_url: '', metadata: { template: templateSlug } })
    .select('*')
    .single()
  if (error) return new Response(JSON.stringify({ error }), { status: 400 })

  const page = { build_id: build.id, path: '/', sections }
  await supabase.from('pages').insert(page)

  const preview_url = `/preview/${build.id}`
  await supabase.from('builds').update({ preview_url }).eq('id', build.id)

  return new Response(JSON.stringify({ buildId: build.id, preview_url }), { headers: { 'content-type': 'application/json' } })
})
