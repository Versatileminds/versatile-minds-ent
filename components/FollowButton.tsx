"use client"
import React, { useEffect, useState } from "react"

export default function FollowButton({ viewer, target }: { viewer: string, target: string }) {
  const [following, setFollowing] = useState<boolean>(false)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    async function check() {
      if (!viewer) return setFollowing(false)
      try {
        const res = await fetch(`/api/follow?user=${encodeURIComponent(viewer)}`)
        if (!res.ok) return
        const data = await res.json()
        const list = data.following || []
        setFollowing(list.includes(target))
      } catch (e) { console.error(e) }
    }
    check()
  }, [viewer, target])

  async function toggle() {
    if (!viewer) return alert('Set your handle to follow')
    setLoading(true)
    try {
      const action = following ? 'unfollow' : 'follow'
      const res = await fetch('/api/follow', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({ actor: viewer, target, action }) })
      if (res.ok) setFollowing(!following)
    } catch (e) { console.error(e) }
    setLoading(false)
  }

  return (
    <button onClick={toggle} disabled={loading} className={`px-2 py-1 rounded ${following ? 'bg-gray-200 border' : 'bg-blue-600 text-white'}`}>
      {loading ? '...' : following ? 'Following' : 'Follow'}
    </button>
  )
}
