'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { SavedSearch } from '@/lib/types';
import { mockCompanies } from '@/lib/mockData';

export default function SavedSearchesPage() {
  const [searches, setSearches] = useState<SavedSearch[]>([]);
  const [showNewSearchForm, setShowNewSearchForm] = useState(false);
  const [newSearch, setNewSearch] = useState({
    name: '',
    keywords: '',
    sector: '',
    stage: '',
  });

  useEffect(() => {
    const savedSearches = localStorage.getItem('savedSearches');
    if (savedSearches) {
      setSearches(JSON.parse(savedSearches));
    }
  }, []);

  const runSearch = (search: SavedSearch): number => {
    const results = mockCompanies.filter((company) => {
      const keywordMatch =
        !search.filters.keywords ||
        company.name.toLowerCase().includes(search.filters.keywords.toLowerCase()) ||
        company.tagline.toLowerCase().includes(search.filters.keywords.toLowerCase()) ||
        company.sector.toLowerCase().includes(search.filters.keywords.toLowerCase());

      const sectorMatch =
        !search.filters.sector || company.sector === search.filters.sector;

      const stageMatch =
        !search.filters.stage || company.stage === search.filters.stage;

      const locationMatch =
        !search.filters.location ||
        company.location.toLowerCase().includes(search.filters.location.toLowerCase());

      return keywordMatch && sectorMatch && stageMatch && locationMatch;
    });

    return results.length;
  };

  const handleCreateSearch = () => {
    if (newSearch.name.trim()) {
      const savedSearch: SavedSearch = {
        id: Date.now().toString(),
        name: newSearch.name,
        filters: {
          keywords: newSearch.keywords || undefined,
          sector: newSearch.sector || undefined,
          stage: newSearch.stage || undefined,
        },
        createdAt: new Date().toISOString(),
        lastRun: new Date().toISOString(),
        resultCount: 0,
      };

      // Calculate result count
      savedSearch.resultCount = runSearch(savedSearch);

      const updatedSearches = [...searches, savedSearch];
      setSearches(updatedSearches);
      localStorage.setItem('savedSearches', JSON.stringify(updatedSearches));

      setNewSearch({ name: '', keywords: '', sector: '', stage: '' });
      setShowNewSearchForm(false);
    }
  };

  const handleDeleteSearch = (searchId: string) => {
    const updatedSearches = searches.filter((s) => s.id !== searchId);
    setSearches(updatedSearches);
    localStorage.setItem('savedSearches', JSON.stringify(updatedSearches));
  };

  const handleRunSearch = (search: SavedSearch) => {
    const resultCount = runSearch(search);
    const updated = searches.map((s) =>
      s.id === search.id
        ? { ...s, lastRun: new Date().toISOString(), resultCount }
        : s
    );
    setSearches(updated);
    localStorage.setItem('savedSearches', JSON.stringify(updated));
  };

  const buildSearchUrl = (search: SavedSearch) => {
    const params = new URLSearchParams();
    if (search.filters.keywords) params.append('q', search.filters.keywords);
    if (search.filters.sector) params.append('sector', search.filters.sector);
    if (search.filters.stage) params.append('stage', search.filters.stage);
    if (search.filters.location) params.append('location', search.filters.location);

    return `/companies?${params.toString()}`;
  };

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Saved Searches</h1>
        <p className="text-slate-600">Create and manage saved searches for quick access to filtered results</p>
      </div>

      {/* Create New Search */}
      <div className="bg-white rounded-lg border border-slate-200 p-6 mb-8 shadow-sm">
        {!showNewSearchForm ? (
          <button
            onClick={() => setShowNewSearchForm(true)}
            className="w-full px-6 py-3 rounded-lg border-2 border-dashed border-slate-300 hover:border-blue-600 hover:bg-blue-50 text-slate-900 font-medium transition-all text-lg"
          >
            + Save New Search
          </button>
        ) : (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Search Name
              </label>
              <input
                type="text"
                placeholder="e.g., 'AI Startups - Series A/B'"
                value={newSearch.name}
                onChange={(e) => setNewSearch({ ...newSearch, name: e.target.value })}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-900"
              />
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Keywords (Optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g., 'AI', 'ML', 'LLM'"
                  value={newSearch.keywords}
                  onChange={(e) => setNewSearch({ ...newSearch, keywords: e.target.value })}
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-900"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Sector (Optional)
                </label>
                <select
                  value={newSearch.sector}
                  onChange={(e) => setNewSearch({ ...newSearch, sector: e.target.value })}
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-900"
                >
                  <option value="">All Sectors</option>
                  <option value="AI/ML">AI/ML</option>
                  <option value="Developer Tools">Developer Tools</option>
                  <option value="Fintech">Fintech</option>
                  <option value="Design Tools">Design Tools</option>
                  <option value="Productivity">Productivity</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Stage (Optional)
              </label>
              <select
                value={newSearch.stage}
                onChange={(e) => setNewSearch({ ...newSearch, stage: e.target.value })}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-900"
              >
                <option value="">All Stages</option>
                <option value="seed">Seed</option>
                <option value="series-a">Series A</option>
                <option value="series-b">Series B</option>
                <option value="series-c">Series C</option>
                <option value="growth">Growth</option>
              </select>
            </div>

            <div className="flex gap-2 justify-end pt-2">
              <button
                onClick={() => {
                  setShowNewSearchForm(false);
                  setNewSearch({ name: '', keywords: '', sector: '', stage: '' });
                }}
                className="px-4 py-2 rounded-lg border border-slate-300 hover:bg-slate-50 text-slate-900 font-medium transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleCreateSearch}
                className="px-6 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium transition-colors"
              >
                Save Search
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Saved Searches */}
      {searches.length === 0 ? (
        <div className="bg-white rounded-lg border border-slate-200 p-12 text-center shadow-sm">
          <p className="text-3xl mb-4">🔍</p>
          <h3 className="text-lg font-bold text-slate-900 mb-2">No Saved Searches</h3>
          <p className="text-slate-600 mb-6">
            Save searches to quickly access filtered company lists
          </p>
          <button
            onClick={() => setShowNewSearchForm(true)}
            className="px-6 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium transition-colors"
          >
            Save Your First Search
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {searches.map((search) => (
            <div
              key={search.id}
              className="bg-white rounded-lg border border-slate-200 p-6 shadow-sm hover:shadow-lg transition-shadow"
            >
              <div className="flex items-start justify-between gap-6">
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-slate-900 mb-2">{search.name}</h3>
                  
                  {/* Filter Tags */}
                  <div className="flex flex-wrap gap-2 mb-3">
                    {search.filters.keywords && (
                      <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-medium border border-blue-200">
                        📝 {search.filters.keywords}
                      </span>
                    )}
                    {search.filters.sector && (
                      <span className="px-3 py-1 rounded-full bg-green-100 text-green-700 text-xs font-medium border border-green-200">
                        🏢 {search.filters.sector}
                      </span>
                    )}
                    {search.filters.stage && (
                      <span className="px-3 py-1 rounded-full bg-purple-100 text-purple-700 text-xs font-medium border border-purple-200">
                        📊 {search.filters.stage.toUpperCase()}
                      </span>
                    )}
                    {search.filters.location && (
                      <span className="px-3 py-1 rounded-full bg-orange-100 text-orange-700 text-xs font-medium border border-orange-200">
                        📍 {search.filters.location}
                      </span>
                    )}
                  </div>

                  {/* Meta Info */}
                  <div className="flex gap-4 text-sm text-slate-600">
                    <span>📈 {search.resultCount} companies found</span>
                    <span>🕐 Last run: {new Date(search.lastRun).toLocaleDateString()}</span>
                  </div>
                </div>

                <div className="flex gap-2 flex-col">
                  <Link
                    href={buildSearchUrl(search)}
                    className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium transition-colors text-center whitespace-nowrap"
                  >
                    View Results →
                  </Link>
                  <button
                    onClick={() => handleRunSearch(search)}
                    className="px-4 py-2 rounded-lg border border-slate-300 hover:bg-slate-50 text-slate-900 font-medium transition-colors whitespace-nowrap"
                  >
                    Re-run Search
                  </button>
                  <button
                    onClick={() => handleDeleteSearch(search.id)}
                    className="px-4 py-2 rounded-lg border border-red-300 hover:bg-red-50 text-red-600 font-medium transition-colors"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
