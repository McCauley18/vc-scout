# VC Scout - Architecture & Design

## System Overview

VC Scout is a modern, client-centric VC discovery platform with server-side enrichment. The architecture follows a separation of concerns:

```
┌─────────────────────────────────────────────────────────────┐
│                     Client (Browser)                         │
│  ┌────────────────────────────────────────────────────────┐ │
│  │  React Components                                       │ │
│  │  - Companies Search & Filters                          │ │
│  │  - Company Profile with Timeline                       │ │
│  │  - List Management                                     │ │
│  │  - Saved Searches                                      │ │
│  │  - Thesis Definition                                   │ │
│  └────────────────────────────────────────────────────────┘ │
│  ┌────────────────────────────────────────────────────────┐ │
│  │  State & Storage                                        │ │
│  │  - React Hooks (useState, useEffect)                   │ │
│  │  - localStorage Persistence                           │ │
│  │    - enrichmentCache                                   │ │
│  │    - companyLists                                      │ │
│  │    - savedSearches                                     │ │
│  │    - fundThesis                                        │ │
│  │    - notes-{companyId}                                │ │
│  └────────────────────────────────────────────────────────┘ │
│  ┌────────────────────────────────────────────────────────┐ │
│  │  Network Layer                                          │ │
│  │  - fetch() API calls                                   │ │
│  │  - POST /api/enrich                                    │ │
│  │  - Error handling & retries                            │ │
│  └────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
                           │
                    HTTPS / TLS
                           │
                           ▼
┌─────────────────────────────────────────────────────────────┐
│                   Server (Next.js)                          │
│  ┌────────────────────────────────────────────────────────┐ │
│  │  API Routes                                             │ │
│  │  - POST /api/enrich                                    │ │
│  │    - Receives: website, companyName                    │ │
│  │    - Returns: enriched company data                    │ │
│  └────────────────────────────────────────────────────────┘ │
│  ┌────────────────────────────────────────────────────────┐ │
│  │  Enrichment Pipeline                                    │ │
│  │  1. Validate company exists                            │ │
│  │  2. Fetch public web pages                             │ │
│  │     - Main website                                     │ │
│  │     - /about page                                      │ │
│  │     - /blog page                                       │ │
│  │  3. Extract text content                               │ │
│  │  4. Parse signals (hiring, product, blog, API, etc)   │ │
│  │  5. Generate keywords                                  │ │
│  │  6. Compile sources list with URLs & timestamps        │ │
│  │  7. Cache result                                       │ │
│  │  8. Return enriched data                               │ │
│  └────────────────────────────────────────────────────────┘ │
│  ┌────────────────────────────────────────────────────────┐ │
│  │  Data                                                   │ │
│  │  - Mock companies (10 seed records)                    │ │
│  │  - Mock signals (activity timeline)                    │ │
│  │  - Server-side caching (optional)                      │ │
│  └────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
                           │
                           ▼
                  ┌────────────────┐
                  │   Public Web   │
                  │ (Company Sites)│
                  └────────────────┘
```

## Data Models

### Company
```typescript
interface Company {
  id: string;
  name: string;
  tagline: string;
  website: string;
  sector: string;
  stage: 'seed' | 'series-a' | 'series-b' | 'series-c' | 'growth' | 'public';
  yearFounded: number;
  headcount: string;
  location: string;
  description: string;
  founders: string[];
  lastRound?: { amount: string; date: string };
}
```

### Enriched Company
```typescript
interface EnrichedCompany extends Company {
  enrichment?: {
    summary: string;              // 1-2 sentence overview
    whatTheyDo: string[];         // 3-6 bullet points
    keywords: string[];           // 5-10 extracted keywords
    signals: string[];            // 2-4 derived signals
    sources: string[];            // URLs scraped
    timestamp: string;            // ISO timestamp
  };
}
```

### Company List
```typescript
interface CompanyList {
  id: string;
  name: string;
  description: string;
  companies: string[];            // Array of company IDs
  createdAt: string;
  tags: string[];
}
```

### Saved Search
```typescript
interface SavedSearch {
  id: string;
  name: string;
  filters: {
    keywords?: string;
    sector?: string;
    stage?: string;
    location?: string;
  };
  createdAt: string;
  lastRun: string;
  resultCount: number;
}
```

### Fund Thesis
```typescript
interface ThesisItem {
  id: string;
  title: string;                  // e.g., "AI Infrastructure"
  description: string;            // Details on focus area
  weight: number;                 // Priority 1-10
}
```

