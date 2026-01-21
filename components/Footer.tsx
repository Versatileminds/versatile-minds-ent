import Link from 'next/link'
import { Instagram, Music2 } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-gray-950 border-t border-red-900/30 py-16">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-3 mb-4">
              <div className="w-11 h-11 rounded-lg bg-gradient-to-br from-gray-900 via-red-900 to-red-600 border-2 border-red-600 flex items-center justify-center font-bold text-white text-sm">
                VME
              </div>
              <div className="flex flex-col gap-1">
                <div className="font-bold text-sm tracking-wider">Versatile Minds Ent.</div>
                <div className="text-xs text-gray-400">Southern Soul x Hip Hop</div>
              </div>
            </Link>
            <p className="text-gray-400 text-sm">&copy; 2026 Versatile Minds Entertainment. All rights reserved.</p>
          </div>

          {/* Follow */}
          <div>
            <h4 className="font-bold mb-4">Follow</h4>
            <div className="flex gap-3 flex-wrap">
              <a href="#" className="pill ghost text-sm">Instagram</a>
              <a href="https://www.youtube.com/@versatilemindsent" target="_blank" rel="noopener noreferrer" className="pill ghost text-sm">YouTube</a>
              <a href="#" className="pill ghost text-sm">Apple Music</a>
              <a href="#" className="pill ghost text-sm">Spotify</a>
            </div>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-bold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-red-400">Terms</a></li>
              <li><a href="#" className="hover:text-red-400">Privacy</a></li>
              <li><a href="#" className="hover:text-red-400">Return policy</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-red-900/20 pt-8 text-center text-sm text-gray-500">
          <p>Crafted with 🎵 by Versatile Minds Entertainment</p>
        </div>
      </div>
    </footer>
  )
}
