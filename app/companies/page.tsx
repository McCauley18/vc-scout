'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { mockCompanies } from '@/lib/mockData';
import { Company } from '@/lib/types';
import { SearchBar } from '@/components/SearchBar';

const SECTORS = ['AI/ML', 'Developer Tools', 'Fintech', 'Design Tools', 'Productivity', 'AI/Search'];
const STAGES = ['seed', 'series-a', 'series-b', 'series-c', 'growth', 'public'];
const HEADCOUNTS = ['10-50', '50-100', '100-200', '200-500', '500-1000', '1000-5000'];

export default function CompaniesPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({
    sector: '' as string,
    stage: '' as string,
    location: '' as string,
    headcount: '' as string,
  });
  const [sortBy, setSortBy] = useState('name');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
  const [page, setPage] = useState(1);

  const itemsPerPage = 10;

  const filteredCompanies = useMemo(() => {
    let results = mockCompanies.filter((company) => {
      const searchLower = searchQuery.toLowerCase();
      const matchesSearch =
        company.name.toLowerCase().includes(searchLower) ||
        company.tagline.toLowerCase().includes(searchLower) ||
        company.description.toLowerCase().includes(searchLower) ||
        company.sector.toLowerCase().includes(searchLower);

      const matchesSector = !filters.sector || company.sector === filters.sector;
      const matchesStage = !filters.stage || company.stage === filters.stage;
      const matchesLocation =
        !filters.location ||
        company.location.toLowerCase().includes(filters.location.toLowerCase());
      const matchesHeadcount = !filters.headcount || company.headcount === filters.headcount;

      return matchesSearch && matchesSector && matchesStage && matchesLocation && matchesHeadcount;
    });

    // Sort
    results.sort((a, b) => {
      let aVal: any = a[sortBy as keyof Company];
      let bVal: any = b[sortBy as keyof Company];

      if (typeof aVal === 'string') {
        aVal = aVal.toLowerCase();
        bVal = (bVal as string).toLowerCase();
      }

      const comparison = aVal < bVal ? -1 : aVal > bVal ? 1 : 0;
      return sortOrder === 'asc' ? comparison : -comparison;
    });

    return results;
  }, [searchQuery, filters, sortBy, sortOrder]);

  const totalPages = Math.ceil(filteredCompanies.length / itemsPerPage);
  const paginatedCompanies = filteredCompanies.slice(
    (page - 1) * itemsPerPage,
    page * itemsPerPage
  );

  const handleSort = (field: string) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortOrder('asc');
    }
  };

  const handleFilterChange = (key: string, value: string) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
    setPage(1);
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setPage(1);
  };

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Companies</h1>
        <p className="text-slate-600">Discover and explore companies in our database</p>
      </div>

      {/* Search Bar */}
      <div className="mb-8">
        <SearchBar onSearch={handleSearch} />
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg border border-slate-200 p-6 mb-6 shadow-sm">
        <h2 className="text-sm font-bold text-slate-900 mb-4 uppercase tracking-wide">Filters</h2>
        <div className="grid md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Sector</label>
            <select
              value={filters.sector}
              onChange={(e) => handleFilterChange('sector', e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-900"
            >
              <option value="">All Sectors</option>
              {SECTORS.map((sector) => (
                <option key={sector} value={sector}>
                  {sector}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Stage</label>
            <select
              value={filters.stage}
              onChange={(e) => handleFilterChange('stage', e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-900"
            >
              <option value="">All Stages</option>
              {STAGES.map((stage) => (
                <option key={stage} value={stage}>
                  {stage.toUpperCase()}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Headcount</label>
            <select
              value={filters.headcount}
              onChange={(e) => handleFilterChange('headcount', e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-900"
            >
              <option value="">All Sizes</option>
              {HEADCOUNTS.map((hc) => (
                <option key={hc} value={hc}>
                  {hc} employees
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Location</label>
            <input
              type="text"
              placeholder="Search location..."
              value={filters.location}
              onChange={(e) => handleFilterChange('location', e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-900"
            />
          </div>
        </div>
        <div className="mt-4 flex justify-end">
          <button
            onClick={() => {
              setFilters({
                sector: '',
                stage: '',
                location: '',
                headcount: '',
              });
            }}
            className="px-4 py-2 text-sm font-medium text-slate-700 hover:text-slate-900 transition-colors"
          >
            Clear Filters
          </button>
        </div>
      </div>

      {/* Results Count */}
      <div className="flex justify-between items-center mb-4">
        <p className="text-slate-600 font-medium">
          {filteredCompanies.length} {filteredCompanies.length === 1 ? 'company' : 'companies'} found
        </p>
        <div className="flex gap-2">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-900"
          >
            <option value="name">Sort by Name</option>
            <option value="yearFounded">Sort by Year Founded</option>
            <option value="stage">Sort by Stage</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th
                  onClick={() => handleSort('name')}
                  className="px-6 py-3 text-left text-sm font-bold text-slate-900 cursor-pointer hover:bg-slate-100"
                >
                  Company {sortBy === 'name' && (sortOrder === 'asc' ? '↑' : '↓')}
                </th>
                <th className="px-6 py-3 text-left text-sm font-bold text-slate-900 whitespace-nowrap">
                  Sector
                </th>
                <th className="px-6 py-3 text-left text-sm font-bold text-slate-900 whitespace-nowrap">
                  Stage
                </th>
                <th className="px-6 py-3 text-left text-sm font-bold text-slate-900 whitespace-nowrap">
                  Year Founded
                </th>
                <th className="px-6 py-3 text-left text-sm font-bold text-slate-900 whitespace-nowrap">
                  Headcount
                </th>
                <th className="px-6 py-3 text-left text-sm font-bold text-slate-900 whitespace-nowrap">
                  Location
                </th>
                <th className="px-6 py-3 text-center text-sm font-bold text-slate-900">Action</th>
              </tr>
            </thead>
            <tbody>
              {paginatedCompanies.map((company) => (
                <tr
                  key={company.id}
                  className="border-b border-slate-200 hover:bg-slate-50 transition-colors"
                >
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <span className="font-semibold text-slate-900">{company.name}</span>
                      <span className="text-sm text-slate-500">{company.tagline}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600">{company.sector}</td>
                  <td className="px-6 py-4">
                    <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-700">
                      {company.stage.toUpperCase()}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600">{company.yearFounded}</td>
                  <td className="px-6 py-4 text-sm text-slate-600">{company.headcount}</td>
                  <td className="px-6 py-4 text-sm text-slate-600">{company.location}</td>
                  <td className="px-6 py-4 text-center">
                    <Link
                      href={`/companies/${company.id}`}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-600 font-medium text-sm transition-colors"
                    >
                      View →
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {paginatedCompanies.length === 0 && (
          <div className="py-12 text-center">
            <p className="text-slate-600 text-lg">No companies found. Try adjusting your filters.</p>
          </div>
        )}
      </div>

      {/* Pagination */}
      {filteredCompanies.length > 0 && (
        <div className="flex justify-between items-center mt-6">
          <p className="text-slate-600">
            Page {page} of {totalPages}
          </p>
          <div className="flex gap-2">
            <button
              onClick={() => setPage(Math.max(1, page - 1))}
              disabled={page === 1}
              className="px-4 py-2 rounded-lg border border-slate-300 text-slate-900 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-slate-50 transition-colors"
            >
              ← Previous
            </button>
            {Array.from({ length: totalPages }).map((_, i) => (
              <button
                key={i + 1}
                onClick={() => setPage(i + 1)}
                className={`px-3 py-2 rounded-lg transition-colors ${
                  page === i + 1
                    ? 'bg-blue-600 text-white font-medium'
                    : 'border border-slate-300 text-slate-900 hover:bg-slate-50'
                }`}
              >
                {i + 1}
              </button>
            ))}
            <button
              onClick={() => setPage(Math.min(totalPages, page + 1))}
              disabled={page === totalPages}
              className="px-4 py-2 rounded-lg border border-slate-300 text-slate-900 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-slate-50 transition-colors"
            >
              Next →
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
