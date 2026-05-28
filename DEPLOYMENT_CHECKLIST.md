# Pre-Deployment Checklist

Use this checklist before deploying to Vercel.

## ✅ Code Quality

- [ ] All TypeScript errors fixed (`npm run lint`)
- [ ] Code tested locally (`npm run dev`)
- [ ] No console errors in browser
- [ ] Admin credentials changed (if needed)
- [ ] Environment variables set in `.env.local`

## ✅ Git Setup

- [ ] Code committed to git
  ```bash
  git add .
  git commit -m "Ready for deployment"
  ```
- [ ] Code pushed to GitHub
  ```bash
  git push origin main
  ```
- [ ] GitHub repository is **public** (or Vercel has access)

## ✅ Vercel Setup

- [ ] Vercel account created (free at vercel.com)
- [ ] GitHub connected to Vercel
- [ ] Repository imported in Vercel
- [ ] Build settings configured:
  - Framework: **Vite**
  - Build Command: `npm run build`
  - Output Directory: `dist`
  - Install Command: `npm install`

## ✅ Environment Variables

In Vercel dashboard, set:

| Variable | Value | Required |
|----------|-------|----------|
| `GEMINI_API_KEY` | Your API key | ✅ Yes |
| `NODE_ENV` | `production` | ⚠️ Recommended |

## ✅ Before First Deployment

- [ ] Gemini API key obtained from https://aistudio.google.com/app/apikey
- [ ] API key added to Vercel environment variables
- [ ] README.md updated (if needed)
- [ ] `.env.example` contains all required variables

## ✅ After Deployment

- [ ] Site loads at `https://your-project.vercel.app`
- [ ] Home page displays correctly
- [ ] Navigation works
- [ ] Admin login accessible at `/admin`
- [ ] Admin dashboard loads (after login)
- [ ] Products display
- [ ] Shopping cart works
- [ ] No errors in browser console

## 🚀 Deployment Commands

```bash
# Local testing
npm install
npm run dev

# Build for production
npm run build

# Test production build locally
npm run start
```

## 📋 Important Files

Make sure these files exist in your repository:

- [ ] `vercel.json` - Deployment configuration
- [ ] `.env.example` - Environment template
- [ ] `package.json` - Dependencies & scripts
- [ ] `server.ts` - Express backend
- [ ] `vite.config.ts` - Vite configuration

## 🆘 Troubleshooting

If deployment fails:

1. **Check Vercel Logs:**
   - Vercel Dashboard → Your Project → Deployments → Failed → View Logs

2. **Common Issues:**
   - Missing `GEMINI_API_KEY` → Add to environment variables
   - TypeScript errors → Run `npm run lint` locally
   - Missing dependencies → Check `package.json`
   - Wrong build settings → Verify in Vercel project settings

3. **Local Testing:**
   ```bash
   npm run build
   npm run start
   ```

## 📞 Support

- **Vercel Docs:** https://vercel.com/docs
- **Vite Docs:** https://vitejs.dev
- **React Docs:** https://react.dev

---

**Status:** ✅ Ready for deployment!
