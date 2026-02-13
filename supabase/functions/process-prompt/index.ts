// deno-lint-ignore-file no-explicit-any
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

Deno.serve(async (req) => {
  const { projectId } = await req.json()
  const url = Deno.env.get('SUPABASE_URL')!
  const key = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
  const supabase = createClient(url, key)

  const { data: conv } = await supabase
    .from('conversations')
    .select('role,message')
    .eq('project_id', projectId)
    .order('created_at', { ascending: true })

  const text = (conv ?? [])
    .map((m: any) => (typeof m.message === 'object' ? m.message.content ?? '' : String(m.message)))
    .join('\n')
    .toLowerCase()

  function find(re: RegExp) {
    const m = text.match(re)
    return m?.[1]?.trim()
  }

  const facts: Record<string, any> = {
    name: find(/name[:\-]\s*([^\n]+)/),
    tagline: find(/tagline[:\-]\s*([^\n]+)/),
    offer: find(/offer[:\-]\s*([^\n]+)/),
    target_audience: find(/(audience|target)[:\-]\s*([^\n]+)/),
    brand_tone: find(/(tone|voice)[:\-]\s*([^\n]+)/),
    keywords: find(/keywords?[:\-]\s*([^\n]+)/)?.split(',').map((s) => s.trim()).filter(Boolean)
  }

  for (const [keyK, valueV] of Object.entries(facts)) {
    if (valueV == null || valueV === '') continue
    await supabase.from('business_facts').upsert({ project_id: projectId, key: keyK, value: valueV }, { onConflict: 'project_id,key' })
  }

  return new Response(JSON.stringify({ ok: true }), { headers: { 'content-type': 'application/json' } })
})
