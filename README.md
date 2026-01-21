# VME Next.js - Refactored Architecture

**Status:** ✅ Core refactor complete. Ready for deployment.

## 📁 Project Structure

```
vme-nextjs/
├── app/
│   ├── layout.tsx          → Root layout + metadata
│   └── page.tsx            → Home page (all sections)
├── components/
│   ├── Navbar.tsx          → Navigation bar
│   ├── Footer.tsx          → Footer with links
│   ├── Hero.tsx            → Hero + About + Artists
│   ├── ArtistCard.tsx      → Artist profile card
│   ├── ProductCard.tsx     → Music & merch cards
│   ├── NewsCard.tsx        → News items
│   ├── EventCard.tsx       → Event cards
│   ├── Gallery.tsx         → Image gallery with lightbox
│   ├── FanWall.tsx         → Comments + fan posts
│   ├── ContactForms.tsx    → Fan, booking, newsletter forms
│   └── CartDrawer.tsx      → Shopping cart
├── lib/
│   ├── artists.ts          → Artist data + helpers
│   ├── products.ts         → Music & merch products
│   └── content.ts          → Events, news, gallery, fan posts
├── styles/
│   └── globals.css         → Tailwind + custom styles
├── public/                 → Static assets
├── package.json
├── tsconfig.json
├── next.config.mjs
├── tailwind.config.ts
├── postcss.config.mjs
└── .gitignore
```

## 🚀 Getting Started

### Install & Run Locally

```bash
cd vme-nextjs
npm install
npm run dev
```

Visit: http://localhost:3000

### Build for Production

```bash
npm run build
npm start
```

## 📦 What's Built

✅ **Navigation** - Sticky nav with brand + links  
✅ **Hero Section** - Video background + CTA  
✅ **Artist Roster** - Full artist profiles (5 total)  
✅ **Music Players** - Spotify embeds  
✅ **Music Store** - Product cards with variants  
✅ **Merch Store** - Size/color selection  
✅ **News Section** - News items with share  
✅ **Events** - Event cards with tickets  
✅ **Video Stage** - 3 YouTube videos (t1vXTX1TGUY, pN_KyBlgcN0, SsF-DnvKZf8)  
✅ **Gallery** - Image grid with lightbox  
✅ **Fan Engagement** - Comment wall + fan posts  
✅ **Contact Forms** - Fan, booking, newsletter  
✅ **Footer** - Links + social (YouTube linked)  
✅ **Responsive Design** - Mobile-first, fully responsive  
✅ **Dark Theme** - Red accent, matches original  

## 🔄 Data Flow

All content lives in `/lib/`:
- **artists.ts** → Artist bios, discography, tour dates
- **products.ts** → Music albums, merch items
- **content.ts** → Events, news, gallery, fan wall

To update content:
1. Edit the data files in `/lib/`
2. Components automatically reflect changes
3. No need to touch component logic

## 🛒 Future Integrations

### Shopify
```typescript
// lib/shopify.ts (stub ready)
import { fetchShopifyProducts } from '@/lib/shopify'
```

### Stripe/Payments
Add API route: `app/api/checkout.ts`

### CMS
Connect Contentful, Sanity, or Strapi to replace `/lib/` data files

### Authentication
Add auth provider: `app/api/auth/[...nextauth].ts`

## 📤 Deploy to Vercel

### 1. Push to GitHub
```bash
cd vme-nextjs
git init
git add .
git commit -m "Initial Next.js refactor"
git remote add origin https://github.com/Versatileminds/vme-nextjs.git
git push -u origin main
```

### 2. Connect Vercel
- Go to [vercel.com](https://vercel.com)
- Click "Import Project"
- Select the GitHub repo
- Click Deploy

Your site will be live at: `https://vme-nextjs.vercel.app`

### 3. Custom Domain
- Go to Vercel project settings
- Add your custom domain (e.g., `versatilemindsent.com`)
- Update DNS records in your domain registrar

## 🎯 Development Tips

### Add a New Section

1. Create component in `components/SectionName.tsx`
2. Add data to appropriate `/lib/` file
3. Import & use in `app/page.tsx`

### Style Updates

All Tailwind classes in components. Global styles in `styles/globals.css`.

Change colors in `tailwind.config.ts`:
```typescript
theme: {
  extend: {
    colors: {
      accent: '#e30613', // Update red color
    }
  }
}
```

### Add API Route

Create `app/api/route.ts`:
```typescript
export async function POST(request: Request) {
  // Handle API logic
}
```

## 📊 Performance

- **Images**: Optimized via Next.js Image component
- **Code Splitting**: Automatic route-based splitting
- **CSS**: Tailwind PurgeCSS removes unused styles
- **SEO**: Metadata in `layout.tsx`, Open Graph ready

## 🔐 Environment Variables

Create `.env.local`:
```
NEXT_PUBLIC_SHOPIFY_STORE=store.myshopify.com
SHOPIFY_ACCESS_TOKEN=shpat_xxxxx
MAILCHIMP_API_KEY=xxxxx
```

## 📝 Notes

- **All forms are placeholders** - Connect to backend/services
- **Cart is stateless** - Use Zustand or Context for persistent state
- **Videos are hardcoded** - Consider moving to CMS
- **Images are Unsplash** - Replace with your own

## 🎉 Next Steps

1. ✅ Install & test locally
2. ✅ Push to GitHub
3. ✅ Deploy to Vercel
4. ⏳ Connect Shopify API
5. ⏳ Set up Mailchimp newsletter
6. ⏳ Add analytics (Vercel Analytics)
7. ⏳ Configure email notifications

---

**Questions?** Check the AI instructions guide in `.github/copilot-instructions.md`