## File Structure

```
vc-scout/
├── app/
│   ├── layout.tsx              # Root layout with Sidebar
│   ├── page.tsx                # Landing page
│   ├── globals.css             # Global TailwindCSS
│   ├── companies/
│   │   ├── page.tsx            # Search + filters + table
│   │   └── [id]/
│   │       └── page.tsx        # Company profile + enrichment
│   ├── lists/
│   │   └── page.tsx            # List management
│   ├── saved-searches/
│   │   └── page.tsx            # Saved search management
│   ├── thesis/
│   │   └── page.tsx            # Thesis builder
│   └── api/
│       └── enrich/
│           └── route.ts        # Enrichment API endpoint
├── components/
│   ├── Sidebar.tsx             # Navigation sidebar
│   └── SearchBar.tsx           # Reusable search input
├── lib/
│   ├── types.ts                # TypeScript definitions
│   └── mockData.ts             # 10 seed companies
├── public/                      # Static assets
├── .env.example                # Environment variable template
├── .gitignore
├── README.md                   # Main documentation
├── DEPLOYMENT.md               # Deployment guide
├── ARCHITECTURE.md             # This file
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── postcss.config.js
└── next.config.js
```

## Page Routes & Features

### 1. Home Page (`/`)
- Landing page with feature highlights
- Quick navigation to Companies and Lists
- Stats about the platform

### 2. Companies Page (`/companies`)
**Search & Discovery**
- Full-text search across company database
- Faceted filtering by:
  - Sector (AI/ML, DevTools, Fintech, etc.)
  - Stage (Seed, Series A-C, Growth, Public)
  - Location (text search)
  - Headcount (exact match)
- Sortable columns (Name, Founded, Stage)
- Pagination (10 items per page)
- Results count

### 3. Company Profile (`/companies/[id]`)
**Viewing**
- Company overview (description, founders, location)
- Last funding round details
- Recent signals timeline
- Associated lists

**Enrichment**
- Click "✨ Enrich Profile" button
- API call to `/api/enrich`
- Display enrichment results:
  - AI-generated summary
  - What they do (bullets)
  - Keywords tag cloud
  - Derived signals (hiring, blog, API, etc.)
  - Source URLs with timestamps
- Results cached in localStorage

**Organization**
- Save to custom lists
- Add/edit personal notes
- Create lists on-the-fly from profile

### 4. Lists Page (`/lists`)
**Management**
- Create new lists
- View all lists with company counts
- Delete lists
- Expand list to see members
- Remove companies from lists

**Export**
- Export as CSV (name, sector, stage, website, founders, location)
- Export as JSON (structured data)
- Download files to local machine

### 5. Saved Searches Page (`/saved-searches`)
**Create**
- Save search with name
- Optional filter combination:
  - Keywords
  - Sector
  - Stage
  - Location
- Auto-calculate result count on save

**Manage**
- Re-run search (updates result count)
- View results directly
- Delete saved searches
- Shows last run date

### 6. Thesis Page (`/thesis`)
**Define**
- Add focus areas (e.g., "AI Infrastructure")
- Set priority weight (1-10) for each area
- Add description for each area
- Delete thesis items
- Visual weight display

**Purpose**
- Guide company discovery
- Help with list organization
- Personal fund strategy documentation

## Enrichment Flow (Detailed)

```
User clicks "✨ Enrich Profile"
        │
        ▼
POST /api/enrich { website, companyName }
        │
        ▼
[Server] Validate company exists
        │
        ├─ If not found → Return 404
        └─ If found → Continue
        │
        ▼
[Server] fetchCompanyInfo(website)
        │
        ├─ Fetch main website → Extract text
        ├─ Fetch /about page → Extract text
        └─ Fetch /blog page → Check exists
        │
        ▼
[Server] extractFromText(content)
        │
        ├─ Find keywords (AI, ML, data, cloud, etc.)
        ├─ Detect hiring (careers, jobs, hiring)
        ├─ Detect activity (blog, news, press)
        ├─ Detect tech (API, documentation, GitHub)
        └─ Detect security (SOC, compliance, privacy)
        │
        ▼
[Server] generateEnrichment()
        │
        ├─ Create summary (1-2 sentences)
        ├─ Generate "what they do" (3-6 bullets)
        ├─ Compile keywords (5-10 tags)
        ├─ List signals (2-4 bullet points)
        ├─ Record sources (exact URLs)
        └─ Timestamp (ISO format)
        │
        ▼
Return enriched company + enrichment object
        │
        ▼
[Client] Cache in localStorage['enrichmentCache']
        │
        ▼
[Client] Display enrichment in profile
        │
        ▼
User sees: Summary, bullets, keywords, signals, sources
```

