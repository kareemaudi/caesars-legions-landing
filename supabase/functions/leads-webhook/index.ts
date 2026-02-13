// deno-lint-ignore-file no-explicit-any
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

Deno.serve(async (req) => {
  const { projectId, lead } = await req.json()
  const url = Deno.env.get('SUPABASE_URL')!
  const key = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
  const supabase = createClient(url, key)

  await supabase.from('leads').insert({ project_id: projectId, email: lead.email, name: lead.name, source: lead.source ?? 'web', meta: lead })
  return new Response(JSON.stringify({ ok: true }), { headers: { 'content-type': 'application/json' } })
})
