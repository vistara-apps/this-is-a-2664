import React, { useState } from 'react'
import { 
  TrendingUp, 
  Users, 
  Clock, 
  Hash, 
  Zap,
  BarChart3,
  ArrowUpRight
} from 'lucide-react'

export function TrendCard({ trend, variant = 'detailed', onGenerateContent }) {
  const [generating, setGenerating] = useState(false)

  const handleGenerateContent = async () => {
    setGenerating(true)
    try {
      await onGenerateContent(trend)
    } finally {
      setGenerating(false)
    }
  }

  const getRelevanceColor = (score) => {
    if (score >= 80) return 'text-green-600 bg-green-100 dark:bg-green-900/30'
    if (score >= 60) return 'text-yellow-600 bg-yellow-100 dark:bg-yellow-900/30'
    return 'text-red-600 bg-red-100 dark:bg-red-900/30'
  }

  const getMomentumIcon = (momentum) => {
    if (momentum === 'rising') return <ArrowUpRight className="w-3 h-3 text-green-500" />
    if (momentum === 'stable') return <BarChart3 className="w-3 h-3 text-blue-500" />
    return <TrendingUp className="w-3 h-3 text-orange-500" />
  }

  if (variant === 'compact') {
    return (
      <div className="trend-card bg-surface dark:bg-dark-surface rounded-lg shadow-card dark:shadow-card-dark p-4 border border-gray-100 dark:border-gray-700">
        <div className="flex items-center justify-between">
          <div className="flex-1 min-w-0">
            <div className="flex items-center space-x-2 mb-2">
              <Hash className="w-4 h-4 text-gray-400" />
              <h3 className="font-semibold text-gray-900 dark:text-white truncate">{trend.topic}</h3>
              {getMomentumIcon(trend.momentum)}
            </div>
            <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400">
              <span className="flex items-center">
                <Users className="w-3 h-3 mr-1" />
                {trend.engagement?.toLocaleString() || '0'}
              </span>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getRelevanceColor(trend.relevanceScore)}`}>
                {trend.relevanceScore}%
              </span>
            </div>
          </div>
          <button
            onClick={handleGenerateContent}
            disabled={generating}
            className="ml-4 flex items-center space-x-1 bg-primary dark:bg-dark-accent text-white px-3 py-1 rounded-md text-sm hover:opacity-90 transition-opacity disabled:opacity-50"
          >
            <Zap className="w-3 h-3" />
            <span>{generating ? 'Generating...' : 'Generate'}</span>
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="trend-card bg-surface dark:bg-dark-surface rounded-lg shadow-card dark:shadow-card-dark p-6 border border-gray-100 dark:border-gray-700">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-2">
            <Hash className="w-5 h-5 text-primary dark:text-dark-accent" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{trend.topic}</h3>
            {getMomentumIcon(trend.momentum)}
          </div>
          <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
            {trend.description || 'Trending topic gaining momentum across social platforms'}
          </p>
        </div>
        <div className={`px-3 py-1 rounded-full text-sm font-medium ${getRelevanceColor(trend.relevanceScore)}`}>
          {trend.relevanceScore}% match
        </div>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="text-center">
          <div className="flex items-center justify-center space-x-1 text-gray-500 dark:text-gray-400 mb-1">
            <Users className="w-4 h-4" />
            <span className="text-xs">Engagement</span>
          </div>
          <p className="text-lg font-semibold text-gray-900 dark:text-white">
            {trend.engagement?.toLocaleString() || '2.1K'}
          </p>
        </div>
        <div className="text-center">
          <div className="flex items-center justify-center space-x-1 text-gray-500 dark:text-gray-400 mb-1">
            <TrendingUp className="w-4 h-4" />
            <span className="text-xs">Velocity</span>
          </div>
          <p className="text-lg font-semibold text-gray-900 dark:text-white">
            +{trend.velocity || '24'}%
          </p>
        </div>
        <div className="text-center">
          <div className="flex items-center justify-center space-x-1 text-gray-500 dark:text-gray-400 mb-1">
            <Clock className="w-4 h-4" />
            <span className="text-xs">Peak Time</span>
          </div>
          <p className="text-sm font-medium text-gray-900 dark:text-white">
            {trend.peakTime || '2h ago'}
          </p>
        </div>
      </div>

      {/* Keywords */}
      {trend.keywords && trend.keywords.length > 0 && (
        <div className="mb-6">
          <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">Related Keywords</p>
          <div className="flex flex-wrap gap-2">
            {trend.keywords.slice(0, 4).map((keyword, index) => (
              <span
                key={index}
                className="bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-2 py-1 rounded-md text-xs"
              >
                {keyword}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Action Button */}
      <button
        onClick={handleGenerateContent}
        disabled={generating}
        className="w-full flex items-center justify-center space-x-2 bg-primary dark:bg-dark-accent text-white py-3 rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <Zap className="w-4 h-4" />
        <span>{generating ? 'Generating Ideas...' : 'Generate Content Ideas'}</span>
      </button>
    </div>
  )
}