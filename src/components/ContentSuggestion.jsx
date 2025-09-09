import React, { useState } from 'react'
import { 
  MessageSquare, 
  Video, 
  FileText, 
  Copy, 
  Heart, 
  BarChart3,
  Clock,
  Target
} from 'lucide-react'

export function ContentSuggestion({ idea, variant = 'thread' }) {
  const [liked, setLiked] = useState(false)
  const [copied, setCopied] = useState(false)

  const getVariantIcon = () => {
    switch (variant) {
      case 'video': return <Video className="w-4 h-4" />
      case 'blog': return <FileText className="w-4 h-4" />
      default: return <MessageSquare className="w-4 h-4" />
    }
  }

  const getVariantColor = () => {
    switch (variant) {
      case 'video': return 'bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400'
      case 'blog': return 'bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400'
      default: return 'bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400'
    }
  }

  const getVariantLabel = () => {
    switch (variant) {
      case 'video': return 'Video Script'
      case 'blog': return 'Blog Post'
      default: return 'Thread'
    }
  }

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(idea.suggestedAngle)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error('Failed to copy:', err)
    }
  }

  return (
    <div className="bg-gray-50 dark:bg-gray-800/50 rounded-lg p-4 border border-gray-200 dark:border-gray-700 hover:border-primary dark:hover:border-dark-accent transition-colors">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center space-x-2">
          <div className={`p-1.5 rounded-md ${getVariantColor()}`}>
            {getVariantIcon()}
          </div>
          <span className="text-sm font-medium text-gray-900 dark:text-white">
            {getVariantLabel()}
          </span>
        </div>
        <div className="flex items-center space-x-1">
          <button
            onClick={() => setLiked(!liked)}
            className={`p-1 rounded ${liked ? 'text-red-500' : 'text-gray-400 hover:text-red-500'} transition-colors`}
          >
            <Heart className={`w-4 h-4 ${liked ? 'fill-current' : ''}`} />
          </button>
          <button
            onClick={handleCopy}
            className="p-1 text-gray-400 hover:text-primary dark:hover:text-dark-accent transition-colors"
            title="Copy content"
          >
            <Copy className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="mb-3">
        <h4 className="font-medium text-gray-900 dark:text-white text-sm mb-2">
          {idea.trendTopic}
        </h4>
        <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
          {idea.suggestedAngle}
        </p>
      </div>

      {/* Metrics */}
      <div className="flex items-center space-x-4 text-xs text-gray-500 dark:text-gray-400">
        <div className="flex items-center space-x-1">
          <BarChart3 className="w-3 h-3" />
          <span>{idea.projectedReach || '2.1K'} reach</span>
        </div>
        <div className="flex items-center space-x-1">
          <Target className="w-3 h-3" />
          <span>{idea.engagement || '4.2'}% engagement</span>
        </div>
        <div className="flex items-center space-x-1">
          <Clock className="w-3 h-3" />
          <span>{idea.timeToCreate || '15'} min</span>
        </div>
      </div>

      {copied && (
        <div className="mt-2 text-xs text-green-600 dark:text-green-400">
          ✓ Copied to clipboard
        </div>
      )}
    </div>
  )
}