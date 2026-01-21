import Hero from '@/components/Hero'
import { MusicProductCard, MerchProductCard } from '@/components/ProductCard'
import { NewsCard } from '@/components/NewsCard'
import { EventCard } from '@/components/EventCard'
import { Gallery } from '@/components/Gallery'
import { FanWall } from '@/components/FanWall'
import { ContactForms } from '@/components/ContactForms'
import { musicProducts, merchProducts } from '@/lib/products'

export default function Home() {
  return (
    <main className="relative z-10 min-h-screen">
      <Hero />

      {/* Music Section */}
      <section id="music" className="max-w-6xl mx-auto px-6 py-20">
        <div className="section-heading">
          <div>
            <h2 className="text-4xl font-bold">Listen Now</h2>
            <p className="section-subtext">Embedded Spotify and Apple Music players so fans can stream without leaving.</p>
          </div>
          <a href="#lyrics" className="pill ghost">See lyrics</a>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <iframe src="https://open.spotify.com/embed/track/4tstvu3NmGvtfdn5LTeLaP" className="w-full rounded-lg" height="352" frameBorder="0" allowFullScreen="" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"></iframe>
          <iframe src="https://open.spotify.com/embed/artist/0k5pgSCJJTeYgVHdzXnCd6" className="w-full rounded-lg" height="352" frameBorder="0" allowFullScreen="" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"></iframe>
          <iframe src="https://open.spotify.com/embed/artist/5XEn3TNxYLn7uFrqbMGAaB" className="w-full rounded-lg" height="352" frameBorder="0" allowFullScreen="" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"></iframe>
        </div>
      </section>

      {/* Music Store */}
      <section id="store" className="max-w-6xl mx-auto px-6 py-20">
        <div className="section-heading">
          <div>
            <h2 className="text-4xl font-bold">Music Store</h2>
            <p className="section-subtext">Digital downloads and bundles. Add to cart, wishlist, or preorder upcoming drops.</p>
          </div>
          <button className="pill">View cart</button>
        </div>
        <div className="grid-auto-3">
          {musicProducts.map(product => (
            <MusicProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Merch Store */}
      <section id="merch" className="max-w-6xl mx-auto px-6 py-20">
        <div className="section-heading">
          <div>
            <h2 className="text-4xl font-bold">Merch Drops</h2>
            <p className="section-subtext">Size and color selection, bundles, and preorder-ready items.</p>
          </div>
          <a href="#app" className="pill ghost">Mobile checkout</a>
        </div>
        <div className="grid_auto-3">
          {merchProducts.map(product => (
            <MerchProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* News Section */}
      <section id="news" className="max-w-6xl mx-auto px-6 py-20">
        <div className="section-heading">
          <div>
            <h2 className="text-4xl font-bold">News and Blog</h2>
            <p className="section-subtext">Updates, releases, and behind-the-scenes content with share buttons built in.</p>
          </div>
          <a href="#events" className="pill ghost">See events</a>
        </div>
        <div className="grid_auto-3">
          <NewsCard />
        </div>
      </section>

      {/* Events Section */}
      <section id="events" className="max-w-6xl mx-auto px-6 py-20">
        <div className="section-heading">
          <div>
            <h2 className="text-4xl font-bold">Events Calendar</h2>
            <p className="section-subtext">Upcoming shows and appearances with ticket and RSVP options.</p>
          </div>
          <a href="#app" className="pill">Add to calendar</a>
        </div>
        <div className="space-y-4">
          <EventCard />
        </div>
      </section>

      {/* Video Section */}
      <section id="media" className="max-w-6xl mx-auto px-6 py-20">
        <div className="section-heading">
          <div>
            <h2 className="text-4xl font-bold">Video Stage</h2>
            <p className="section-subtext">Music videos, interviews, and studio sessions.</p>
          </div>
          <a href="https://www.youtube.com/@versatilemindsent" target="_blank" rel="noopener noreferrer" className="pill ghost">Open playlist</a>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          <iframe src="https://www.youtube.com/embed/t1vXTX1TGUY" className="w-full aspect-video rounded-lg border border-red-900/30" allowFullScreen></iframe>
          <iframe src="https://www.youtube.com/embed/pN_KyBlgcN0" className="w-full aspect-video rounded-lg border border-red-900/30" allowFullScreen></iframe>
          <iframe src="https://www.youtube.com/embed/SsF-DnvKZf8" className="w-full aspect-video rounded-lg border border-red-900/30" allowFullScreen></iframe>
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery" className="max-w-6xl mx-auto px-6 py-20">
        <div className="section-heading">
          <div>
            <h2 className="text-4xl font-bold">Photo Gallery</h2>
            <p className="section-subtext">Concert shots, lifestyle, and press photos.</p>
          </div>
          <span className="tag accent">Tap to enlarge</span>
        </div>
        <Gallery />
      </section>

      {/* Fan Engagement */}
      <section id="fan" className="max-w-6xl mx-auto px-6 py-20">
        <div className="section-heading">
          <div>
            <h2 className="text-4xl font-bold">Fan Engagement</h2>
            <p className="section-subtext">Comments, fan wall, polls, and a member-only area with exclusive drops.</p>
          </div>
          <a href="#exclusive" className="pill">Unlock exclusives</a>
        </div>
        <FanWall />
      </section>

      {/* Contact Section */}
      <section id="contact" className="max-w-6xl mx-auto px-6 py-20">
        <div className="section-heading">
          <div>
            <h2 className="text-4xl font-bold">Contact and Newsletter</h2>
            <p className="section-subtext">Direct lines for fans and industry. Newsletter wires up to Mailchimp or ConvertKit.</p>
          </div>
          <span className="tag">Auto-responder ready</span>
        </div>
        <ContactForms />
      </section>
    </main>
  )
}