## State Management

### Client-Side State (React Hooks)

Each page manages its own state locally:

```typescript
// Companies page
const [searchQuery, setSearchQuery] = useState('');
const [filters, setFilters] = useState({...});
const [sortBy, setSortBy] = useState('name');
const [page, setPage] = useState(1);

// Company profile
const [company, setCompany] = useState<EnrichedCompany | null>(null);
const [enriching, setEnriching] = useState(false);
const [notes, setNotes] = useState('');
const [selectedLists, setSelectedLists] = useState<string[]>([]);

// Lists page
const [lists, setLists] = useState<CompanyList[]>([]);

// Saved searches
const [searches, setSearches] = useState<SavedSearch[]>([]);
```

### Persistent Storage (localStorage)

```javascript
// Enrichment cache
localStorage.enrichmentCache = {
  "1": { ...companyData, enrichment: {...} },
  "2": { ...companyData, enrichment: {...} },
}

// Lists
localStorage.companyLists = [
  { id, name, companies: [...], createdAt, tags },
  { id, name, companies: [...], createdAt, tags },
]

// Saved searches
localStorage.savedSearches = [
  { id, name, filters: {...}, createdAt, lastRun, resultCount },
]

// Thesis
localStorage.fundThesis = [
  { id, title, description, weight },
]

// Notes (per company)
localStorage['notes-1'] = "My notes about this company..."
```

## Performance Considerations

### Frontend
- **Lazy loading**: Lists and company tables use pagination
- **Memoization**: useMemo for filtered/sorted results
- **Client-side search**: Full-text search without API calls
- **localStorage caching**: Enrichment results persist

### Backend
- **Timeouts**: 5-second timeout per fetch
- **Error handling**: Graceful fallbacks if pages don't load
- **Single API route**: Concentrated enrichment logic
- **No database**: Mock data stored in memory

### Optimization Opportunities (Future)
- Add Next.js Image component for company logos
- Implement React.memo for table rows
- Add debouncing to search input
- Use Service Workers for offline support
- Add database (Firebase, Supabase, PostgreSQL)
- Implement real caching layer (Redis)

## Security Considerations

✅ **What's Secure**
- API keys stored server-side only
- No sensitive data in localStorage
- HTTPS enforced in production (Vercel/Netlify)
- Public data sources only (no login required)
- CSRF protection via Next.js defaults

⚠️ **What Could Be Improved (Enterprise)**
- User authentication
- Role-based access control (RBAC)
- Audit logging
- Data encryption at rest
- Rate limiting per user
- Input validation & sanitization

## Database Migration Path

When moving beyond MVP (with user accounts, shared workspaces):

### Option 1: Firebase
```
Firestore Collections:
- users/{userId}
  - workspaces
- workspaces/{workspaceId}
  - members
  - companies
  - lists
  - searches
  - notes
  - enrichments (cache)
```

### Option 2: PostgreSQL + Supabase
```
Tables:
- users
- workspaces
- workspace_members
- companies
- company_enrichments
- lists
- list_companies
- saved_searches
- notes
- thesis_items
```

## API Extension Points

### Current API
```
POST /api/enrich
  Input: { website, companyName }
  Output: { company, enrichment }
```

### Future APIs (Stretch Goals)
```
GET /api/companies?sector=AI&stage=series-a
POST /api/lists
PUT /api/lists/{id}
DELETE /api/lists/{id}
GET /api/signals?companyId={id}
POST /api/webhooks/news (for real-time updates)
GET /api/search/semantic?query=similar_companies
```

## Testing Strategy

### Unit Tests (Jest)
- sortBy logic
- filterBy logic
- extractFromText parsing
- enrichment generation

### Integration Tests
- API /enrich route
- localStorage persistence
- Component interactions

### E2E Tests (Cypress/Playwright)
- Full workflow: search → profile → enrich → list
- Export functionality
- Search persistence

## Monitoring & Analytics

### Metrics to Track
- Page load time
- Search latency
- Enrichment success rate
- Export frequency
- List creation rate

### Tools
- Vercel Analytics (built-in)
- Google Analytics (optional)
- Sentry for error tracking
- LogRocket for session replay

---

**Last Updated**: February 26, 2024  
**Version**: 1.0.0
