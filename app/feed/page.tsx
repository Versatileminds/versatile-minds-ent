"use client"
import React, { useEffect, useState } from "react"
import FollowButton from "../../components/FollowButton"

type Post = {
  id: string
  author: string
  content: string
  ts: number
}

const STORAGE_KEY = 'vme_feed_posts'

function load() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]') as Post[] } catch { return [] }
}

export default function FeedPage() {
  const [posts, setPosts] = useState<Post[]>([])
  const [content, setContent] = useState("")
  const [author, setAuthor] = useState("anonymous")

  useEffect(() => { async function l(){ try{ const res = await fetch('/api/feed'); if(res.ok){ setPosts(await res.json()) } }catch(e){console.error(e)} } l() }, [])

  async function add() {
    if (!content.trim()) return
    try {
      const res = await fetch('/api/feed', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({ author, content }) })
      if (res.ok) {
        const p = await res.json()
        setPosts(prev => [p, ...prev])
        setContent("")
      }
    } catch (e) { console.error(e) }
  }

  return (
    <div className="p-8">
      <div className="mb-6">
        <h2 className="text-2xl font-bold">Feed</h2>
        <div className="mt-3 p-4 bg-gray-50 rounded">
          <input className="w-full mb-2 p-2" placeholder="Your handle" value={author} onChange={e=>setAuthor(e.target.value)} />
          <textarea className="w-full p-2 mb-2" placeholder="What's happening?" value={content} onChange={e=>setContent(e.target.value)} />
          <div className="flex gap-2"><button onClick={add} className="px-3 py-1 bg-blue-600 text-white rounded">Post</button></div>
        </div>
      </div>

      <div className="space-y-4">
        {posts.map(p => (
          <div key={p.id} className="p-4 bg-white border rounded">
            <div className="flex justify-between items-center">
              <div className="text-sm text-gray-500">{p.author} • {new Date(p.ts).toLocaleString()}</div>
              <div>
                <FollowButton viewer={author} target={p.author} />
              </div>
            </div>
            <div className="mt-2">{p.content}</div>
          </div>
        ))}
        {posts.length === 0 && <div className="text-gray-500">No posts yet.</div>}
      </div>
    </div>
  )
}
