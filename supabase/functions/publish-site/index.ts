// deno-lint-ignore-file no-explicit-any
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

Deno.serve(async (req) => {
  const { projectId, domain } = await req.json()
  const url = Deno.env.get('SUPABASE_URL')!
  const key = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
  const supabase = createClient(url, key)

  const { data: build } = await supabase
    .from('builds')
    .select('*')
    .eq('project_id', projectId)
    .in('status', ['ready', 'published'])
    .order('created_at', { ascending: false })
    .limit(1)
    .maybeSingle()

  if (!build) return new Response(JSON.stringify({ error: 'No ready build' }), { status: 404 })

  await supabase.from('builds').update({ status: 'published' }).eq('id', build.id)
  await supabase.from('domains').upsert({ project_id: projectId, domain, status: 'pending', provider: 'placeholder' }, { onConflict: 'domain' })

  return new Response(JSON.stringify({ buildId: build.id }), { headers: { 'content-type': 'application/json' } })
})
