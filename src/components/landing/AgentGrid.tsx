import { useLanguage } from '../../contexts/LanguageContext'
import { t } from '../../lib/translations'
import { StatsPanel } from './StatsPanel'

interface Agent {
  nameKey: string
  functionKey: string
  status: 'available' | 'coming'
}

const agents: Agent[] = [
  { nameKey: 'agent_strategic', functionKey: 'func_management', status: 'coming' },
  { nameKey: 'agent_kpis', functionKey: 'func_management', status: 'coming' },
  { nameKey: 'agent_website', functionKey: 'func_marketing', status: 'available' },
  { nameKey: 'agent_social', functionKey: 'func_marketing', status: 'available' },
  { nameKey: 'agent_leadgen', functionKey: 'func_marketing', status: 'available' },
  { nameKey: 'agent_appointment', functionKey: 'func_marketing', status: 'coming' },
  { nameKey: 'agent_sales', functionKey: 'func_marketing', status: 'coming' },
  { nameKey: 'agent_ops', functionKey: 'func_operations', status: 'available' },
  { nameKey: 'agent_cs', functionKey: 'func_customer', status: 'available' },
  { nameKey: 'agent_finance', functionKey: 'func_finance', status: 'coming' },
  { nameKey: 'agent_hiring', functionKey: 'func_hr', status: 'coming' },
]

export function AgentGrid() {
  const { lang } = useLanguage()

  return (
    <section className="border-b bg-gradient-to-b from-background to-background/95 backdrop-blur-sm">
      <div className="container mx-auto px-4 py-16 md:py-20">
        <div className="grid gap-10 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] md:items-start">
          
          {/* Left: Agent Grid */}
          <div>
            <h2 className="mb-3 text-3xl font-bold tracking-tight text-white md:text-4xl lg:text-5xl">
              {t('agents_title', lang)}
            </h2>
            <p className="mb-8 max-w-xl text-sm text-white/70 md:text-base leading-relaxed">
              {t('agents_desc', lang)}
            </p>
            
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {agents.map((agent) => (
                <div
                  key={agent.nameKey}
                  className="flex items-center justify-between rounded-lg border border-white/10 bg-white/5 backdrop-blur-sm px-3 py-3 text-xs transition-all hover:border-gold/30 hover:bg-white/10"
                >
                  <div className="flex-1">
                    <p className="font-medium text-white mb-0.5 leading-tight">
                      {t(agent.nameKey as any, lang)}
                    </p>
                    <p className="text-[11px] text-white/50">
                      {t(agent.functionKey as any, lang)}
                    </p>
                  </div>
                  <span
                    className={`ml-2 px-2 py-0.5 text-[10px] font-semibold rounded ${
                      agent.status === 'available'
                        ? 'bg-gold/20 text-gold border border-gold/30'
                        : 'bg-white/5 text-white/40 border border-white/10'
                    }`}
                  >
                    {agent.status === 'available'
                      ? t('status_available', lang)
                      : t('status_coming', lang)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Stats Panel */}
          <div className="md:sticky md:top-24">
            <StatsPanel />
          </div>
          
        </div>
      </div>
    </section>
  )
}
