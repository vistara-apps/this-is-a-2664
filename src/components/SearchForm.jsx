import React, { useState } from 'react'
import { Search, Filter, Sparkles } from 'lucide-react'

export function SearchForm({ onSearch, onFilter }) {
  const [query, setQuery] = useState('')
  const [showFilters, setShowFilters] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (onSearch) {
      onSearch(query)
    }
  }

  return (
    <div className="space-y-4">
      <form onSubmit={handleSubmit} className="flex items-center space-x-3">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search trends or topics..."
            className="w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary dark:focus:ring-dark-accent focus:border-transparent text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
          />
        </div>
        <button
          type="button"
          onClick={() => setShowFilters(!showFilters)}
          className="p-3 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"
        >
          <Filter className="w-4 h-4 text-gray-600 dark:text-gray-300" />
        </button>
        <button
          type="submit"
          className="flex items-center space-x-2 bg-primary dark:bg-dark-accent text-white px-6 py-3 rounded-lg hover:opacity-90 transition-opacity"
        >
          <Sparkles className="w-4 h-4" />
          <span>Discover</span>
        </button>
      </form>

      {showFilters && (
        <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 space-y-4 animate-slide-up">
          <h3 className="font-medium text-gray-900 dark:text-white">Filters</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm text-gray-600 dark:text-gray-300 mb-2">Platform</label>
              <select className="w-full bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md px-3 py-2 text-sm">
                <option>All Platforms</option>
                <option>Twitter</option>
                <option>Instagram</option>
                <option>TikTok</option>
              </select>
            </div>
            <div>
              <label className="block text-sm text-gray-600 dark:text-gray-300 mb-2">Time Range</label>
              <select className="w-full bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md px-3 py-2 text-sm">
                <option>Last 24 hours</option>
                <option>Last 7 days</option>
                <option>Last 30 days</option>
              </select>
            </div>
            <div>
              <label className="block text-sm text-gray-600 dark:text-gray-300 mb-2">Engagement</label>
              <select className="w-full bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md px-3 py-2 text-sm">
                <option>Any Engagement</option>
                <option>High (&gt;10K)</option>
                <option>Medium (1K-10K)</option>
                <option>Low (&lt;1K)</option>
              </select>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}