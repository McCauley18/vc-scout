# Deployment Guide - VC Scout

## Option 1: Deploy to Vercel (Recommended)

Vercel is the official Next.js hosting platform and provides the best experience for Next.js applications.

### Quick Start (Automatic from GitHub)

1. **Push code to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: VC Scout application"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/vc-scout.git
   git push -u origin main
   ```

2. **Connect to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Select "Import Git Repository"
   - Paste your GitHub repo URL
   - Click "Import"

3. **Configure Settings**
   - Framework: Next.js (auto-detected)
   - Build Command: `npm run build` (default)
   - Output Directory: `.next` (default)
   - Environment Variables: Add if using Firecrawl or other APIs

4. **Deploy**
   - Click "Deploy"
   - Wait for build completion
   - Get your live URL

### Manual Deployment via CLI

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Deploy**
   ```bash
   cd vc-scout
   vercel
   ```

3. **Follow prompts**
   - Confirm configuration
   - Add environment variables if needed
   - Deploy

## Option 2: Deploy to Netlify

Netlify can also host Next.js applications, though it requires some configuration.

1. **Build the application**
   ```bash
   npm run build
   ```

2. **Connect to Netlify**
   - Go to [netlify.com](https://netlify.com)
   - Click "New site from Git"
   - Connect your GitHub account
   - Select the repository
   - Set build command: `npm run build`
   - Set publish directory: `.next`
   - Click "Deploy site"

**Note**: For **static export**, modify `next.config.js`:
```javascript
const nextConfig = {
  output: 'export', // Enable static export
  reactStrictMode: true,
  images: {
    unoptimized: true,
  },
};
```

Then run: `npm run build`

## Option 3: Docker + Cloud Run / AWS / DigitalOcean

### Local Docker Build

1. **Create Dockerfile** (already provided in README)
   ```dockerfile
   FROM node:18-alpine
   WORKDIR /app
   COPY package*.json ./
   RUN npm install
   COPY . .
   RUN npm run build
   EXPOSE 3000
   CMD ["npm", "start"]
   ```

2. **Build image**
   ```bash
   docker build -t vc-scout:latest .
   ```

3. **Test locally**
   ```bash
   docker run -p 3000:3000 vc-scout:latest
   ```

### Deploy to Google Cloud Run

1. **Configure Cloud SDK**
   ```bash
   gcloud auth login
   gcloud config set project YOUR_PROJECT_ID
   ```

2. **Push to Container Registry**
   ```bash
   gcloud builds submit --tag gcr.io/YOUR_PROJECT_ID/vc-scout
   ```

3. **Deploy to Cloud Run**
   ```bash
   gcloud run deploy vc-scout \
     --image gcr.io/YOUR_PROJECT_ID/vc-scout \
     --platform managed \
     --region us-central1 \
     --allow-unauthenticated
   ```

### Deploy to AWS - ECS Fargate

1. **Push to ECR**
   ```bash
   aws ecr get-login-password --region us-east-1 | docker login --username AWS --password-stdin ACCOUNT_ID.dkr.ecr.us-east-1.amazonaws.com
   docker tag vc-scout:latest ACCOUNT_ID.dkr.ecr.us-east-1.amazonaws.com/vc-scout:latest
   docker push ACCOUNT_ID.dkr.ecr.us-east-1.amazonaws.com/vc-scout:latest
   ```

2. **Create ECS Task & Service** via AWS Console

## Environment Variables for Deployment

Create a `.env.local` file locally (**never commit this**):

```bash
# For Firecrawl integration (optional)
FIRECRAWL_API_KEY=your_key_here

# For Anthropic Claude integration (optional)
ANTHROPIC_API_KEY=your_key_here

# API Configuration
NEXT_PUBLIC_API_URL=https://your-domain.com
```

Set these in your deployment platform:
- **Vercel**: Project Settings → Environment Variables
- **Netlify**: Site Settings → Build & Deploy → Environment
- **Docker**: Use `-e` flag or docker-compose env_file

## Post-Deployment Checklist

- [ ] Application loads without errors
- [ ] Companies page displays all companies
- [ ] Search and filters work correctly
- [ ] Can create and save lists
- [ ] Can create and save searches
- [ ] Enrichment button works (without API key, uses public fetching)
- [ ] localStorage persistence works across sessions
- [ ] Export functionality downloads CSV/JSON files
- [ ] Mobile responsive design works

## Troubleshooting Deployment

### Build Fails on Vercel

**Error**: "Build failed"

**Solutions**:
- Check logs: Vercel dashboard → Deployments → Details
- Run `npm run build` locally to reproduce
- Check for TypeScript errors: `npx tsc --noEmit`
- Clear build cache: Vercel dashboard → Project Settings → Override Build Cache

### Enrichment API Returns 500 Error

**Possible causes**:
- Website is blocking requests (check User-Agent)
- Network timeout (some sites slow to respond)
- Invalid URL format

**Solutions**:
- Try simpler websites first
- Check the API route logs
- Add more robust error handling

### localStorage Not Working

**Problem**: Data is lost on page refresh

**Causes**:
- Browser's localStorage is disabled
- Private/Incognito mode
- Storage quota exceeded

**Solutions**:
- Use browser's localStorage in Development Tools
- Clear cache and cookies
- Test in normal browsing mode

## Production Best Practices

1. **Environment Variables**
   - Never commit `.env.local`
   - Use deployment platform's secure variable storage
   - Rotate API keys regularly

2. **Security**
   - Enable HTTPS (Vercel/Netlify do this automatically)
   - Add content security headers (see next.config.js)
   - Validate and sanitize all inputs

3. **Performance**
   - Monitor Core Web Vitals (Vercel Analytics)
   - Use browser caching for static assets
   - Consider CDN for images

4. **Monitoring**
   - Set up error tracking (Sentry, LogRocket)
   - Monitor API response times
   - Set up alerts for failures

## Database/Backend Upgrade Path

When moving beyond MVP:

1. **Add Backend Database**
   - Options: Firebase, Supabase, MongoDB, PostgreSQL
   - Replace localStorage with API calls
   - Add user authentication

2. **Advanced Enrichment**
   - Integrate Firecrawl API
   - Use Claude API for smart extraction
   - Cache results in database

3. **Real-time Updates**
   - WebSockets for live signals
   - Webhooks for company updates
   - Background jobs for periodic enrichment

## Support & Questions

For deployment issues:
- Check Vercel docs: https://vercel.com/docs
- Next.js docs: https://nextjs.org/docs
- GitHub Issues: Open an issue in the repo

---

**Happy Deploying! 🚀**
