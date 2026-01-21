export interface Event {
  id: string
  date: string
  city: string
  venue: string
  ticketUrl: string
}

export const events: Event[] = [
  { id: 'evt-1', date: 'Feb 24', city: 'Jackson, MS', venue: 'City Hall', ticketUrl: '#' },
  { id: 'evt-2', date: 'Mar 12', city: 'Atlanta, GA', venue: 'Center Stage', ticketUrl: '#' },
  { id: 'evt-3', date: 'Apr 6', city: 'Houston, TX', venue: 'Warehouse Live', ticketUrl: '#' },
]

export interface NewsItem {
  id: string
  title: string
  date: string
  body: string
  link: string
}

export const newsItems: NewsItem[] = [
  { id: 'news-1', title: 'New single drops Friday', date: 'Jan 18, 2026', body: 'Exclusive premiere with full video on release night.', link: '#' },
  { id: 'news-2', title: 'Studio diary from Atlanta', date: 'Jan 10, 2026', body: 'Behind-the-scenes look at the next EP sessions.', link: '#' },
  { id: 'news-3', title: 'VME partners with local schools', date: 'Dec 22, 2025', body: 'Music workshops and mentorship returning this spring.', link: '#' },
]

export interface GalleryImage {
  src: string
  alt: string
}

export const gallery: GalleryImage[] = [
  { src: 'https://images.unsplash.com/photo-1464375117522-1311d6a5b81f?auto=format&fit=crop&w=600&q=60', alt: 'Gallery image' },
  { src: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=600&q=60', alt: 'Gallery image' },
  { src: 'https://images.unsplash.com/photo-1513104487127-813ea879b8da?auto=format&fit=crop&w=600&q=60', alt: 'Gallery image' },
  { src: 'https://images.unsplash.com/photo-1497032628192-86f99bcd76bc?auto=format&fit=crop&w=600&q=60', alt: 'Gallery image' },
  { src: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=600&q=60', alt: 'Gallery image' },
]

export interface FanPost {
  id: string
  name: string
  message: string
  platform: string
}

export const fanWall: FanPost[] = [
  { id: 'fan-1', name: 'Jamie', message: 'Southern Mindset on repeat. Salute VME!', platform: 'Instagram' },
  { id: 'fan-2', name: 'Chris', message: 'Caught the Jackson show. Energy was crazy.', platform: 'Twitter' },
  { id: 'fan-3', name: 'Mia', message: 'Merch quality is fire. Hoodie fits perfect.', platform: 'TikTok' },
]
