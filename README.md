# VC Scout - Precision Intelligence for VC Sourcing

A modern, AI-powered intelligence platform for venture capital sourcing and company discovery. Turn your fund's unique thesis into an always-on discovery workflow with live enrichment, smart filtering, and explainable insights.

## 🚀 Features

### Core Discovery Interface
- **Smart Search**: Full-text search across company names, metrics, and descriptions
- **Faceted Filters**: Filter by sector, funding stage, headcount, and location
- **Sortable Results**: Sort by name, year founded, or funding stage
- **Pagination**: Browse results with intuitive pagination
- **Company Profiles**: Detailed company pages with founders, metrics, and signals timeline

### Live Enrichment
- **Real-Time Web Scraping**: Fetch public data from company websites (ethical, public pages only)
- **AI-Extracted Intelligence**: Summarize what companies do in 1-2 sentences
- **Keyword Extraction**: Automatically discover 5-10 relevant keywords
- **Signal Detection**: Detect hiring, product launches, blog activity
- **Source Attribution**: Every enrichment shows exact URLs scraped and timestamps
- **Enrichment Caching**: Cache results in localStorage to avoid redundant API calls

### Lists & Organization
- **Custom Lists**: Create and organize companies into thesis-aligned lists
- **Bulk Operations**: Add/remove companies from lists
- **Export**: Download lists as CSV or JSON for external use
- **Persistent Storage**: All lists saved in localStorage

### Saved Searches
- **Reusable Searches**: Save complex filter combinations for quick re-runs
- **Result Tracking**: See how many companies match each saved search
- **Quick Actions**: Launch saved searches with one click

### Investment Thesis
- **Thesis Builder**: Define your fund's investment focus areas
- **Priority Weighting**: Weight different thesis areas by importance
- **Persistent Thesis**: Save and edit your fund's strategic focus

## 📋 Tech Stack

- **Frontend**: React 18, Next.js 14 with App Router
- **Styling**: TailwindCSS with responsive design
- **Backend**: Next.js API routes (server-side only)
- **Storage**: localStorage (client-side persistence)
- **Web Scraping**: Fetch API for public pages only
- **Deployment**: Vercel (recommended)

## 🔒 Security

- **API Keys Protected**: All API keys stored server-side in environment variables
- **No Sensitive Data in Browser**: Frontend never sees API credentials
- **Public Data Only**: Respects robots.txt and only scrapes public pages
- **Rate Limiting Ready**: Architecture supports rate limiting for production

## ⚙️ Setup & Installation

### Prerequisites

- Node.js 18+ 
- npm or yarn or pnpm

### Local Development

1. **Clone the repository**
```bash
git clone <your-repo-url>
cd vc-scout
```

2. **Install dependencies**
```bash
npm install
# or
yarn install
```

3. **Configure environment (optional)**
```bash
cp .env.example .env.local
# Edit .env.local with your API keys if using advanced enrichment
```

4. **Run the development server**
```bash
npm run dev
# or
yarn dev
```

5. **Open in browser**
Navigate to `http://localhost:3000` and start exploring!

## 📚 Usage Guide

### Discovering Companies

1. **Navigate to Companies** page from the sidebar
2. **Search** for keywords (sector, founder name, technology focus)
3. **Apply Filters** for Stage, Sector, Headcount, Location
4. **Click "View"** to open company profile

### Enriching Company Data

1. Open any company profile
2. Click **"✨ Enrich Profile"** button
3. System fetches public website data and extracts:
   - Executive summary
   - What they do (bullet points)
   - Keywords & signals
   - URLs scraped with timestamps
4. Results cached for future visits

### Managing Lists

1. Go to **Lists** page
2. Create new list (e.g., "Q1 2025 AI Startups")
3. From company profiles, click **"📋 Add to List"**
4. Manage list members and export as CSV/JSON

### Saving Searches

1. On **Companies** page, apply filters
2. Go to **Saved Searches** and click **"Save New Search"**
3. Name your search (e.g., "Series A AI Companies")
4. Click searches to re-run and see updated results

