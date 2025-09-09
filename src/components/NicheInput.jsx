import React, { useState } from 'react'
import { Plus, X, Tag } from 'lucide-react'

export function NicheInput({ variant = 'single', value = [], onChange }) {
  const [currentNiche, setCurrentNiche] = useState({ nicheName: '', keywords: '', audienceDescription: '' })

  const popularNiches = [
    'Technology', 'Business', 'Marketing', 'Health & Fitness', 'Personal Finance',
    'Education', 'Travel', 'Food & Cooking', 'Fashion', 'Gaming', 'Sports', 'Entertainment'
  ]

  const addNiche = () => {
    if (currentNiche.nicheName.trim()) {
      const newNiche = {
        nicheId: Date.now(),
        ...currentNiche,
        keywords: currentNiche.keywords.split(',').map(k => k.trim()).filter(k => k)
      }
      
      if (variant === 'single') {
        onChange([newNiche])
      } else {
        onChange([...value, newNiche])
      }
      
      setCurrentNiche({ nicheName: '', keywords: '', audienceDescription: '' })
    }
  }

  const removeNiche = (nicheId) => {
    onChange(value.filter(n => n.nicheId !== nicheId))
  }

  const addPopularNiche = (nicheName) => {
    const newNiche = {
      nicheId: Date.now(),
      nicheName,
      keywords: [],
      audienceDescription: ''
    }
    
    if (variant === 'single') {
      onChange([newNiche])
    } else {
      onChange([...value, newNiche])
    }
  }

  return (
    <div className="space-y-6">
      {/* Current Niches */}
      {value.length > 0 && (
        <div className="space-y-3">
          <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300">Your Niches</h4>
          <div className="space-y-2">
            {value.map((niche) => (
              <div
                key={niche.nicheId}
                className="flex items-center justify-between p-3 bg-primary/10 dark:bg-dark-accent/10 border border-primary/20 dark:border-dark-accent/20 rounded-lg"
              >
                <div className="flex-1">
                  <p className="font-medium text-gray-900 dark:text-white">{niche.nicheName}</p>
                  {niche.keywords && niche.keywords.length > 0 && (
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Keywords: {niche.keywords.join(', ')}
                    </p>
                  )}
                  {niche.audienceDescription && (
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Audience: {niche.audienceDescription}
                    </p>
                  )}
                </div>
                <button
                  onClick={() => removeNiche(niche.nicheId)}
                  className="p-1 text-gray-400 hover:text-red-500 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Add New Niche */}
      {(variant === 'multi' || value.length === 0) && (
        <div className="space-y-4">
          <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300">
            {value.length === 0 ? 'Add Your First Niche' : 'Add Another Niche'}
          </h4>
          
          <div className="space-y-3">
            <div>
              <label className="block text-sm text-gray-600 dark:text-gray-400 mb-1">Niche Name *</label>
              <input
                type="text"
                value={currentNiche.nicheName}
                onChange={(e) => setCurrentNiche({ ...currentNiche, nicheName: e.target.value })}
                placeholder="e.g., Technology, Health & Fitness"
                className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-2 focus:ring-primary dark:focus:ring-dark-accent focus:border-transparent"
              />
            </div>
            
            <div>
              <label className="block text-sm text-gray-600 dark:text-gray-400 mb-1">Keywords (optional)</label>
              <input
                type="text"
                value={currentNiche.keywords}
                onChange={(e) => setCurrentNiche({ ...currentNiche, keywords: e.target.value })}
                placeholder="AI, machine learning, startups (comma-separated)"
                className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-2 focus:ring-primary dark:focus:ring-dark-accent focus:border-transparent"
              />
            </div>
            
            <div>
              <label className="block text-sm text-gray-600 dark:text-gray-400 mb-1">Target Audience (optional)</label>
              <input
                type="text"
                value={currentNiche.audienceDescription}
                onChange={(e) => setCurrentNiche({ ...currentNiche, audienceDescription: e.target.value })}
                placeholder="e.g., Young professionals, Tech enthusiasts"
                className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md focus:ring-2 focus:ring-primary dark:focus:ring-dark-accent focus:border-transparent"
              />
            </div>
            
            <button
              onClick={addNiche}
              disabled={!currentNiche.nicheName.trim()}
              className="flex items-center space-x-2 bg-primary dark:bg-dark-accent text-white px-4 py-2 rounded-md hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Plus className="w-4 h-4" />
              <span>Add Niche</span>
            </button>
          </div>
        </div>
      )}

      {/* Popular Niches */}
      {value.length < 3 && (
        <div className="space-y-3">
          <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300">Or choose from popular niches</h4>
          <div className="flex flex-wrap gap-2">
            {popularNiches
              .filter(niche => !value.some(v => v.nicheName === niche))
              .map((niche) => (
              <button
                key={niche}
                onClick={() => addPopularNiche(niche)}
                className="flex items-center space-x-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-3 py-1 rounded-full text-sm hover:bg-primary/10 dark:hover:bg-dark-accent/10 hover:text-primary dark:hover:text-dark-accent transition-colors"
              >
                <Tag className="w-3 h-3" />
                <span>{niche}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}