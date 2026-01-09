# Deployment Guide

This guide walks you through deploying the Briefbusiness presentation to GitHub and Vercel.

## Prerequisites

- GitHub account ([github.com](https://github.com))
- Vercel account ([vercel.com](https://vercel.com)) — free tier available
- Git installed locally
- Project files ready to deploy

## Step 1: Initialize Git Repository

If you haven't already, initialize a Git repository in your project:

```bash
cd briefbiz_presentation
git init
git add .
git commit -m "Initial commit: Briefbusiness premium presentation"
```

## Step 2: Create GitHub Repository

1. Go to [github.com/new](https://github.com/new)
2. Enter repository name: `briefbiz_presentation`
3. Add description: "Premium animated presentation for Briefbusiness by Elena Aizatulina"
4. Choose visibility: **Public** (recommended for portfolio) or **Private**
5. Click "Create repository"

## Step 3: Push to GitHub

Copy the commands from GitHub and run them in your terminal:

```bash
git remote add origin https://github.com/YOUR_USERNAME/briefbiz_presentation.git
git branch -M main
git push -u origin main
```

Replace `YOUR_USERNAME` with your actual GitHub username.

## Step 4: Deploy to Vercel

### Option A: Automatic Deployment (Recommended)

1. Go to [vercel.com/new](https://vercel.com/new)
2. Click "Import Git Repository"
3. Paste your GitHub repository URL or select it from the list
4. Vercel will auto-detect the Vite configuration
5. Click "Deploy"

Your site will be live in 1-2 minutes at: `https://briefbiz-presentation.vercel.app`

### Option B: Manual Deployment

1. Install Vercel CLI:
   ```bash
   npm i -g vercel
   ```

2. Deploy from project directory:
   ```bash
   vercel
   ```

3. Follow the prompts to link your Vercel account and project

## Step 5: Custom Domain (Optional)

### Add Domain to Vercel

1. In Vercel Dashboard, go to your project
2. Click "Settings" → "Domains"
3. Enter your domain name
4. Follow DNS configuration instructions
5. Update your domain registrar's DNS records

### Common Registrars

- **Namecheap**: Update DNS in Domain → Nameservers
- **GoDaddy**: Update DNS in DNS Management
- **Google Domains**: Update Custom Records
- **Cloudflare**: Add CNAME record pointing to Vercel

DNS changes typically take 24-48 hours to propagate.

## Step 6: Enable Auto-Deploy

Your Vercel project is now connected to GitHub. Every push to the `main` branch automatically triggers a new deployment.

To disable auto-deploy:
1. Go to Vercel Dashboard → Project Settings
2. Click "Git" section
3. Toggle "Deploy on Push" to off

## Step 7: Environment Variables (If Needed)

If you add environment variables later:

1. In Vercel Dashboard, go to Settings → Environment Variables
2. Add your variables
3. Redeploy: `git push` or click "Redeploy" in Vercel

## Updating Your Site

After deployment, to make updates:

```bash
# Make changes to your code
# ...

# Commit and push
git add .
git commit -m "Update: [describe changes]"
git push origin main
```

Vercel automatically rebuilds and deploys within seconds.

## Troubleshooting

### Build Fails on Vercel

Check the build logs in Vercel Dashboard:
1. Click your project
2. Click "Deployments"
3. Click the failed deployment
4. Check "Build Logs" for errors

Common issues:
- Missing dependencies: Run `pnpm install` locally and commit `pnpm-lock.yaml`
- Node version mismatch: Set Node version in Vercel Settings
- Environment variables missing: Add to Vercel Settings

### Site Shows Old Content

1. Hard refresh: `Ctrl+Shift+R` (Windows) or `Cmd+Shift+R` (Mac)
2. Clear browser cache
3. Check Vercel deployment status (should show "Ready")

### Images Not Loading

Ensure images are in `client/public/images/` and referenced correctly:
```tsx
<img src="/images/image-name.png" alt="description" />
```

## Performance Tips

### Optimize Images

Images are already optimized, but you can further compress:

```bash
# Install ImageOptim or similar tool
# Compress images before committing
```

### Monitor Performance

1. Use Vercel Analytics (free tier available)
2. Check Lighthouse scores: `pnpm build && pnpm preview`
3. Monitor Core Web Vitals in Vercel Dashboard

### Cache Strategy

Vercel automatically caches:
- Static assets (images, CSS, JS) — 365 days
- HTML files — 60 seconds

## Rollback to Previous Version

If something goes wrong:

1. In Vercel Dashboard, go to Deployments
2. Find the working deployment
3. Click the three dots menu
4. Select "Promote to Production"

Or revert in Git:
```bash
git revert HEAD
git push origin main
```

## Additional Resources

- [Vercel Documentation](https://vercel.com/docs)
- [Vite Deployment Guide](https://vitejs.dev/guide/static-deploy.html)
- [GitHub Pages Alternative](https://pages.github.com/)
- [Netlify Alternative](https://netlify.com/)

## Support

For deployment issues:
- Check Vercel logs in Dashboard
- Review GitHub Actions (if using)
- Check browser console for client-side errors
- Verify environment variables are set

---

**Your site is now live and ready to share!** 🚀