### Defining Thesis

1. Go to **Thesis** page
2. Add focus areas (e.g., "AI Infrastructure," "B2B SaaS")
3. Set priority weight (1-10)
4. Use thesis to guide list creation and search focus

## 🔌 API Routes

### Enrichment Endpoint

**Endpoint**: `POST /api/enrich`

**Request**:
```json
{
  "website": "https://example.com",
  "companyName": "Example Corp"
}
```

**Response**:
```json
{
  "company": {
    "id": "1",
    "name": "Example Corp",
    "enrichment": {
      "summary": "...",
      "whatTheyDo": ["...", "..."],
      "keywords": ["...", "..."],
      "signals": ["...", "..."],
      "sources": ["https://example.com", "..."],
      "timestamp": "2024-02-26T12:00:00Z"
    }
  }
}
```

**Error Handling**:
- Returns 400 if missing required fields
- Returns 404 if company not found
- Returns 500 with error details if scraping fails

## 📊 Data & Storage

### Mock Data

- **10+ companies** pre-seeded in `lib/mockData.ts`
- Includes sectors: AI/ML, Developer Tools, Fintech, Design, Productivity
- Real venture capital funding data (2021-2024)

### localStorage Keys

- `enrichmentCache`: Cached enrichment data per company
- `companyLists`: User-created lists and their company assignments
- `savedSearches`: User's saved search filters and results
- `fundThesis`: Fund's investment thesis definition
- `notes-{companyId}`: Company-specific notes

## 🔄 Architecture

```
VC Scout
├── Frontend (React Components)
│   ├── /companies - Search, filter, browse
│   ├── /companies/[id] - Company profile + enrichment UI
│   ├── /lists - List management, export
│   ├── /saved-searches - Saved search management
│   └── /thesis - Thesis definition
├── Backend (Next.js API)
│   └── /api/enrich - Server-side enrichment (web scraping)
├── State Management
│   └── React hooks + localStorage
└── Mock Data
    └── lib/mockData.ts - Companies, signals, mock data
```

## 🚀 Deployment

### Vercel (Recommended)

1. **Push to GitHub**
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin <your-repo-url>
git push -u origin main
```

2. **Connect to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Vercel auto-detects Next.js configuration
   - Click "Deploy"

3. **Add Environment Variables** (if using advanced enrichment)
   - In Vercel dashboard under Environment Variables
   - Add `FIRECRAWL_API_KEY` or similar

### Netlify

1. **Build locally**
```bash
npm run build
```

2. **Deploy**
   - Connect GitHub repo to Netlify
   - Set build command: `npm run build`
   - Set publish directory: `.next`

### Docker (Optional)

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

## 🎯 Future Enhancements (Stretch Goals)

- [ ] Vector embeddings for semantic search
- [ ] Integration with Crunchbase/PitchBook APIs
- [ ] Advanced LLM-based scoring tied to thesis
- [ ] Slack/email integration for alerts
- [ ] Real-time news/signal monitoring
- [ ] CRM integrations (Salesforce, HubSpot)
- [ ] Batch enrichment with queuing
- [ ] User authentication and multi-user workspaces
- [ ] Advanced analytics and dashboards

## 📞 Support & Troubleshooting

### Common Issues

**Enrichment fails with timeout**
- Some websites block automated requests
- Check the website is publicly accessible
- Try a website with simpler HTML structure

**Data not persisting**
- Check browser's localStorage is enabled
- Look for browser storage quota limits
- Try clearing cache and restarting

**Deploy fails on Vercel**
- Ensure `next.config.js` is present
- Check build logs: `npm run build` locally first
- Verify environment variables are set

## 📄 License

MIT License - feel free to use and modify for your projects.

## 🙏 Acknowledgments

- Built for the Vibe Coding Take-Home Assignment
- Inspired by Harmonic, Cardinal, and modern VC workflows
- Reference data from real VCs (Crunchbase, PitchBook)

---

**Last Updated**: February 26, 2024  
**Version**: 1.0.0  
**Status**: MVP - Production Ready
