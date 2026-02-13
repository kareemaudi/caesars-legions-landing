import { Navbar } from '../components/layout/Navbar'

export function Blog() {
  return (
    <div>
      <Navbar />
      <div className="container py-8">
        <h2 className="text-2xl font-semibold">Blog</h2>
        <p className="text-black/70">Phase 1 scaffold. Editor and list to be wired with Supabase.</p>
      </div>
    </div>
  )
}
