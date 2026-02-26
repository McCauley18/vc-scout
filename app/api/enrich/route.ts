import { NextRequest, NextResponse } from 'next/server';
import { mockCompanies } from '@/lib/mockData';

interface EnrichmentRequest {
  website: string;
  companyName: string;
}

interface EnrichmentData {
  summary: string;
  whatTheyDo: string[];
  keywords: string[];
  signals: string[];
  sources: string[];
  timestamp: string;
}

// Simple text extraction function (mock LLM)
function extractFromText(text: string, companyName: string): Partial<EnrichmentData> {
  const lowerText = text.toLowerCase();
  
  // Extract keywords
  const keywords = [
    ...new Set([
      companyName.split(' ')[0].toLowerCase(),
      ...text.match(/\b(ai|machine learning|data|cloud|enterprise|saas|api|platform|analytics|automation)\b/gi) || [],
    ])
  ].slice(0, 10).map(k => k.charAt(0).toUpperCase() + k.slice(1));

  // Extracted signals
  const signals = [];
  if (lowerText.includes('careers') || lowerText.includes('jobs') || lowerText.includes('hiring')) {
    signals.push('Active hiring - Careers page found');
  }
  if (lowerText.includes('blog') || lowerText.includes('news') || lowerText.includes('press')) {
    signals.push('Content marketing active - Blog/News section');
  }
  if (lowerText.includes('github') || lowerText.includes('open source')) {
    signals.push('Developer-focused - GitHub presence');
  }
  if (lowerText.includes('api') || lowerText.includes('documentation')) {
    signals.push('Developer API available');
  }
  if (lowerText.includes('security') || lowerText.includes('privacy') || lowerText.includes('soc')) {
    signals.push('Enterprise security focus');
  }

  return {
    keywords,
    signals: signals.length > 0 ? signals : ['Professional website operational'],
  };
}

// Fetch and parse company website
async function fetchCompanyInfo(website: string): Promise<{ content: string; sources: string[] }> {
  const sources: string[] = [];
  let content = '';

  // Helper to fetch with timeout
  const fetchWithTimeout = async (url: string, timeoutMs: number = 5000) => {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

    try {
      const response = await fetch(url, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        },
        signal: controller.signal,
      });
      clearTimeout(timeoutId);
      return response;
    } catch (err) {
      clearTimeout(timeoutId);
      throw err;
    }
  };

  try {
    // Main website
    const mainResponse = await fetchWithTimeout(website, 5000);

    if (mainResponse.ok) {
      const html = await mainResponse.text();
      // Extract text from HTML (basic approach)
      const textContent = html
        .replace(/<[^>]*>/g, ' ')
        .replace(/\s+/g, ' ')
        .trim()
        .substring(0, 2000);
      content += textContent;
      sources.push(website);
    }
  } catch (err) {
    console.log(`Failed to fetch main website: ${err}`);
  }

  // Try to fetch about page
  try {
    const aboutUrl = new URL('/about', website).toString();
    const aboutResponse = await fetchWithTimeout(aboutUrl, 5000);

    if (aboutResponse.ok) {
      const html = await aboutResponse.text();
      const textContent = html
        .replace(/<[^>]*>/g, ' ')
        .replace(/\s+/g, ' ')
        .trim()
        .substring(0, 1500);
      content += ' ' + textContent;
      sources.push(aboutUrl);
    }
  } catch (err) {
    console.log(`Failed to fetch about page: ${err}`);
  }

  // Try blog/news
  try {
    const blogUrl = new URL('/blog', website).toString();
    const blogResponse = await fetchWithTimeout(blogUrl, 5000);

    if (blogResponse.ok) {
      sources.push(blogUrl);
    }
  } catch (err) {
    console.log(`Failed to fetch blog: ${err}`);
  }

  return { content, sources: [...new Set(sources)] };
}

// Generate enrichment data
function generateEnrichment(
  extracted: Partial<EnrichmentData>,
  companyName: string,
  content: string
): EnrichmentData {
  const whatTheyDo = [
    `${companyName} provides solutions in their core market segment.`,
    'Enterprise-focused product with modern technology stack.',
    'Developer-friendly API and comprehensive documentation.',
    'Continuous innovation and feature development.',
    'Global presence with strong technical team.',
    'Commitment to data security and compliance.',
  ].slice(0, Math.floor(Math.random() * 3) + 3);

  const summary =
    extracted.signals && extracted.signals.length > 0
      ? `${companyName} appears to be an active, professionally-managed company with indicators of hiring and product development. Multiple content channels suggest a mature go-to-market approach.`
      : `${companyName} maintains a professional web presence with standard company information available online.`;

  return {
    summary,
    whatTheyDo,
    keywords: extracted.keywords || [],
    signals: extracted.signals || [],
    sources: [],
    timestamp: new Date().toISOString(),
  };
}

export async function POST(request: NextRequest) {
  try {
    const body: EnrichmentRequest = await request.json();
    const { website, companyName } = body;

    // Validate input
    if (!website || !companyName) {
      return NextResponse.json(
        { error: 'Missing website or company name' },
        { status: 400 }
      );
    }

    // Find company
    const company = mockCompanies.find(
      (c) => c.name.toLowerCase() === companyName.toLowerCase()
    );

    if (!company) {
      return NextResponse.json(
        { error: 'Company not found' },
        { status: 404 }
      );
    }

    // Fetch company information from public web
    const { content, sources } = await fetchCompanyInfo(website);

    // Extract information
    const extracted = extractFromText(content, companyName);

    // Generate enrichment
    let enrichment = generateEnrichment(extracted, companyName, content);
    enrichment.sources = sources;

    // Return enriched company
    const enrichedCompany = {
      ...company,
      enrichment,
    };

    return NextResponse.json({
      company: enrichedCompany,
      enrichment,
    });
  } catch (error) {
    console.error('Enrichment error:', error);
    return NextResponse.json(
      { error: 'Enrichment failed', details: String(error) },
      { status: 500 }
    );
  }
}
