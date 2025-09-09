import React, { useState } from 'react'
import { TrendCard } from './TrendCard'
import { ContentSuggestion } from './ContentSuggestion'
import { SearchForm } from './SearchForm'
import { AnalyticsOverview } from './AnalyticsOverview'
import { 
  TrendingUp, 
  Lightbulb, 
  BarChart3, 
  Filter,
  Grid,
  List
} from 'lucide-react'

export function Dashboard({ trends, contentIdeas, loading, onGenerateContent, user }) {
  const [viewMode, setViewMode] = useState('grid')
  const [filterBy, setFilterBy] = useState('all')

  const filteredTrends = trends.filter(trend => {
    if (filterBy === 'all') return true
    if (filterBy === 'high') return trend.relevanceScore >= 80
    if (filterBy === 'medium') return trend.relevanceScore >= 60 && trend.relevanceScore < 80
    return trend.relevanceScore < 60
  })

  return (
    <div className="space-y-8">
      {/* Analytics Overview */}
      <AnalyticsOverview trends={trends} contentIdeas={contentIdeas} user={user} />

      {/* Main Dashboard Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Trends Section */}
        <div className="xl:col-span-2 space-y-6">
          {/* Search and Filters */}
          <div className="bg-surface dark:bg-dark-surface rounded-lg shadow-card dark:shadow-card-dark p-6">
            <SearchForm />
            
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mt-6 gap-4">
              <div className="flex items-center space-x-4">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center">
                  <TrendingUp className="w-5 h-5 mr-2" />
                  Trending Now
                </h2>
                <span className="bg-accent/10 text-accent dark:text-dark-accent px-3 py-1 rounded-full text-sm font-medium">
                  {filteredTrends.length} trends
                </span>
              </div>
              
              <div className="flex items-center space-x-2">
                <select
                  value={filterBy}
                  onChange={(e) => setFilterBy(e.target.value)}
                  className="bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md px-3 py-1 text-sm"
                >
                  <option value="all">All Relevance</option>
                  <option value="high">High (80%+)</option>
                  <option value="medium">Medium (60-79%)</option>
                  <option value="low">Low (&lt;60%)</option>
                </select>
                
                <div className="flex bg-gray-100 dark:bg-gray-700 rounded-md p-1">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-1 rounded ${viewMode === 'grid' ? 'bg-white dark:bg-gray-600 shadow-sm' : ''}`}
                  >
                    <Grid className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-1 rounded ${viewMode === 'list' ? 'bg-white dark:bg-gray-600 shadow-sm' : ''}`}
                  >
                    <List className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Trends Grid */}
          <div className={`${
            viewMode === 'grid' 
              ? 'grid grid-cols-1 md:grid-cols-2 gap-6' 
              : 'space-y-4'
          }`}>
            {loading && trends.length === 0 ? (
              Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="bg-surface dark:bg-dark-surface rounded-lg p-6 animate-pulse">
                  <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4 mb-3"></div>
                  <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-1/2 mb-4"></div>
                  <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-1/4"></div>
                </div>
              ))
            ) : (
              filteredTrends.map((trend, index) => (
                <TrendCard
                  key={trend.id || index}
                  trend={trend}
                  variant={viewMode === 'grid' ? 'detailed' : 'compact'}
                  onGenerateContent={onGenerateContent}
                />
              ))
            )}
          </div>

          {filteredTrends.length === 0 && !loading && (
            <div className="bg-surface dark:bg-dark-surface rounded-lg p-12 text-center">
              <TrendingUp className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No trends found</h3>
              <p className="text-gray-500 dark:text-gray-400">Try adjusting your filters or refresh to load new trends.</p>
            </div>
          )}
        </div>

        {/* Content Ideas Sidebar */}
        <div className="space-y-6">
          <div className="bg-surface dark:bg-dark-surface rounded-lg shadow-card dark:shadow-card-dark p-6">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center mb-6">
              <Lightbulb className="w-5 h-5 mr-2" />
              Content Ideas
            </h2>
            
            <div className="space-y-4">
              {contentIdeas.length === 0 ? (
                <div className="text-center py-8">
                  <Lightbulb className="w-8 h-8 text-gray-400 mx-auto mb-3" />
                  <p className="text-gray-500 dark:text-gray-400 text-sm">
                    Click on trends to generate AI-powered content ideas
                  </p>
                </div>
              ) : (
                contentIdeas.slice(0, 10).map((idea, index) => (
                  <ContentSuggestion
                    key={idea.id || index}
                    idea={idea}
                    variant={idea.contentFormat}
                  />
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}