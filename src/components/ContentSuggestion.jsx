import React, { useState } from 'react'
import { MessageCircle, Video, FileText, Heart, Bookmark, Copy, ExternalLink } from 'lucide-react'
import { useUser } from '../contexts/UserContext'

const ContentSuggestion = ({ idea, variant }) => {
  const { saveContentIdea } = useUser()
  const [isSaved, setIsSaved] = useState(false)
  const [isCopied, setIsCopied] = useState(false)

  const getIcon = () => {
    switch (variant) {
      case 'thread':
        return <MessageCircle className="w-5 h-5 text-blue-500" />
      case 'video':
        return <Video className="w-5 h-5 text-red-500" />
      case 'blog':
        return <FileText className="w-5 h-5 text-green-500" />
      default:
        return <MessageCircle className="w-5 h-5 text-gray-500" />
    }
  }

  const getReachColor = (reach) => {
    switch (reach?.toLowerCase()) {
      case 'high':
        return 'text-green-600 bg-green-50'
      case 'medium':
        return 'text-yellow-600 bg-yellow-50'
      case 'low':
        return 'text-gray-600 bg-gray-50'
      default:
        return 'text-gray-600 bg-gray-50'
    }
  }

  const handleSave = () => {
    saveContentIdea(idea)
    setIsSaved(true)
    setTimeout(() => setIsSaved(false), 2000)
  }

  const handleCopy = async () => {
    const content = `
${idea.suggestedAngle}

Content Format: ${idea.contentFormat}

Outline:
${Array.isArray(idea.outline) ? idea.outline.map((point, i) => `${i + 1}. ${point}`).join('\n') : idea.outline}

Hashtags: ${idea.hashtags?.join(' ') || ''}
    `.trim()

    try {
      await navigator.clipboard.writeText(content)
      setIsCopied(true)
      setTimeout(() => setIsCopied(false), 2000)
    } catch (error) {
      console.error('Failed to copy:', error)
    }
  }

  return (
    <div className="bg-surface rounded-lg p-5 shadow-card border border-gray-100 animate-slide-up">
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center space-x-2">
          {getIcon()}
          <span className="text-sm font-medium text-gray-700 capitalize">
            {idea.contentFormat || variant}
          </span>
        </div>
        
        <div className={`px-2 py-1 rounded text-xs font-medium ${getReachColor(idea.projectedReach)}`}>
          {idea.projectedReach} reach
        </div>
      </div>

      {/* Content */}
      <div className="space-y-3">
        <h4 className="font-semibold text-gray-900 leading-snug">
          {idea.suggestedAngle}
        </h4>

        {/* Outline */}
        {idea.outline && idea.outline.length > 0 && (
          <div className="space-y-2">
            <h5 className="text-sm font-medium text-gray-700">Outline:</h5>
            <ul className="space-y-1">
              {(Array.isArray(idea.outline) ? idea.outline : [idea.outline]).map((point, index) => (
                <li key={index} className="text-sm text-gray-600 flex items-start">
                  <span className="text-primary mr-2 font-medium">{index + 1}.</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Reasoning */}
        {idea.reasoning && (
          <div className="bg-gray-50 rounded-lg p-3">
            <h5 className="text-sm font-medium text-gray-700 mb-1">Why this works:</h5>
            <p className="text-sm text-gray-600">{idea.reasoning}</p>
          </div>
        )}

        {/* Hashtags */}
        {idea.hashtags && idea.hashtags.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {idea.hashtags.map((tag, index) => (
              <span
                key={index}
                className="px-2 py-1 bg-primary/10 text-primary text-xs rounded"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="flex items-center justify-between mt-4 pt-3 border-t border-gray-100">
        <div className="flex items-center space-x-2">
          <button
            onClick={handleSave}
            className={`p-2 rounded-lg transition-colors ${
              isSaved 
                ? 'bg-green-100 text-green-600' 
                : 'hover:bg-gray-100 text-gray-600'
            }`}
            title="Save idea"
          >
            <Bookmark className="w-4 h-4" />
          </button>
          
          <button
            onClick={handleCopy}
            className={`p-2 rounded-lg transition-colors ${
              isCopied 
                ? 'bg-blue-100 text-blue-600' 
                : 'hover:bg-gray-100 text-gray-600'
            }`}
            title="Copy to clipboard"
          >
            <Copy className="w-4 h-4" />
          </button>
        </div>

        <div className="text-xs text-gray-400">
          Generated {new Date(idea.createdAt).toLocaleTimeString()}
        </div>
      </div>
    </div>
  )
}

export default ContentSuggestion