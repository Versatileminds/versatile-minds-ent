"use client"
import React, { useEffect, useState } from "react"
import WalletConnect from "./WalletConnect"
import FollowButton from "./FollowButton"

type Profile = {
  username: string
  theme?: string
  top8?: string[]
  bio?: string
}

function storageKey(username: string) {
  return `vme_profile_${username}`
}

export default function ProfileView({ username }: { username: string }) {
  const [profile, setProfile] = useState<Profile>({ username })
  const [editing, setEditing] = useState(false)
  const [viewer, setViewer] = useState<string>('')

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch(`/api/profiles/${username}`)
        if (res.ok) {
          const data = await res.json()
          setProfile(data)
        }
      } catch (e) { console.error(e) }
    }
    load()
  }, [username])

  async function save() {
    try {
      const res = await fetch(`/api/profiles/${username}`, { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify(profile) })
      if (res.ok) {
        const data = await res.json()
        setProfile(data)
      }
    } catch (e) { console.error(e) }
    setEditing(false)
  }

  return (
    <div className="space-y-4">
      <div className={`p-6 rounded-lg ${profile.theme || 'bg-white'}`}>
        <div className="flex justify-between items-start">
          <div>
            <h2 className="text-2xl font-bold">{profile.username}</h2>
            <p className="text-sm text-gray-600">{profile.bio || 'This user has no bio yet.'}</p>
          </div>
          <div className="space-y-2">
            <div className="space-y-2">
              <WalletConnect />
              <div className="text-xs">Your handle (for demo):</div>
              <input className="w-full p-1 text-sm" placeholder="your-handle" value={viewer} onChange={e=>setViewer(e.target.value)} />
              <div className="flex gap-2">
                <FollowButton viewer={viewer} target={username} />
                <a href={`/messages?to=${username}`} className="px-3 py-1 bg-indigo-600 text-white rounded">Message</a>
                <button onClick={() => setEditing(!editing)} className="px-3 py-1 border rounded">
                  {editing ? 'Close' : 'Edit Profile'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {editing && (
        <div className="p-4 bg-gray-50 rounded">
          <label className="block">Theme (tailwind classes):</label>
          <input className="w-full mb-2" value={profile.theme || ''} onChange={e => setProfile({...profile, theme: e.target.value})} />
          <label className="block">Bio:</label>
          <textarea className="w-full mb-2" value={profile.bio || ''} onChange={e => setProfile({...profile, bio: e.target.value})} />
          <label className="block">Top 8 (comma separated usernames):</label>
          <input className="w-full mb-2" value={(profile.top8 || []).join(',')} onChange={e => setProfile({...profile, top8: e.target.value.split(',').map(s=>s.trim())})} />
          <div className="flex gap-2">
            <button onClick={save} className="px-3 py-1 bg-green-600 text-white rounded">Save</button>
            <button onClick={() => setEditing(false)} className="px-3 py-1 border rounded">Cancel</button>
          </div>
        </div>
      )}

      <div>
        <h3 className="text-lg font-semibold">Top 8</h3>
        <div className="grid grid-cols-4 gap-3 mt-2">
          {(profile.top8 || []).map(u => (
            <div key={u} className="p-2 bg-white border rounded text-center">{u}</div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold">Embeds</h3>
        <p className="text-sm text-gray-600">Add links to YouTube, SoundCloud, Spotify, etc. in bio or embeds field.</p>
      </div>
    </div>
  )
}
