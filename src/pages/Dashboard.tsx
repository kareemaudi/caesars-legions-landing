import { Navbar } from '../components/layout/Navbar'
import { ChatPane } from '../components/chat/ChatPane'
import { PreviewPane } from '../components/preview/PreviewPane'

export function Dashboard() {
  return (
    <div className="flex h-screen flex-col">
      <Navbar />
      <div className="grid flex-1 grid-cols-1 md:grid-cols-2">
        <div className="border-r border-black/10">
          <ChatPane />
        </div>
        <div>
          <PreviewPane />
        </div>
      </div>
    </div>
  )
}
