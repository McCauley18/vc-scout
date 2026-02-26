# Quick Start Guide - VC Scout

Get VC Scout running in 5 minutes!

## Prerequisites

- Node.js 18+ ([Download](https://nodejs.org))
- npm, yarn, or pnpm
- Git (for cloning)
- A modern web browser

## 1. Clone & Install (1 minute)

```bash
cd ~/projects  # or your preferred directory
git clone https://github.com/YOUR_USERNAME/vc-scout.git
cd vc-scout
npm install
```

## 2. Start Development Server (1 minute)

```bash
npm run dev
```

Output:
```
  ▲ Next.js 14.2.35
  - Local:        http://localhost:3000
```

## 3. Open in Browser (30 seconds)

Go to: **http://localhost:3000**

You should see the VC Scout landing page! 🎉

## 4. Explore the App (3 minutes)

### Companies Page (`/companies`)
- Click "🏢 Explore Companies" from home
- Search for "Anthropic" or "Stripe"
- Try filters: Select sector, stage, headcount
- Click "View →" on any company

### Company Profile
- Click "✨ Enrich Profile" to fetch live data
- Watch as it extracts info from the website
- See summary, keywords, signals, and source URLs
- Add notes and save to lists

### Lists (`/lists`)
- Create a new list (e.g., "Q1 2025 AI")
- From company profile, click "📋 Add to List"
- Export as CSV or JSON

### Saved Searches (`/saved-searches`)
- Save filter combination as search
- Re-run searches anytime
- Comes in handy for monitoring

### Thesis (`/thesis`)
- Define your fund's focus areas
- Set priority weights (1-10)
- Guide your discovery process

## 5. Try the Mock Data

We've seeded 10 companies for testing:

| Company | Sector | Stage | Website |
|---------|--------|-------|---------|
| Anthropic | AI/ML | Series C | anthropic.com |
| Replit | Developer Tools | Series B | replit.com |
| Stripe | Fintech | Growth | stripe.com |
| Figma | Design | Growth | figma.com |
| Notion | Productivity | Growth | notion.so |
| Perplexity AI | AI/Search | Series B | perplexity.ai |
| Mercury | Developer Tools | Seed | runmercury.com |
| Together AI | AI/ML | Series A | together.ai |
| Hugging Face | AI/ML | Series C | huggingface.co |
| Retool | Developer Tools | Series B | retool.com |

## 6. Demo Enrichment

To see enrichment in action:

1. Go to Companies → **Perplexity AI** → **View**
2. Click **"✨ Enrich Profile"**
3. Wait 2-3 seconds for live web data
4. See extracted:
   - Summary (AI-generated)
   - What they do (bullet points)
   - Keywords (tags)
   - Signals (hiring, blog, etc.)
   - Source URLs with timestamps

The enrichment is fully cached in `localStorage`, so refreshing returns instant results!

## Key Features to Try

### Search
- Type "AI" → Shows AI/ML companies
- Type "Stripe" → Direct company match
- Works instantly, no API call

### Filters
- Sector: "Developer Tools"
- Stage: "Series A"
- Headcount: "100-200"
- Location: "San Francisco"

### Lists Management
- Create: "Early stage AI companies"
- Add: Click company → "📋 Add to List"
- Export: Download as CSV for Excel
- Share: Send CSV/JSON to team

### Saved Searches
- Save current filters as named search
- Re-run anytime to see new results
- Perfect for monitoring your thesis

### Data Persistence
- All data saves in browser localStorage
- **Close and reopen browser**: Data persists
- No backend database needed for MVP

## Troubleshooting

### Port 3000 Already in Use

```bash
# Use different port
npm run dev -- -p 3001
```

Then go to: http://localhost:3001

### Node Version Error

```bash
# Check your Node version
node --version

# Must be 18 or higher
# Update from https://nodejs.org
```

### Module Not Found Error

```bash
# Reinstall dependencies
rm -rf node_modules
npm install
```

### localStorage Not Persisting

**Check**:
1. Browser isn't in Private/Incognito mode
2. Storage hasn't been cleared
3. Not in a Protected browser mode

**Solution**:
- Open Developer Tools (F12)
- Go to Application → localStorage
- Check `http://localhost:3000` exists

## Build for Production

```bash
npm run build
npm start
```

This creates optimized production bundle.

## Deploy to Production

### Option 1: Vercel (Easiest)

```bash
npm install -g vercel
vercel
# Follow prompts, auto-deploys from GitHub
```

You get a free production URL! 🚀

### Option 2: Docker

```bash
docker build -t vc-scout .
docker run -p 3000:3000 vc-scout
```

See [DEPLOYMENT.md](./DEPLOYMENT.md) for full instructions.

## Project Structure Overview

```
vc-scout/
├── app/                    # Next.js App Router
│   ├── page.tsx           # Home page
│   ├── companies/         # Search interface
│   ├── companies/[id]/    # Company profile + enrichment
│   ├── lists/             # List management
│   ├── saved-searches/    # Saved search management
│   ├── thesis/            # Thesis definition
│   └── api/enrich/        # Enrichment API (server-side)
├── components/            # React components
├── lib/                   # Utilities & types
│   ├── types.ts          # TypeScript definitions
│   └── mockData.ts       # 10 seed companies
├── README.md             # Full documentation
├── DEPLOYMENT.md         # Deployment guide
└── ARCHITECTURE.md       # Technical deep-dive
```

## Next Steps

1. ✅ **You're running locally** - VC Scout works!
2. 📚 **Read [README.md](./README.md)** - Full feature docs
3. 🏗️ **Explore [ARCHITECTURE.md](./ARCHITECTURE.md)** - How it's built
4. 🚀 **Deploy** - Push to GitHub then Vercel
5. 🔧 **Customize** - Modify colors, add more companies, extend enrichment

## Common Customizations

### Change Brand Colors

Edit `tailwind.config.ts`:
```typescript
theme: {
  extend: {
    colors: {
      'brand': '#YOUR_COLOR_HERE',
      'brand-light': '#YOUR_LIGHT_COLOR',
      'brand-dark': '#YOUR_DARK_COLOR',
    },
  },
}
```

### Add More Mock Companies

Edit `lib/mockData.ts`:
```typescript
export const mockCompanies: Company[] = [
  // ... existing companies
  {
    id: '11',
    name: 'Your Company',
    tagline: 'Your tagline',
    website: 'https://your-company.com',
    // ... rest of fields
  },
];
```

### Change App Title

Edit `app/layout.tsx`:
```typescript
export const metadata: Metadata = {
  title: 'Your Custom Title',
  description: 'Your custom description',
};
```

## Learning Resources

- **Next.js**: https://nextjs.org/docs
- **React Hooks**: https://react.dev/reference/react/hooks
- **TailwindCSS**: https://tailwindcss.com/docs
- **TypeScript**: https://www.typescriptlang.org/docs

## Support

- 📖 Check [README.md](./README.md) for full docs
- 🏗️ Check [ARCHITECTURE.md](./ARCHITECTURE.md) for technical details
- 📦 Check [DEPLOYMENT.md](./DEPLOYMENT.md) for deployment help
- 🐛 Open a GitHub issue for bugs

## What's Included (MVP Features)

✅ Search & filter companies  
✅ Full-text search  
✅ Sortable results with pagination  
✅ Company profile with founder/funding info  
✅ Live enrichment from public websites  
✅ AI signal detection (hiring, blogs, APIs)  
✅ Custom lists with export (CSV/JSON)  
✅ Saved searches  
✅ Investment thesis builder  
✅ Personal notes per company  
✅ localStorage persistence  
✅ Mobile responsive design  
✅ Server-side API (no exposed keys)  
✅ Production-ready build  

## What's Future / Stretch

⏳ Multi-user workspaces  
⏳ Real database (PostgreSQL, Firestore)  
⏳ User authentication  
⏳ CRM integrations (Salesforce, HubSpot)  
⏳ Real-time signals (news, funding alerts)  
⏳ Advanced LLM-based scoring  
⏳ Vector similarity search  
⏳ Slack notifications  

---

**Congrats! You're now running VC Scout locally. 🎉**

For next steps:
1. Explore the app for 5 minutes
2. Read the [README.md](./README.md)
3. Deploy to Vercel using [DEPLOYMENT.md](./DEPLOYMENT.md)
4. Share your live app with your team!

Happy scouting! 🚀
