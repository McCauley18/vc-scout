'use client';

import Link from 'next/link';

export default function Home() {
  return ( 
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 py-20">
      <div className="max-w-6xl mx-auto px-8">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-slate-900 mb-4">
            VC Scout
          </h1>
          <p className="text-xl text-slate-600 mb-8">
            Precision AI intelligence for venture capital sourcing and discovery
          </p>
          <p className="text-lg text-slate-500 mb-12 max-w-2xl mx-auto">
            Turn your thesis into an always-on discovery workflow. Search, filter, enrich, and act on companies 
            with real intelligence—backed by real data.
          </p>
          
          <div className="flex gap-4 justify-center flex-wrap">
            <Link
              href="/companies"
              className="px-8 py-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold transition-colors shadow-lg hover:shadow-xl"
            >
              Explore Companies →
            </Link>
            <Link
              href="/saved-searches"
              className="px-8 py-3 rounded-lg bg-slate-200 hover:bg-slate-300 text-slate-900 font-semibold transition-colors"
            >
              View Saved Searches
            </Link>
          </div>
        </div>

        {/* Feature Highlights */}
        <div className="grid md:grid-cols-3 gap-8 mt-20">
          <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow">
            <div className="text-4xl mb-4">🔍</div>
            <h3 className="text-lg font-bold text-slate-900 mb-3">Smart Search & Filter</h3>
            <p className="text-slate-600">
              Search by keywords, sector, stage, location, and headcount. Save searches for future use.
            </p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow">
            <div className="text-4xl mb-4">✨</div>
            <h3 className="text-lg font-bold text-slate-900 mb-3">Live Enrichment</h3>
            <p className="text-slate-600">
              Enrich company profiles with real data: summaries, signals, keywords, and source links.
            </p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow">
            <div className="text-4xl mb-4">📋</div>
            <h3 className="text-lg font-bold text-slate-900 mb-3">Organize & Export</h3>
            <p className="text-slate-600">
              Create custom lists, add notes, and export companies in CSV or JSON format.
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-4 gap-6 mt-20 pt-12 border-t border-slate-300">
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-600 mb-2">10+</div>
            <div className="text-slate-600">Companies in Seed DB</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-600 mb-2">100%</div>
            <div className="text-slate-600">Public Data Sources</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-600 mb-2">0s</div>
            <div className="text-slate-600">API Keys Exposed</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-600 mb-2">∞</div>
            <div className="text-slate-600">Customizable Lists</div>
          </div>
        </div>
      </div>
    </div>
  );
}
