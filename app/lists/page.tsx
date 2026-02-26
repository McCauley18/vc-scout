'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { CompanyList } from '@/lib/types';
import { mockCompanies } from '@/lib/mockData';

export default function ListsPage() {
  const [lists, setLists] = useState<CompanyList[]>([]);
  const [newListName, setNewListName] = useState('');
  const [showNewListForm, setShowNewListForm] = useState(false);
  const [expandedListId, setExpandedListId] = useState<string | null>(null);

  useEffect(() => {
    const savedLists = localStorage.getItem('companyLists');
    if (savedLists) {
      setLists(JSON.parse(savedLists));
    }
  }, []);

  const handleCreateList = () => {
    if (newListName.trim()) {
      const newList: CompanyList = {
        id: Date.now().toString(),
        name: newListName,
        description: '',
        companies: [],
        createdAt: new Date().toISOString(),
        tags: [],
      };
      const updatedLists = [...lists, newList];
      setLists(updatedLists);
      localStorage.setItem('companyLists', JSON.stringify(updatedLists));
      setNewListName('');
      setShowNewListForm(false);
    }
  };

  const handleDeleteList = (listId: string) => {
    const updatedLists = lists.filter((list) => list.id !== listId);
    setLists(updatedLists);
    localStorage.setItem('companyLists', JSON.stringify(updatedLists));
  };

  const handleRemoveCompany = (listId: string, companyId: string) => {
    const list = lists.find((l) => l.id === listId);
    if (list) {
      list.companies = list.companies.filter((id) => id !== companyId);
      localStorage.setItem('companyLists', JSON.stringify(lists));
      setLists([...lists]);
    }
  };

  const exportList = (list: CompanyList, format: 'csv' | 'json') => {
    const companies = mockCompanies.filter((c) => list.companies.includes(c.id));

    if (format === 'csv') {
      const headers = ['Name', 'Sector', 'Stage', 'Website', 'Founders', 'Location'];
      const rows = companies.map((c) => [
        c.name,
        c.sector,
        c.stage,
        c.website,
        c.founders.join('; '),
        c.location,
      ]);

      const csv = [
        headers.join(','),
        ...rows.map((row) => row.map((cell) => `"${cell}"`).join(',')),
      ].join('\n');

      downloadFile(csv, `${list.name}.csv`, 'text/csv');
    } else {
      const data = {
        listName: list.name,
        createdAt: list.createdAt,
        companies,
      };
      downloadFile(JSON.stringify(data, null, 2), `${list.name}.json`, 'application/json');
    }
  };

  const downloadFile = (content: string, filename: string, type: string) => {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Lists</h1>
        <p className="text-slate-600">Create and manage custom company lists</p>
      </div>

      {/* Create New List */}
      <div className="bg-white rounded-lg border border-slate-200 p-6 mb-8 shadow-sm">
        {!showNewListForm ? (
          <button
            onClick={() => setShowNewListForm(true)}
            className="w-full px-6 py-3 rounded-lg border-2 border-dashed border-slate-300 hover:border-blue-600 hover:bg-blue-50 text-slate-900 font-medium transition-all text-lg"
          >
            + Create New List
          </button>
        ) : (
          <div className="space-y-3">
            <input
              type="text"
              placeholder="List name (e.g., 'Q1 2025 AI Startups')..."
              value={newListName}
              onChange={(e) => setNewListName(e.target.value)}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-900"
            />
            <div className="flex gap-2 justify-end">
              <button
                onClick={() => {
                  setShowNewListForm(false);
                  setNewListName('');
                }}
                className="px-4 py-2 rounded-lg border border-slate-300 hover:bg-slate-50 text-slate-900 font-medium transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleCreateList}
                className="px-6 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium transition-colors"
              >
                Create List
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Lists Grid */}
      {lists.length === 0 ? (
        <div className="bg-white rounded-lg border border-slate-200 p-12 text-center shadow-sm">
          <p className="text-3xl mb-4">📋</p>
          <h3 className="text-lg font-bold text-slate-900 mb-2">No Lists Yet</h3>
          <p className="text-slate-600 mb-6">
            Create your first list to start organizing companies
          </p>
          <button
            onClick={() => setShowNewListForm(true)}
            className="px-6 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium transition-colors"
          >
            Create First List
          </button>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-6">
          {lists.map((list) => {
            const listCompanies = mockCompanies.filter((c) => list.companies.includes(c.id));
            const isExpanded = expandedListId === list.id;

            return (
              <div key={list.id} className="bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden hover:shadow-lg transition-shadow">
                {/* List Header */}
                <div
                  onClick={() => setExpandedListId(isExpanded ? null : list.id)}
                  className="p-6 cursor-pointer hover:bg-slate-50 transition-colors border-b border-slate-200"
                >
                  <div className="flex justify-between items-start gap-4">
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-slate-900 mb-1">{list.name}</h3>
                      <p className="text-sm text-slate-600">
                        {listCompanies.length} {listCompanies.length === 1 ? 'company' : 'companies'}
                      </p>
                      {list.description && (
                        <p className="text-sm text-slate-600 mt-2">{list.description}</p>
                      )}
                    </div>
                    <span className="text-2xl">{isExpanded ? '▼' : '▶'}</span>
                  </div>
                </div>

                {/* List Content */}
                {isExpanded && (
                  <div className="p-6 bg-slate-50 space-y-4">
                    {listCompanies.length === 0 ? (
                      <p className="text-slate-600 text-center py-4">
                        No companies in this list yet
                      </p>
                    ) : (
                      <div className="space-y-2">
                        {listCompanies.map((company) => (
                          <div
                            key={company.id}
                            className="flex items-center justify-between p-3 rounded bg-white border border-slate-200"
                          >
                            <Link
                              href={`/companies/${company.id}`}
                              className="flex-1"
                            >
                              <div className="hover:text-blue-600 transition-colors">
                                <p className="font-medium text-slate-900">{company.name}</p>
                                <p className="text-xs text-slate-500">{company.sector}</p>
                              </div>
                            </Link>
                            <button
                              onClick={() => handleRemoveCompany(list.id, company.id)}
                              className="px-3 py-1 rounded text-xs font-medium text-red-600 hover:bg-red-50 transition-colors"
                            >
                              Remove
                            </button>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Actions */}
                    <div className="pt-4 border-t border-slate-300 space-y-2">
                      {listCompanies.length > 0 && (
                        <div className="flex gap-2">
                          <button
                            onClick={() => exportList(list, 'csv')}
                            className="flex-1 px-4 py-2 rounded text-sm font-medium bg-green-50 hover:bg-green-100 text-green-700 transition-colors"
                          >
                            📥 Export CSV
                          </button>
                          <button
                            onClick={() => exportList(list, 'json')}
                            className="flex-1 px-4 py-2 rounded text-sm font-medium bg-green-50 hover:bg-green-100 text-green-700 transition-colors"
                          >
                            📥 Export JSON
                          </button>
                        </div>
                      )}
                      <button
                        onClick={() => handleDeleteList(list.id)}
                        className="w-full px-4 py-2 rounded text-sm font-medium bg-red-50 hover:bg-red-100 text-red-700 transition-colors"
                      >
                        🗑️ Delete List
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
