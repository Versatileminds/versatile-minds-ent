import { Artist } from '@/lib/artists'

export default function ArtistCard({ artist }: { artist: Artist }) {
  return (
    <div className="card">
      <div className="absolute top-3 right-3">
        <span className="bg-red-600 text-white px-2 py-1 rounded-full text-xs font-bold">Profile</span>
      </div>
      
      <div className="flex items-center gap-4 mb-4">
        <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-gray-900 via-red-900 to-red-600 border-2 border-red-600 flex items-center justify-center font-bold text-white text-lg">
          {artist.name.charAt(0)}
        </div>
        <div>
          <h3 className="font-bold text-lg mb-1">{artist.name}</h3>
          <div className="text-gray-400 text-sm mb-2">{artist.aka}</div>
          <span className="tag text-xs">{artist.genre}</span>
        </div>
      </div>

      <p className="text-sm text-gray-300 mb-4 line-clamp-3">{artist.bio}</p>

      <div className="flex gap-2 flex-wrap">
        <button className="button text-sm">View profile</button>
        <button className="button ghost text-sm">Listen</button>
      </div>
    </div>
  )
}
