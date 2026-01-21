import ArtistCard from '@/components/ArtistCard'
import { artistData } from '@/lib/artists'

export default function Hero() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-6 py-20 overflow-hidden">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-20 grayscale"
        >
          <source src="https://storage.googleapis.com/coverr-main/mp4/Mt_Baker.mp4" type="video/mp4" />
        </video>

        <div className="absolute inset-0 bg-gradient-to-b from-gray-950/65 to-gray-950/95"></div>

        <div className="relative z-10 max-w-4xl mx-auto text-center space-y-6">
          <div className="text-red-400 text-sm font-bold tracking-widest uppercase">Immediate access to the roster</div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-wider">Versatile Minds Entertainment</h1>
          <p className="text-lg md:text-xl text-gray-200 max-w-2xl mx-auto">
            Music, merch, stories, and shows from the Southern Soul x Hip Hop powerhouse. Stream the catalogue, shop exclusive drops, and talk directly with the team.
          </p>

          <div className="flex gap-4 justify-center flex-wrap pt-6">
            <a href="#music" className="pill">Play the roster</a>
            <a href="#store" className="pill ghost">Shop drops</a>
            <a href="#contact" className="pill ghost">Book the label</a>
          </div>

          <div className="pt-8">
            <button className="bg-gray-900/50 border border-red-900/30 px-6 py-3 rounded-lg hover:border-red-600 transition">
              ▶ Play background music
            </button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-2">
            <h2 className="text-4xl font-bold">About The Label</h2>
            <span className="tag accent">Press kit ready</span>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="card">
            <h3 className="text-2xl font-bold mb-4">History and mission</h3>
            <p className="text-gray-300 mb-6">
              Versatile Minds Entertainment blends Southern Soul storytelling with Hip Hop grit. Founded to spotlight authentic voices from the South, we produce, manage, and market artists who live the culture.
            </p>
            <div className="flex gap-2">
              <a href="#contact" className="pill text-sm">Booking inquiries</a>
              <button className="button ghost text-sm">Download press kit</button>
            </div>
          </div>

          <div className="card">
            <h3 className="text-2xl font-bold mb-4">Fast facts</h3>
            <ul className="text-gray-300 space-y-2 text-sm">
              <li>• Roster: Mr. Versatile, S.Dot, ATF, Stoka P</li>
              <li>• Services: Production, distribution, touring, sync</li>
              <li>• Partners: Spotify for Artists, Apple Music for Artists</li>
              <li>• HQ: Mississippi - operating nationwide</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Artists Section */}
      <section id="artists" className="max-w-6xl mx-auto px-6 py-20">
        <div className="section-heading">
          <div>
            <h2 className="text-4xl font-bold">Artists and Profiles</h2>
            <p className="section-subtext">Dive into bios, discography, videos, tours, and social feeds for each artist.</p>
          </div>
          <a href="#fan" className="pill">Join the fan wall</a>
        </div>
        <div className="grid-auto-3">
          {artistData.map(artist => (
            <ArtistCard key={artist.id} artist={artist} />
          ))}
        </div>
      </section>
    </>
  )
}
