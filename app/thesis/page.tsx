'use client';

import { useState, useEffect } from 'react';

interface ThesisItem {
  id: string;
  title: string;
  description: string;
  weight: number;
}

export default function ThesisPage() {
  const [thesis, setThesis] = useState<ThesisItem[]>([]);
  const [newItem, setNewItem] = useState({ title: '', description: '', weight: 5 });
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    const savedThesis = localStorage.getItem('fundThesis');
    if (savedThesis) {
      setThesis(JSON.parse(savedThesis));
    }
  }, []);

  const handleAddItem = () => {
    if (newItem.title.trim()) {
      const item: ThesisItem = {
        id: Date.now().toString(),
        title: newItem.title,
        description: newItem.description,
        weight: newItem.weight,
      };

      const updated = [...thesis, item];
      setThesis(updated);
      localStorage.setItem('fundThesis', JSON.stringify(updated));

      setNewItem({ title: '', description: '', weight: 5 });
      setShowForm(false);
    }
  };

  const handleDeleteItem = (itemId: string) => {
    const updated = thesis.filter((t) => t.id !== itemId);
    setThesis(updated);
    localStorage.setItem('fundThesis', JSON.stringify(updated));
  };

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Investment Thesis</h1>
        <p className="text-slate-600">Define your fund's thesis to guide company discovery and evaluation</p>
      </div>

      {/* Add New Thesis Item */}
      <div className="bg-white rounded-lg border border-slate-200 p-6 mb-8 shadow-sm">
        {!showForm ? (
          <button
            onClick={() => setShowForm(true)}
            className="w-full px-6 py-3 rounded-lg border-2 border-dashed border-slate-300 hover:border-blue-600 hover:bg-blue-50 text-slate-900 font-medium transition-all text-lg"
          >
            + Add Thesis Item
          </button>
        ) : (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Focus Area
              </label>
              <input
                type="text"
                placeholder="e.g., 'AI Infrastructure', 'B2B SaaS', 'Climate Tech'"
                value={newItem.title}
                onChange={(e) => setNewItem({ ...newItem, title: e.target.value })}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-900"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Description
              </label>
              <textarea
                placeholder="Describe your investment focus, market opportunity, and criteria..."
                value={newItem.description}
                onChange={(e) => setNewItem({ ...newItem, description: e.target.value })}
                rows={3}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-900"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Priority Weight (1-10)
              </label>
              <input
                type="range"
                min="1"
                max="10"
                value={newItem.weight}
                onChange={(e) => setNewItem({ ...newItem, weight: parseInt(e.target.value) })}
                className="w-full"
              />
              <div className="text-center mt-2">
                <span className="text-2xl font-bold text-blue-600">{newItem.weight}/10</span>
              </div>
            </div>

            <div className="flex gap-2 justify-end">
              <button
                onClick={() => {
                  setShowForm(false);
                  setNewItem({ title: '', description: '', weight: 5 });
                }}
                className="px-4 py-2 rounded-lg border border-slate-300 hover:bg-slate-50 text-slate-900 font-medium transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleAddItem}
                className="px-6 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium transition-colors"
              >
                Add to Thesis
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Thesis Items */}
      {thesis.length === 0 ? (
        <div className="bg-white rounded-lg border border-slate-200 p-12 text-center shadow-sm">
          <p className="text-3xl mb-4">🎯</p>
          <h3 className="text-lg font-bold text-slate-900 mb-2">No Thesis Defined Yet</h3>
          <p className="text-slate-600 mb-6">
            Define your fund's investment thesis to guide company discovery
          </p>
          <button
            onClick={() => setShowForm(true)}
            className="px-6 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium transition-colors"
          >
            Start Building Your Thesis
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {thesis.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-lg border border-slate-200 p-6 shadow-sm hover:shadow-lg transition-shadow"
            >
              <div className="flex items-start justify-between gap-6">
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-slate-900 mb-2">{item.title}</h3>
                  <p className="text-slate-600 mb-3">{item.description}</p>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-slate-700">Priority:</span>
                    <div className="flex-1 max-w-xs h-2 bg-slate-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-blue-600 transition-all"
                        style={{ width: `${(item.weight / 10) * 100}%` }}
                      />
                    </div>
                    <span className="text-sm font-bold text-blue-600">{item.weight}/10</span>
                  </div>
                </div>

                <button
                  onClick={() => handleDeleteItem(item.id)}
                  className="px-4 py-2 rounded-lg border border-red-300 hover:bg-red-50 text-red-600 font-medium transition-colors"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
