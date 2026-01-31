"use client"
import React, { useEffect, useState } from "react"

type Msg = { id: string; from: string; to: string; content: string; ts: number }

export default function MessagesView({ initialTo }: { initialTo?: string }) {
  const [viewer, setViewer] = useState<string>("")
  const [target, setTarget] = useState<string>(initialTo || "")
  const [messages, setMessages] = useState<Msg[]>([])
  const [content, setContent] = useState("")
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    async function load() {
      if (!viewer) return
      try {
        const res = await fetch(`/api/messages?user=${encodeURIComponent(viewer)}`)
        if (res.ok) {
          const data = await res.json()
          setMessages(data)
        }
      } catch (e) {
        console.error(e)
      }
    }
    load()
  }, [viewer])

  const convo = messages
    .filter(m => (m.from === viewer && m.to === target) || (m.from === target && m.to === viewer))
    .sort((a, b) => a.ts - b.ts)

  async function send() {
    if (!viewer || !target || !content.trim()) return
    setLoading(true)
    try {
      const res = await fetch('/api/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ from: viewer, to: target, content }),
      })
      if (res.ok) {
        const m = await res.json()
        setMessages(prev => [...prev, m])
        setContent("")
      }
    } catch (e) {
      console.error(e)
    }
    setLoading(false)
  }

  return (
    <div className="space-y-4">
      <div className="p-4 bg-gray-50 rounded">
        <div className="mb-2">
          <label className="block text-xs">Your handle</label>
          <input className="w-full p-2" value={viewer} onChange={e => setViewer(e.target.value)} placeholder="your-handle" />
        </div>
        <div className="mb-2">
          <label className="block text-xs">Conversation with</label>
          <input className="w-full p-2" value={target} onChange={e => setTarget(e.target.value)} placeholder="target-handle" />
        </div>
        <div className="flex gap-2">
          <button
            onClick={async () => {
              if (!viewer) return
              try {
                const res = await fetch(`/api/messages?user=${encodeURIComponent(viewer)}`)
                if (res.ok) setMessages(await res.json())
              } catch (e) {
                console.error(e)
              }
            }}
            className="px-3 py-1 border rounded"
          >
            Refresh
          </button>
        </div>
      </div>

      <div className="p-4 bg-white border rounded h-72 overflow-auto">
        {convo.length === 0 && <div className="text-gray-500">No messages in this conversation yet.</div>}
        {convo.map(m => (
          <div key={m.id} className={`mb-3 ${m.from === viewer ? 'text-right' : 'text-left'}`}>
            <div className="text-xs text-gray-500">{m.from} • {new Date(m.ts).toLocaleString()}</div>
            <div className="inline-block mt-1 p-2 rounded bg-gray-100">{m.content}</div>
          </div>
        ))}
      </div>

      <div className="p-4 bg-gray-50 rounded">
        <textarea className="w-full p-2 mb-2" value={content} onChange={e => setContent(e.target.value)} placeholder="Write a message..." />
        <div className="flex gap-2">
          <button onClick={send} disabled={loading} className="px-3 py-1 bg-blue-600 text-white rounded">{loading ? 'Sending...' : 'Send'}</button>
        </div>
      </div>
    </div>
  )
}
