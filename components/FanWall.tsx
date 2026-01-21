'use client'

import { useState } from 'react'
import { fanWall } from '@/lib/content'

export function FanWall() {
  const [comments, setComments] = useState<Array<{ name: string; text: string }>>([])
  const [formData, setFormData] = useState({ name: '', comment: '' })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (formData.name && formData.comment) {
      setComments([...comments, { name: formData.name, text: formData.comment }])
      setFormData({ name: '', comment: '' })
    }
  }

  return (
    <div className="grid md:grid-cols-2 gap-8">
      {/* Comment Wall */}
      <div className="card">
        <h3 className="text-2xl font-bold mb-4">Comment wall</h3>
        <div className="space-y-3 mb-6 max-h-60 overflow-y-auto">
          {comments.length === 0 ? (
            <p className="text-gray-400 text-sm">Be the first to comment.</p>
          ) : (
            comments.map((c, i) => (
              <div key={i} className="bg-gray-800/50 rounded-lg p-3 border border-gray-700">
                <strong className="text-sm">{c.name}</strong>
                <p className="text-sm text-gray-300">{c.text}</p>
              </div>
            ))
          )}
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          <input
            type="text"
            placeholder="Name"
            value={formData.name}
            onChange={e => setFormData({ ...formData, name: e.target.value })}
            className="w-full px-4 py-2 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-500 text-sm"
            required
          />
          <textarea
            placeholder="Share your thoughts"
            value={formData.comment}
            onChange={e => setFormData({ ...formData, comment: e.target.value })}
            className="w-full px-4 py-2 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-500 text-sm min-h-20"
            required
          />
          <button type="submit" className="button full">
            Post comment
          </button>
        </form>
      </div>

      {/* Fan Wall */}
      <div className="card">
        <h3 className="text-2xl font-bold mb-4">Fan wall</h3>
        <div className="space-y-3">
          {fanWall.map(post => (
            <div key={post.id} className="bg-gray-800/50 rounded-lg p-3 border border-gray-700">
              <strong className="text-sm">{post.name}</strong>
              <div className="text-xs text-gray-400 mb-1">on {post.platform}</div>
              <p className="text-sm text-gray-300">{post.message}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
