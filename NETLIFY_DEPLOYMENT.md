# Netlify Deployment Guide

This guide will help you deploy the Lagos Girly Fashion Store to Netlify.

## Prerequisites

- **Netlify Account** - Sign up free at https://netlify.com
- **Gemini API Key** - Get from https://aistudio.google.com/app/apikey

---

## Option 1: Drag & Drop (Simplest)

### Step 1: Build the Project

Before uploading, you need to build the project locally:

```bash
npm install
npm run build
```

This creates a `dist` folder with everything Netlify needs.

### Step 2: Create ZIP File

1. Right-click the **entire project folder**
2. Select **"Send to" → "Compressed (zipped) folder"**
3. A `.zip` file will be created

### Step 3: Deploy to Netlify

1. Go to https://netlify.com
2. Sign up/Log in
3. You'll see a **"Drag and drop your site here"** area
4. **Drag the ZIP file** into that area
5. Netlify will extract and deploy automatically! 🚀

### Step 4: Add Environment Variables

After deployment:

1. Go to **Site settings** → **Build & deploy** → **Environment**
2. Click **"Edit variables"**
3. Add:
   - **Key:** `GEMINI_API_KEY`
   - **Value:** Your Gemini API key
4. Click **"Save"**
5. Go to **Deployments** → **Trigger deploy** → **Deploy site**

### Step 5: Access Your Site

- Your live URL: `https://your-site-name.netlify.app`
- Admin: `https://your-site-name.netlify.app/admin`
  - Username: `admin`
  - Password: `lagosgirlyVIP`

---

## Option 2: Connect to GitHub (Recommended)

### Step 1: Create GitHub Repository

1. Push this code to GitHub (see GitHub setup guide)
2. Your repo URL: `https://github.com/YOUR-USERNAME/lagos-girly-fashion-store`

### Step 2: Connect to Netlify

1. Go to https://netlify.com
2. Click **"New site from Git"**
3. Choose **GitHub**
4. Authorize Netlify to access your GitHub
5. Select **lagos-girly-fashion-store** repository
6. Click **"Deploy site"**

### Step 3: Configure Build Settings

Netlify will auto-detect:
- **Build command:** `npm run build` ✓
- **Publish directory:** `dist` ✓

If not, set them manually in **Site settings** → **Build & deploy**

### Step 4: Add Environment Variables

1. Go to **Site settings** → **Build & deploy** → **Environment**
2. Click **"Edit variables"**
3. Add:
   - **Key:** `GEMINI_API_KEY`
   - **Value:** Your Gemini API key
4. Click **"Save"**
5. Go to **Deployments** → **Trigger deploy** → **Deploy site**

### Step 5: Automatic Deployments

Now every time you push to GitHub:
```bash
git push origin main
```

Netlify automatically rebuilds and deploys! ✨

---

## File Structure

```
dist/                    ← What Netlify deploys
├── index.html
├── assets/
│   ├── js/
│   └── css/
├── api/                 ← Server functions
└── ...

node_modules/            ← Not deployed
.gitignore
netlify.toml             ← Netlify config
package.json
server.ts                ← Express server
vite.config.ts
```

---

## Important Notes

### About the Express Backend

This project has:
- **Frontend:** React (deployed to Netlify's CDN)
- **Backend:** Express server

For Netlify deployment:
- Frontend builds automatically ✓
- For backend APIs, consider using Netlify Functions (advanced)
- Or use a separate backend service (Firebase, Railway, etc.)

### Using Only Frontend Features

For a simple store without backend:
1. Remove backend API calls from components
2. Use local data instead
3. Deploy as static site

### With Backend (Advanced)

To keep your backend running:
- Use **Netlify Functions** (serverless)
- Or deploy backend separately to Railway/Render/Heroku
- Connect frontend to backend API

---

## Troubleshooting

### Build Failed?
1. Check build logs in Netlify dashboard
2. Ensure `GEMINI_API_KEY` is set
3. Run locally first: `npm run build`

### Site Not Loading?
1. Hard refresh (Ctrl+Shift+R)
2. Check browser console for errors
3. Verify `dist` folder was created

### Environment Variables Not Working?
1. Redeploy after adding variables
2. Check variable names are exact
3. Refresh the site

### Want to Use Custom Domain?

1. In Netlify dashboard → Site settings → Domain management
2. Add your custom domain
3. Follow DNS configuration steps
4. Free SSL certificate included! 🔒

---

## Updating Your Site

### From ZIP File

1. Make changes locally
2. Run: `npm run build`
3. Create new ZIP of entire folder
4. Deploy new site to Netlify

### From GitHub

Just push to GitHub - Netlify redeploys automatically!

```bash
git add .
git commit -m "Updated store"
git push origin main
```

---

## Support

- **Netlify Docs:** https://docs.netlify.com
- **Build Settings:** https://docs.netlify.com/configure-builds/overview
- **Environment Variables:** https://docs.netlify.com/configure-builds/environment-variables

---

**Your store is ready to deploy! 🚀**
