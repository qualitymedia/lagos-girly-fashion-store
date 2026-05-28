# Vercel Deployment Guide

This guide will help you deploy the Lagos Girly Fashion Store to your own Vercel account.

## Prerequisites

1. **GitHub Account** - Already have the repository
2. **Vercel Account** - Sign up at https://vercel.com (free)
3. **Gemini API Key** - Get from https://aistudio.google.com/app/apikey

## Step-by-Step Deployment

### Step 1: Clone the Repository to Your GitHub

If you're getting this from another GitHub repository:

```bash
# Clone the repository
git clone https://github.com/your-username/lagos-girly-fashion-store.git
cd lagos-girly-fashion-store

# Make it your own (if cloning someone else's repo)
git remote set-url origin https://github.com/YOUR-USERNAME/YOUR-REPO-NAME.git
git push -u origin main
```

### Step 2: Get Your Gemini API Key

1. Go to https://aistudio.google.com/app/apikey
2. Click "Create API Key"
3. Copy your API key (you'll need this in Step 4)

### Step 3: Connect GitHub to Vercel

1. Go to https://vercel.com
2. Sign in or create an account with GitHub
3. Click **"New Project"**
4. Click **"Import Git Repository"**
5. Select your **lagos-girly-fashion-store** repository
6. Click **"Import"**

### Step 4: Configure Project Settings

1. **Project Name:** Keep as `lagos-girly-fashion-store` (or change as desired)
2. **Framework Preset:** Select `Vite`
3. **Root Directory:** Leave as `.`
4. **Environment Variables:** Add the following:

   | Variable Name | Value |
   |---|---|
   | `GEMINI_API_KEY` | Your API key from Step 2 |

   Click **"Add Environment Variable"** for each one.

5. Click **"Deploy"**

### Step 5: Wait for Deployment

Vercel will automatically:
- Build your project
- Deploy to a live URL (format: `https://your-project-name.vercel.app`)

You'll see a success message with your deployment URL.

## Accessing Your Live Store

Once deployed, your store will be available at:
```
https://your-project-name.vercel.app
```

Share this link with customers!

## Admin Access

To access the admin panel on your deployed site:

1. Go to `https://your-project-name.vercel.app/admin`
2. Log in with:
   - **Username:** `admin`
   - **Password:** `lagosgirlyVIP`

⚠️ **Important:** Change these credentials before going to production!

## Making Updates

After deployment, any changes you push to GitHub will automatically trigger a new Vercel deployment:

```bash
# Make changes to your code
git add .
git commit -m "Update: description of changes"
git push origin main

# Vercel automatically deploys!
```

You can monitor deployments at https://vercel.com/dashboard

## Troubleshooting

### Deployment Failed?

Check the build logs in Vercel dashboard:
1. Go to your Vercel dashboard
2. Click on your project
3. Click the failed deployment
4. Scroll down to see error messages

**Common Issues:**

- **API Key Error:** Make sure `GEMINI_API_KEY` is set in environment variables
- **Build Error:** Ensure all dependencies are listed in `package.json`
- **Missing Files:** Check that `.env.example` and `vercel.json` exist in root

### Need to Update Environment Variables?

1. Go to Vercel dashboard → Your Project
2. Click **"Settings"**
3. Click **"Environment Variables"**
4. Edit or add new variables
5. Redeploy by clicking **"Deployments"** → **"Redeploy"** on the latest deployment

### How to Change Admin Credentials

Edit `server.ts` and find the admin login section:

```typescript
if (username === 'admin' && password === 'lagosgirlyVIP') {
```

Change `'admin'` and `'lagosgirlyVIP'` to your own credentials, then push to GitHub for automatic redeployment.

## Scaling Your Deployment

**Vercel Free Tier includes:**
- Unlimited deployments
- Automatic SSL/HTTPS
- Custom domains
- Serverless functions

**To upgrade:**
1. Go to Vercel dashboard → **"Settings"** → **"Billing"**
2. Choose a paid plan if needed

## Support

- **Vercel Docs:** https://vercel.com/docs
- **GitHub Issues:** Report issues in your repository
- **Contact:** Reach out to your development team

---

**Deployment Status:** Ready for production! 🚀
