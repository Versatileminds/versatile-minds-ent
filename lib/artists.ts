// Data extracted from record_label_site.html

export interface Artist {
  id: string
  name: string
  aka: string
  genre: string
  bio: string
  discography: string[]
  photos: string[]
  videos: string[]
  tour: Array<{ date: string; city: string; venue: string }>
  socials: { ig: string; yt: string; spotify: string }
}

export const artistData: Artist[] = [
  {
    id: 'mr-versatile',
    name: 'Mr. Versatile',
    aka: 'Lil Daddy',
    genre: 'Southern Soul / Hip Hop',
    bio: 'Hailing from Baton Rouge, Louisiana, Mr. Versatile—also known as Lil Daddy—is a seasoned artist whose sound blends Southern Soul, Blues, and Hip Hop into a style that\'s both authentic and timeless. Passionate about music since 2001, his journey began early, writing and performing his own music by the age of 16 and launching his professional career at just 19. Known for his relatable lyrics, smooth vocal delivery, and emotional depth, Mr. Versatile has built a reputation for creating music that connects across generations. In 2003, he released his debut project "The Weekend Volume 1" followed by his first full-length album "In The Game But Not Of The Game" in 2005. His dedication to craft led to the formation of Versatile Minds Entertainment, a platform that continues to push independent Southern music forward. Throughout his career, Mr. Versatile has performed at venues, festivals, charity events, and showcases across the United States, sharing stages with notable artists such as Kevin Gates, Boosie, Webbie, Sir Charles Jones, Vince Hutchinson, Pretty Floyd, Tyree Neal, and more. His ability to merge uplifting melody allows him to move effortlessly between heartfelt soul records and hard-hitting hip-hop tracks. With an ever-growing catalog and an active performance schedule, Mr. Versatile aka Lil Daddy remains a respected voice in Southern music—delivering real stories, real emotion, and real vibes.',
    discography: ['Southern Mindset (Album)', 'Southside Stories (EP)'],
    photos: ['https://images.unsplash.com/photo-1464375117522-1311d6a5b81f?auto=format&fit=crop&w=600&q=60'],
    videos: ['https://www.youtube.com/embed/FTQbiNvZqaY'],
    tour: [{ date: 'Feb 24', city: 'Jackson, MS', venue: 'City Hall' }],
    socials: { ig: '#', yt: '#', spotify: '#' },
  },
  {
    id: 'sdot',
    name: 'S.Dot',
    aka: 'Shaun Allen',
    genre: 'R&B / Southern Soul',
    bio: 'Shaun Allen, also known as S.Dot or 7Foota, is a Detroit-born recording artist whose music blends raw emotion with authentic storytelling. Raised in the heart of Detroit, Shaun developed an early connection to music—drawn to rhythms and melodies that fueled his creativity and shaped his sound. Now based in Louisiana for over two decades, Shaun has refined his artistry and established himself as a respected voice in R&B and Soul. As an artist and Co-CEO of Versatile Minds Entertainment, he brings both passion and leadership to the culture. Shaun Allen\'s music is rooted in vivid storytelling—crafted to make listeners feel, see, and experience every moment. With standout songs like "Backstabbers" and "Mind Playing Tricks," his work resonates with true music lovers who appreciate depth, honesty, and real-life emotion.',
    discography: ['Soul Sessions (Album)', 'Night Drives (Single)'],
    photos: ['https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=600&q=60'],
    videos: ['https://www.youtube.com/embed/9bZkp7q19f0'],
    tour: [{ date: 'Mar 12', city: 'Atlanta, GA', venue: 'Center Stage' }],
    socials: { ig: '#', yt: '#', spotify: '#' },
  },
  {
    id: 'atf',
    name: 'ATF',
    aka: 'ATF',
    genre: 'Hip Hop',
    bio: 'Raw energy and sharp wordplay from the streets.',
    discography: ['No Filter (Album)'],
    photos: ['https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=600&q=60'],
    videos: ['https://www.youtube.com/embed/hTWKbfoikeg'],
    tour: [{ date: 'Apr 6', city: 'Houston, TX', venue: 'Warehouse Live' }],
    socials: { ig: '#', yt: '#', spotify: '#' },
  },
  {
    id: 'stoka-p',
    name: 'Stoka P',
    aka: 'Stoka P',
    genre: 'Hip Hop',
    bio: 'Street anthems with clever hooks.',
    discography: ['Street Certified (Album)'],
    photos: ['https://images.unsplash.com/photo-1513104487127-813ea879b8da?auto=format&fit=crop&w=600&q=60'],
    videos: ['https://www.youtube.com/embed/uelHwf8o7_U'],
    tour: [{ date: 'May 1', city: 'Dallas, TX', venue: 'Granada' }],
    socials: { ig: '#', yt: '#', spotify: '#' },
  },
  {
    id: 'beanut',
    name: 'Beanut',
    aka: 'The Architect',
    genre: 'Manager / Producer / Promoter',
    bio: 'Beanut is the embodiment of Versatile Minds Entertainment\'s mission—creative ownership, cultural truth, and generational vision. Raised in Louisiana, shaped in Detroit, and now based in Ohio, Beanut\'s journey reflects the sound, struggle, and soul of multiple regions. That diversity is embedded in everything he touches. He is not just an artist, but a manager, producer, creative architect, and serial entrepreneur who understands music as both culture and business. As an artist, Beanut blends hip hop, R&B, Southern soul, reggae, and experimental sounds into music that speaks to love, resilience, wealth consciousness, and community empowerment. As a producer, he develops records from concept to completion, leveraging both traditional musicianship and cutting-edge AI tools to push creative boundaries while maintaining authenticity. Beyond the studio, Beanut serves as a manager and strategist, guiding artists through branding, content strategy, distribution, and long-term career planning. His focus is not on short-term clout, but on ownership, sustainability, and legacy. In addition to music, Beanut is a cereal entrepreneur, applying the same creativity and discipline from entertainment into consumer brands—proving that artistry and entrepreneurship are not separate paths, but parallel ones. His ventures reflect a broader philosophy: build assets, tell your story, and control your narrative. At VME, Beanut is the connective force—bridging art, business, and innovation. Whether developing talent, producing records, or building brands, his work is driven by one principle: Versatility isn\'t optional—it\'s survival.',
    discography: ['Executive producer across the VME roster', 'Versatile Minds Compilation (EP)'],
    photos: ['https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=600&q=60'],
    videos: ['https://www.youtube.com/embed/FTQbiNvZqaY'],
    tour: [{ date: 'All Year', city: 'On the road', venue: 'Backstage & boardrooms' }],
    socials: { ig: '#', yt: '#', spotify: '#' },
  },
]

export function getArtist(slug: string): Artist | undefined {
  return artistData.find(a => a.id === slug)
}
