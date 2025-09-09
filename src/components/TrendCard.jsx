import React from 'react'
import { TrendingUp, TrendingDown, Minus, ArrowUpRight } from 'lucide-react'

const TrendCard = ({ trend, variant = 'detailed', onClick, isSelected, canClick = true }) => {
  const getMomentumIcon = (momentum) => {
    switch (momentum) {
      case 'rising':
        return <TrendingUp className="w-4 h-4 text-green-500" />
      case 'falling':
        return <TrendingDown className="w-4 h-4 text-red-500" />
      default:
        return <Minus className="w-4 h-4 text-gray-400" />
    }
  }

  const getMomentumColor = (momentum) => {
    switch (momentum) {
      case 'rising':
        return 'text-green-600 bg-green-50'
      case 'falling':
        return 'text-red-600 bg-red-50'
      default:
        return 'text-gray-600 bg-gray-50'
    }
  }

  const formatVolume = (volume) => {
    if (volume >= 1000000) {
      return `${(volume / 1000000).toFixed(1)}M`
    } else if (volume >= 1000) {
      return `${(volume / 1000).toFixed(1)}K`
    }
    return volume.toString()
  }

  if (variant === 'compact') {
    return (
      <button
        onClick={onClick}
        disabled={!canClick}
        className={`w-full text-left p-4 rounded-lg border transition-all ${
          isSelected 
            ? 'border-primary bg-primary/5' 
            : 'border-gray-200 bg-surface hover:border-gray-300'
        } ${!canClick ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
      >
        <div className="flex items-center justify-between">
          <div className="flex-1 min-w-0">
            <h4 className="font-medium text-gray-900 truncate">{trend.topic}</h4>
            <p className="text-sm text-gray-600 mt-1">{formatVolume(trend.volume)} mentions</p>
          </div>
          <div className="ml-2 flex items-center space-x-2">
            {getMomentumIcon(trend.momentum)}
            <ArrowUpRight className="w-4 h-4 text-gray-400" />
          </div>
        </div>
      </button>
    )
  }

  return (
    <button
      onClick={onClick}
      disabled={!canClick}
      className={`w-full text-left p-6 rounded-lg border transition-all animate-slide-up ${
        isSelected 
          ? 'border-primary bg-primary/5 shadow-lg' 
          : 'border-gray-200 bg-surface hover:border-gray-300 hover:shadow-card'
      } ${!canClick ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-gray-900 text-lg mb-1">{trend.topic}</h3>
          <p className="text-gray-600 text-sm">{trend.description}</p>
        </div>
        
        <div className="ml-4 flex flex-col items-end space-y-2">
          <div className={`px-2 py-1 rounded-full text-xs font-medium flex items-center space-x-1 ${getMomentumColor(trend.momentum)}`}>
            {getMomentumIcon(trend.momentum)}
            <span className="capitalize">{trend.momentum}</span>
          </div>
          
          {trend.relevanceScore && (
            <div className="text-xs text-gray-500">
              {Math.round(trend.relevanceScore * 100)}% relevant
            </div>
          )}
        </div>
      </div>

      {/* Metrics */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-4">
          <div>
            <span className="text-2xl font-bold text-gray-900">{formatVolume(trend.volume)}</span>
            <span className="text-sm text-gray-500 ml-1">mentions</span>
          </div>
          
          <div className="h-6 w-px bg-gray-200"></div>
          
          <div>
            <span className="text-sm text-gray-500">Category:</span>
            <span className="text-sm font-medium text-gray-900 ml-1">{trend.category}</span>
          </div>
        </div>
        
        <ArrowUpRight className="w-5 h-5 text-gray-400" />
      </div>

      {/* Hashtags */}
      <div className="flex flex-wrap gap-2">
        {trend.hashtags.map((tag, index) => (
          <span
            key={index}
            className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-md"
          >
            {tag}
          </span>
        ))}
      </div>
    </button>
  )
}

export default TrendCard