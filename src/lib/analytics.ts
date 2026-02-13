export type AnalyticsEvent = 'preview_view' | 'cta_click' | 'lead_submit' | 'publish_click'

export function track(event: AnalyticsEvent, data?: Record<string, unknown>) {
  // Phase 1: console; later: send to Supabase edge function
  console.debug('[analytics]', event, data)
}
