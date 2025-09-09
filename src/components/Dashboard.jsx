import React, { useEffect, useState } from 'react'
import { RefreshCw, Filter, Search, Sparkles } from 'lucide-react'
import { useUser } from '../contexts/UserContext'
import { useTrends } from '../contexts/TrendsContext'
import TrendCard from './TrendCard'
import ContentSuggestion from './ContentSuggestion'
import SearchForm from './SearchForm'

const Dashboard = () => {
  const { user, canPerformSearch, incrementSearches } = useUser()
  const { 
    trends, 
    selectedTrend, 
    contentIdeas, 
    isLoading, 
    filterTrendsByNiche, 
    refreshTrends,
    generateContentForTrend 
  } = useTrends()
  
  const [searchQuery, setSearchQuery] = useState('')
  const [filterBy, setFilterBy] = useState('all') // 'all', 'rising', 'high-volume'

  useEffect(() => {
    // Filter trends based on user's niche preferences
    filterTrendsByNiche(user.nichePreferences)
  }, [user.nichePreferences, filterTrendsByNiche])

  const handleTrendClick = async (trend) => {
    if (!canPerformSearch()) {
      alert('You\'ve reached your daily search limit. Upgrade to Pro for unlimited searches!')
      return
    }

    try {
      incrementSearches()
      await generateContentForTrend(trend, user.nichePreferences, user.apiKey || '')
    } catch (error) {
      alert('Error generating content ideas: ' + error.message)
    }
  }

  const filteredTrends = trends.filter(trend => {
    const matchesSearch = searchQuery === '' || 
      trend.topic.toLowerCase().includes(searchQuery.toLowerCase()) ||
      trend.hashtags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
    
    const matchesFilter = filterBy === 'all' ||
      (filterBy === 'rising' && trend.momentum === 'rising') ||
      (filterBy === 'high-volume' && trend.volume > 50000)
    
    return matchesSearch && matchesFilter
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between space-y-4 md:space-y-0">
        <div>
          <h1 className="text-display text-gray-900">Trending Topics</h1>
          <p className="text-gray-600">
            Discover what's trending and get AI-powered content ideas
          </p>
        </div>
        
        <div className="flex items-center space-x-3">
          <button
            onClick={refreshTrends}
            className="flex items-center space-x-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Refresh</span>
          </button>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col lg:flex-row space-y-4 lg:space-y-0 lg:space-x-4">
        <div className="flex-1">
          <SearchForm
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Search trends, topics, or hashtags..."
          />
        </div>
        
        <div className="flex items-center space-x-2">
          <Filter className="w-4 h-4 text-gray-500" />
          <select
            value={filterBy}
            onChange={(e) => setFilterBy(e.target.value)}
            className="px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20"
          >
            <option value="all">All Trends</option>
            <option value="rising">Rising</option>
            <option value="high-volume">High Volume</option>
          </select>
        </div>
      </div>

      {/* Usage Warning for Free Users */}
      {user.subscriptionTier === 'free' && user.dailySearches >= user.maxDailySearches && (
        <div className="bg-accent/10 border border-accent/20 rounded-lg p-4">
          <div className="flex items-center space-x-2">
            <Sparkles className="w-5 h-5 text-accent" />
            <div>
              <h3 className="font-medium text-accent">Daily limit reached</h3>
              <p className="text-sm text-accent/80">
                Upgrade to Pro for unlimited trend searches and advanced AI features
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Trends List */}
        <div className="lg:col-span-2 space-y-4">
          {filteredTrends.length === 0 ? (
            <div className="text-center py-12">
              <Search className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No trends found</h3>
              <p className="text-gray-600">
                Try adjusting your search or filter criteria
              </p>
            </div>
          ) : (
            filteredTrends.map((trend, index) => (
              <TrendCard
                key={`${trend.topic}-${index}`}
                trend={trend}
                variant="detailed"
                onClick={() => handleTrendClick(trend)}
                isSelected={selectedTrend?.topic === trend.topic}
                canClick={canPerformSearch()}
              />
            ))
          )}
        </div>

        {/* Content Ideas Sidebar */}
        <div className="space-y-4">
          {selectedTrend ? (
            <div>
              <h3 className="font-semibold text-gray-900 mb-4">
                Content Ideas for "{selectedTrend.topic}"
              </h3>
              
              {isLoading ? (
                <div className="bg-surface rounded-lg p-6 shadow-card">
                  <div className="animate-pulse space-y-3">
                    <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                    <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                    <div className="h-4 bg-gray-200 rounded w-5/6"></div>
                  </div>
                </div>
              ) : contentIdeas.length > 0 ? (
                <div className="space-y-4">
                  {contentIdeas.map((idea, index) => (
                    <ContentSuggestion
                      key={idea.ideaId}
                      idea={idea}
                      variant={idea.contentFormat === 'Twitter thread' ? 'thread' : 
                              idea.contentFormat === 'Video script' ? 'video' : 'blog'}
                    />
                  ))}
                </div>
              ) : (
                <div className="bg-surface rounded-lg p-6 shadow-card text-center">
                  <Sparkles className="w-8 h-8 text-gray-300 mx-auto mb-2" />
                  <p className="text-gray-600">
                    Click on a trend to generate AI-powered content ideas
                  </p>
                </div>
              )}
            </div>
          ) : (
            <div className="bg-surface rounded-lg p-6 shadow-card text-center">
              <TrendingUp className="w-8 h-8 text-gray-300 mx-auto mb-2" />
              <h3 className="font-medium text-gray-900 mb-1">Start Exploring</h3>
              <p className="text-gray-600 text-sm">
                Click on any trend to get AI-powered content suggestions
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Dashboard