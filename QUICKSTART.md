# Quick Start Guide

## For Local Development

### 1. Setup
```bash
npm install
cp .env.example .env.local
# Add your GEMINI_API_KEY to .env.local
```

### 2. Run
```bash
npm run dev
```
Visit: `http://localhost:3000`

### 3. Admin Dashboard
- URL: `http://localhost:3000/admin`
- Username: `admin`
- Password: `lagosgirlyVIP`

---

## For Vercel Deployment

### Quick Version
1. Push code to GitHub
2. Go to Vercel → Import Git Repository
3. Add `GEMINI_API_KEY` environment variable
4. Click Deploy ✨

### Detailed Version
See `DEPLOYMENT_GUIDE.md`

---

## Project Structure

```
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Footer.tsx
│   │   ├── Header.tsx
│   │   ├── ProductCard.tsx
│   │   ├── SearchModal.tsx
│   │   └── WhatsAppButton.tsx
│   ├── views/              # Page views
│   │   ├── HomeView.tsx
│   │   ├── ShopView.tsx
│   │   ├── ProductDetailsView.tsx
│   │   ├── CartView.tsx
│   │   ├── CheckoutView.tsx
│   │   ├── AdminView.tsx
│   │   ├── AboutView.tsx
│   │   ├── ContactView.tsx
│   │   └── WishlistView.tsx
│   ├── App.tsx              # Main app component
│   ├── main.tsx             # React entry point
│   ├── index.css            # Global styles
│   ├── data.ts              # Sample data
│   └── types.ts             # TypeScript types
├── server.ts                # Express backend
├── vite.config.ts           # Vite build config
├── vercel.json              # Vercel deployment config
├── package.json             # Dependencies & scripts
├── tsconfig.json            # TypeScript config
├── .env.example             # Environment variables template
├── DEPLOYMENT_GUIDE.md      # Detailed deployment instructions
└── README.md                # Project documentation
```

---

## Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Run production build (after npm run build)
npm run lint     # Check TypeScript errors
npm run clean    # Remove build artifacts
```

---

## Key Technologies

| Layer | Technology |
|-------|-----------|
| Frontend | React 19 + TypeScript + Vite + Tailwind CSS |
| Backend | Express.js |
| Icons | Lucide React |
| UI Effects | Motion |
| AI Integration | Google Gemini API |
| Deployment | Vercel |

---

## Environment Variables

Required for functionality:

```env
GEMINI_API_KEY=your_key_here
```

Optional:

```env
PORT=3000
NODE_ENV=production
APP_URL=https://your-app.vercel.app
```

See `.env.example` for all available options.

---

## Features

✨ E-commerce storefront with product catalog  
🛒 Shopping cart & checkout system  
🔐 Admin dashboard for product management  
🔍 Product search & filtering  
📱 Responsive mobile design  
⚡ Fast performance with Vite  
🎨 Beautiful UI with Tailwind CSS  
💬 Contact & inquiry system  

---

## Need Help?

- 📖 See `DEPLOYMENT_GUIDE.md` for deployment help
- 📚 See `README.md` for project overview
- 🐛 Check logs in Vercel dashboard for errors

Happy selling! 🚀
