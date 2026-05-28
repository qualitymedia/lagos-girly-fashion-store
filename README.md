<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

# Lagos Girly Fashion Store

A modern, full-stack e-commerce platform for luxury fashion built with React, TypeScript, Express, and Vite.

## Features

- 🛍️ Full e-commerce storefront with product catalog
- 📦 Shopping cart and checkout functionality
- 💬 Admin dashboard for product management
- 🔍 Product search and filtering
- 📱 Responsive design with Tailwind CSS
- ⚡ Fast performance with Vite
- 🎨 Beautiful UI with Lucide Icons

## Prerequisites

- Node.js 18+ 
- npm or yarn

## Run Locally

1. **Clone the repository:**
   ```bash
   git clone <your-repo-url>
   cd lagos-girly-fashion-store
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   - Copy `.env.example` to `.env.local`
   - Add your Gemini API key (get it from https://aistudio.google.com/app/apikey)
   ```bash
   cp .env.example .env.local
   ```

4. **Run the development server:**
   ```bash
   npm run dev
   ```
   The app will be available at `http://localhost:3000`

## Build for Production

```bash
npm run build
```

This will create optimized production builds for both the frontend and backend.

## Deploy to Vercel

### Step 1: Push to GitHub

1. Create a new repository on GitHub
2. Push your code:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

### Step 2: Deploy to Vercel

1. Go to [Vercel](https://vercel.com) and sign in with your GitHub account
2. Click "New Project" → "Import Git Repository"
3. Select your repository
4. Configure project settings:
   - **Framework Preset:** Vite
   - **Root Directory:** `.`
5. Add Environment Variables:
   - `GEMINI_API_KEY` → Your Gemini API key
6. Click "Deploy"

### Step 3: Share with Clients

Once deployed, share your Vercel project link with clients. They can:
- View the live store
- If needed, they can clone the repo and deploy to their own Vercel account following the same steps

## Project Structure

```
├── src/
│   ├── components/       # React components
│   ├── views/           # Page views
│   ├── App.tsx          # Main app component
│   └── main.tsx         # Entry point
├── server.ts            # Express server
├── vite.config.ts       # Vite configuration
├── vercel.json          # Vercel deployment config
├── package.json         # Dependencies
└── tsconfig.json        # TypeScript config
```

## Admin Access

- **URL:** `/admin`
- **Username:** `admin`
- **Password:** `lagosgirlyVIP`

## Technologies Used

- **Frontend:** React 19, TypeScript, Vite, Tailwind CSS
- **Backend:** Express.js
- **Icons:** Lucide React
- **Animation:** Motion
- **AI:** Google Gemini API

## License

This project is provided as-is for development and deployment purposes.
