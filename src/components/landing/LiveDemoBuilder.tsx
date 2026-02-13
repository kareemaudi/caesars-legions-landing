import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export function LiveDemoBuilder() {
  const nav = useNavigate()
  const [name, setName] = useState('')
  const [industry, setIndustry] = useState('')
  const [offer, setOffer] = useState('')
  const [audience, setAudience] = useState('')

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    // Phase 1: local fake build id; later: call Supabase edge generate-site
    const buildId = crypto.randomUUID()
    nav(`/preview/${buildId}`)
  }

  return (
    <section id="demo" className="container mx-auto px-4 py-20">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-center text-3xl font-bold text-white sm:text-4xl">
          See it in action.
        </h2>
        <p className="mt-3 text-center text-lg text-white/60">
          Describe your business in 30 seconds.
        </p>
        
        <form 
          onSubmit={onSubmit} 
          className="mt-10 rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl"
        >
          <div className="grid gap-6">
            <div className="grid gap-2">
              <label className="text-sm font-medium text-white/80">Business name</label>
              <input 
                className="rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-white/40 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold" 
                value={name} 
                onChange={(e) => setName(e.target.value)} 
                placeholder="Acme AI"
                required
              />
            </div>
            
            <div className="grid gap-2">
              <label className="text-sm font-medium text-white/80">Industry</label>
              <input 
                className="rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-white/40 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold" 
                value={industry} 
                onChange={(e) => setIndustry(e.target.value)} 
                placeholder="SaaS, services, restaurant..."
                required
              />
            </div>
            
            <div className="grid gap-2">
              <label className="text-sm font-medium text-white/80">Offer</label>
              <input 
                className="rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-white/40 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold" 
                value={offer} 
                onChange={(e) => setOffer(e.target.value)} 
                placeholder="AI OS for founders"
                required
              />
            </div>
            
            <div className="grid gap-2">
              <label className="text-sm font-medium text-white/80">Target audience</label>
              <input 
                className="rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-white/40 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold" 
                value={audience} 
                onChange={(e) => setAudience(e.target.value)} 
                placeholder="Startups, SMBs"
                required
              />
            </div>
            
            <button 
              type="submit"
              className="mt-4 rounded-lg bg-gold px-6 py-3 font-semibold text-background transition-all hover:bg-gold-light hover:scale-105"
            >
              Generate Preview
            </button>
          </div>
        </form>
      </div>
    </section>
  )
}
