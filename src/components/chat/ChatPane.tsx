import { useState } from 'react'

export function ChatPane() {
  const [messages, setMessages] = useState<{ role: 'user' | 'assistant'; content: string }[]>([])
  const [input, setInput] = useState('')

  function send() {
    if (!input.trim()) return
    setMessages((m) => [...m, { role: 'user', content: input }])
    setInput('')
  }

  return (
    <div className="flex h-full flex-col">
      <div className="flex-1 space-y-2 overflow-auto p-4">
        {messages.map((m, i) => (
          <div key={i} className={m.role === 'user' ? 'text-right' : 'text-left'}>
            <div className="inline-block rounded-md border border-black/10 px-3 py-2">
              {m.content}
            </div>
          </div>
        ))}
      </div>
      <div className="flex gap-2 border-t border-black/10 p-3">
        <input
          className="flex-1 rounded-md border border-black/10 px-3 py-2"
          placeholder="What does your business need today?"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && send()}
        />
        <button className="btn btn-primary" onClick={send}>Send</button>
      </div>
    </div>
  )
}
