# Website Deployment Guide

## Quick Deploy Options

### Option 1: Netlify (Recommended - Free)
1. Go to [netlify.com](https://netlify.com)
2. Sign up with GitHub/GitLab/Bitbucket
3. Click "New site from Git" or drag & drop the `dist` folder
4. If using Git: Select your repository, build command: `npm run build`, publish directory: `dist`
5. Your site will be live at `https://your-site-name.netlify.app`

### Option 2: Vercel (Great for React - Free)
1. Go to [vercel.com](https://vercel.com)
2. Sign up with GitHub
3. Import your repository
4. Vercel will auto-detect it's a Vite project
5. Deploy automatically

### Option 3: GitHub Pages
1. Push your code to GitHub
2. Go to repository Settings → Pages
3. Select source: "Deploy from a branch"
4. Choose branch: `main` or `master`
5. Select folder: `/ (root)`
6. Your site will be at `https://username.github.io/repository-name`

## Manual Deploy (Any Web Server)
1. Run `npm run build` (already done)
2. Upload the contents of the `dist` folder to your web server
3. Ensure your server is configured for Single Page Applications (SPA)

## Custom Domain
- All platforms above support custom domains
- Point your domain's DNS to the hosting provider
- Configure SSL certificate (usually automatic)

## Performance Tips
- Your build is already optimized with Vite
- Images are properly sized
- CSS and JS are minified and compressed
- Consider adding a CDN for global performance 