'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { mockCompanies, mockSignals } from '@/lib/mockData';
import { Company, EnrichedCompany, CompanyList } from '@/lib/types';
import { useParams } from 'next/navigation';

interface WindowWithCache {
  enrichmentCache?: Record<string, EnrichedCompany>;
}

interface EnrichmentResponse {
  company: EnrichedCompany;
  enrichment: {
    summary: string;
    whatTheyDo: string[];
    keywords: string[];
    signals: string[];
    sources: string[];
    timestamp: string;
  };
}

export default function CompanyDetail() {
  const params = useParams();
  const companyId = params.id as string;

  const [company, setCompany] = useState<EnrichedCompany | null>(null);
  const [loading, setLoading] = useState(false);
  const [enriching, setEnriching] = useState(false);
  const [notes, setNotes] = useState<string>('');
  const [newNote, setNewNote] = useState('');
  const [lists, setLists] = useState<CompanyList[]>([]);
  const [selectedLists, setSelectedLists] = useState<string[]>([]);
  const [showListSelector, setShowListSelector] = useState(false);
  const [newListName, setNewListName] = useState('');

  useEffect(() => {
    // Load company from mock data
    const foundCompany = mockCompanies.find((c) => c.id === companyId);
    if (foundCompany) {
      setCompany({ ...foundCompany });
      
      // Load enrichment cache from localStorage
      const cache = localStorage.getItem('enrichmentCache');
      if (cache) {
        const cachedData = JSON.parse(cache) as Record<string, EnrichedCompany>;
        if (cachedData[companyId]?.enrichment) {
          setCompany((prev) => prev ? { ...prev, enrichment: cachedData[companyId].enrichment } : null);
        }
      }
    }

    // Load notes
    const savedNotes = localStorage.getItem(`notes-${companyId}`);
    if (savedNotes) {
      setNotes(savedNotes);
    }

    // Load lists
    const savedLists = localStorage.getItem('companyLists');
    if (savedLists) {
      setLists(JSON.parse(savedLists));
      const companiesLists = JSON.parse(savedLists).filter((list: CompanyList) =>
        list.companies.includes(companyId)
      );
      setSelectedLists(companiesLists.map((list: CompanyList) => list.id));
    }
  }, [companyId]);

  const enrichCompany = async () => {
    if (!company) return;

    setEnriching(true);
    try {
      const response = await fetch('/api/enrich', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ website: company.website, companyName: company.name }),
      });

      if (response.ok) {
        const enrichedData: EnrichmentResponse = await response.json();
        
        setCompany(enrichedData.company);
        
        // Cache the enriched data
        const cache = localStorage.getItem('enrichmentCache');
        const cacheData = cache ? JSON.parse(cache) : {};
        cacheData[companyId] = enrichedData.company;
        localStorage.setItem('enrichmentCache', JSON.stringify(cacheData));
      }
    } catch (error) {
      console.error('Enrichment failed:', error);
    } finally {
      setEnriching(false);
    }
  };

  const handleAddNote = () => {
    if (newNote.trim()) {
      const updatedNotes = notes ? notes + '\n' + newNote : newNote;
      setNotes(updatedNotes);
      localStorage.setItem(`notes-${companyId}`, updatedNotes);
      setNewNote('');
    }
  };

  const handleAddToList = (listId: string) => {
    const list = lists.find((l) => l.id === listId);
    if (list) {
      if (!list.companies.includes(companyId)) {
        list.companies.push(companyId);
        localStorage.setItem('companyLists', JSON.stringify(lists));
        setSelectedLists([...selectedLists, listId]);
      }
    }
  };

  const handleRemoveFromList = (listId: string) => {
    const list = lists.find((l) => l.id === listId);
    if (list) {
      list.companies = list.companies.filter((id) => id !== companyId);
      localStorage.setItem('companyLists', JSON.stringify(lists));
      setSelectedLists(selectedLists.filter((id) => id !== listId));
    }
  };

  const handleCreateAndAdd = () => {
    if (newListName.trim()) {
      const newList: CompanyList = {
        id: Date.now().toString(),
        name: newListName,
        description: '',
        companies: [companyId],
        createdAt: new Date().toISOString(),
        tags: [],
      };
      const updatedLists = [...lists, newList];
      setLists(updatedLists);
      localStorage.setItem('companyLists', JSON.stringify(updatedLists));
      setSelectedLists([...selectedLists, newList.id]);
      setNewListName('');
      setShowListSelector(false);
    }
  };

  if (!company) {
    return (
      <div className="p-8">
        <p className="text-slate-600">Company not found</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200">
        <div className="p-8 max-w-6xl mx-auto">
          <Link href="/companies" className="flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-4 text-sm font-medium">
            ← Back to Companies
          </Link>
          <div className="flex justify-between items-start gap-8">
            <div className="flex-1">
              <h1 className="text-4xl font-bold text-slate-900 mb-2">{company.name}</h1>
              <p className="text-lg text-slate-600 mb-4">{company.tagline}</p>
              <div className="flex gap-4 flex-wrap">
                <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-sm font-medium">
                  {company.sector}
                </span>
                <span className="px-3 py-1 rounded-full bg-green-100 text-green-700 text-sm font-medium">
                  {company.stage.toUpperCase()}
                </span>
                <span className="px-3 py-1 rounded-full bg-purple-100 text-purple-700 text-sm font-medium">
                  Founded {company.yearFounded}
                </span>
                <span className="px-3 py-1 rounded-full bg-orange-100 text-orange-700 text-sm font-medium">
                  {company.headcount}
                </span>
              </div>
            </div>
            <div className="flex-1 text-right">
              <a
                href={company.website}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-6 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium transition-colors mb-4"
              >
                Visit Website →
              </a>
              <div className="flex gap-2 justify-end flex-wrap">
                <button
                  onClick={enrichCompany}
                  disabled={enriching}
                  className="px-4 py-2 rounded-lg border border-slate-300 hover:bg-slate-50 text-slate-900 font-medium disabled:opacity-50 transition-colors"
                >
                  {enriching ? '⏳ Enriching...' : '✨ Enrich Profile'}
                </button>
                <button
                  onClick={() => setShowListSelector(!showListSelector)}
                  className="px-4 py-2 rounded-lg border border-slate-300 hover:bg-slate-50 text-slate-900 font-medium transition-colors"
                >
                  📋 Add to List
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto p-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Overview */}
            <div className="bg-white rounded-lg border border-slate-200 p-6 shadow-sm">
              <h2 className="text-xl font-bold text-slate-900 mb-4">Company Overview</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Description</label>
                  <p className="text-slate-600">{company.description}</p>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Location</label>
                    <p className="text-slate-600">{company.location}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Founders</label>
                    <p className="text-slate-600">{company.founders.join(', ')}</p>
                  </div>
                </div>
                {company.lastRound && (
                  <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                    <label className="block text-sm font-medium text-slate-700 mb-1">Last Round</label>
                    <p className="text-lg font-bold text-slate-900">{company.lastRound.amount}</p>
                    <p className="text-sm text-slate-600">{company.lastRound.date}</p>
                  </div>
                )}
              </div>
            </div>

            {/* Enrichment */}
            {company.enrichment && (
              <div className="bg-white rounded-lg border border-slate-200 p-6 shadow-sm">
                <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
                  ✨ Enriched Intelligence
                  <span className="text-xs font-normal text-slate-500">
                    {new Date(company.enrichment.timestamp).toLocaleString()}
                  </span>
                </h2>
                
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-bold text-slate-900 mb-2 uppercase tracking-wide">
                      Summary
                    </label>
                    <p className="text-slate-600 leading-relaxed">{company.enrichment.summary}</p>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-slate-900 mb-2 uppercase tracking-wide">
                      What They Do
                    </label>
                    <ul className="space-y-1">
                      {company.enrichment.whatTheyDo.map((item, idx) => (
                        <li key={idx} className="text-slate-600 flex gap-2">
                          <span className="text-blue-600">•</span> {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-slate-900 mb-2 uppercase tracking-wide">
                      Keywords
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {company.enrichment.keywords.map((keyword, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-medium border border-blue-200"
                        >
                          {keyword}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-slate-900 mb-2 uppercase tracking-wide">
                      Derived Signals
                    </label>
                    <div className="space-y-2">
                      {company.enrichment.signals.map((signal, idx) => (
                        <div key={idx} className="flex items-center gap-2 p-2 bg-slate-50 rounded border border-slate-200">
                          <span className="text-lg">🎯</span>
                          <span className="text-slate-600 text-sm">{signal}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-slate-900 mb-2 uppercase tracking-wide">
                      Sources
                    </label>
                    <div className="space-y-1">
                      {company.enrichment.sources.map((source, idx) => (
                        <a
                          key={idx}
                          href={source}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block text-blue-600 hover:text-blue-700 text-sm break-all"
                        >
                          🔗 {source}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Signals Timeline */}
            {mockSignals[companyId as keyof typeof mockSignals] && (
              <div className="bg-white rounded-lg border border-slate-200 p-6 shadow-sm">
                <h2 className="text-xl font-bold text-slate-900 mb-4">Recent Signals</h2>
                <div className="space-y-4">
                  {mockSignals[companyId as keyof typeof mockSignals].map((signal, idx) => (
                    <div key={idx} className="flex gap-4 pb-4 border-b border-slate-200 last:border-b-0">
                      <div className="flex-shrink-0">
                        <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-lg">
                          {signal.type === 'product' && '🚀'}
                          {signal.type === 'hiring' && '👥'}
                          {signal.type === 'funding' && '💰'}
                          {signal.type === 'expansion' && '🌍'}
                          {signal.type === 'metrics' && '📈'}
                        </div>
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-slate-900">{signal.event}</p>
                        <p className="text-sm text-slate-500">{signal.date}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column - Sidebar */}
          <div className="space-y-6">
            {/* Lists */}
            <div className="bg-white rounded-lg border border-slate-200 p-6 shadow-sm">
              <h3 className="text-lg font-bold text-slate-900 mb-4">Saved Lists</h3>
              
              {showListSelector && (
                <div className="mb-4 p-4 rounded-lg bg-slate-50 border border-slate-200">
                  <h4 className="font-semibold text-slate-900 mb-3">Add to List</h4>
                  <div className="space-y-2 max-h-48 overflow-y-auto mb-3">
                    {lists.map((list) => (
                      <label key={list.id} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={selectedLists.includes(list.id)}
                          onChange={(e) =>
                            e.target.checked
                              ? handleAddToList(list.id)
                              : handleRemoveFromList(list.id)
                          }
                          className="rounded border-slate-300"
                        />
                        <span className="text-sm text-slate-700">{list.name}</span>
                      </label>
                    ))}
                  </div>

                  <div className="border-t border-slate-200 pt-3">
                    <p className="text-xs font-medium text-slate-600 mb-2">Create New List</p>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="List name..."
                        value={newListName}
                        onChange={(e) => setNewListName(e.target.value)}
                        className="flex-1 px-3 py-2 border border-slate-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-900"
                      />
                      <button
                        onClick={handleCreateAndAdd}
                        className="px-3 py-2 rounded bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium transition-colors"
                      >
                        Add
                      </button>
                    </div>
                  </div>

                  <button
                    onClick={() => setShowListSelector(false)}
                    className="w-full mt-3 px-3 py-2 rounded border border-slate-300 hover:bg-slate-50 text-slate-900 text-sm font-medium transition-colors"
                  >
                    Done
                  </button>
                </div>
              )}

              {selectedLists.length > 0 ? (
                <div className="space-y-2">
                  {lists
                    .filter((list) => selectedLists.includes(list.id))
                    .map((list) => (
                      <div
                        key={list.id}
                        className="flex items-center justify-between p-2 rounded bg-blue-50 border border-blue-200"
                      >
                        <span className="text-sm font-medium text-blue-900">{list.name}</span>
                        <button
                          onClick={() => handleRemoveFromList(list.id)}
                          className="text-xs text-blue-600 hover:text-blue-700 font-medium"
                        >
                          Remove
                        </button>
                      </div>
                    ))}
                </div>
              ) : (
                <p className="text-sm text-slate-500">Not in any list yet</p>
              )}
            </div>

            {/* Notes */}
            <div className="bg-white rounded-lg border border-slate-200 p-6 shadow-sm">
              <h3 className="text-lg font-bold text-slate-900 mb-4">Notes</h3>
              <div className="space-y-3">
                {notes && (
                  <div className="p-3 rounded bg-slate-50 border border-slate-200">
                    <p className="text-sm text-slate-700 whitespace-pre-wrap">{notes}</p>
                  </div>
                )}
                <div className="space-y-2">
                  <textarea
                    value={newNote}
                    onChange={(e) => setNewNote(e.target.value)}
                    placeholder="Add a note..."
                    className="w-full px-3 py-2 border border-slate-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-900"
                    rows={3}
                  />
                  <button
                    onClick={handleAddNote}
                    className="w-full px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium transition-colors"
                  >
                    Add Note
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
