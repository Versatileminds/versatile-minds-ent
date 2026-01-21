import Link from 'next/link'
import { Mail, ShoppingCart } from 'lucide-react'

export default function Navbar() {
  return (
    <nav className="sticky top-0 w-full z-20 bg-gray-950/90 backdrop-blur-lg border-b border-red-900/30">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-lg bg-gradient-to-br from-gray-900 via-red-900 to-red-600 border-2 border-red-600 flex items-center justify-center font-bold text-white">
            VME
          </div>
          <div className="flex flex-col gap-1">
            <div className="font-bold text-sm tracking-wider">Versatile Minds Ent.</div>
            <div className="text-xs text-gray-400">Southern Soul x Hip Hop</div>
          </div>
        </Link>

        <div className="hidden md:flex gap-6 items-center flex-1 justify-center">
          <Link href="#artists" className="text-sm font-semibold hover:text-red-400 transition">Artists</Link>
          <Link href="#music" className="text-sm font-semibold hover:text-red-400 transition">Music</Link>
          <Link href="#store" className="text-sm font-semibold hover:text-red-400 transition">Store</Link>
          <Link href="#news" className="text-sm font-semibold hover:text-red-400 transition">News</Link>
          <Link href="#events" className="text-sm font-semibold hover:text-red-400 transition">Events</Link>
          <Link href="#media" className="text-sm font-semibold hover:text-red-400 transition">Videos</Link>
          <Link href="#contact" className="text-sm font-semibold hover:text-red-400 transition">Contact</Link>
        </div>

        <div className="flex gap-3 items-center">
          <button className="pill ghost">Get App</button>
          <button className="pill flex items-center gap-2">
            <ShoppingCart size={18} />
            <span className="text-sm">0</span>
          </button>
        </div>
      </div>
    </nav>
  )
}
