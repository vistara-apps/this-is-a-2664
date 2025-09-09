import React, { useState } from 'react'
import { Plus, X } from 'lucide-react'

const NicheInput = ({ variant = 'single', onNicheAdd, placeholder }) => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    keywords: ['']
  })

  const handleKeywordChange = (index, value) => {
    const newKeywords = [...formData.keywords]
    newKeywords[index] = value
    setFormData({ ...formData, keywords: newKeywords })
  }

  const addKeyword = () => {
    setFormData({
      ...formData,
      keywords: [...formData.keywords, '']
    })
  }

  const removeKeyword = (index) => {
    const newKeywords = formData.keywords.filter((_, i) => i !== index)
    setFormData({ ...formData, keywords: newKeywords })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (!formData.name.trim()) return

    const niche = {
      name: formData.name.trim(),
      description: formData.description.trim(),
      keywords: formData.keywords.filter(k => k.trim()).map(k => k.trim())
    }

    onNicheAdd(niche)
    
    // Reset form
    setFormData({
      name: '',
      description: '',
      keywords: ['']
    })
  }

  if (variant === 'single') {
    return (
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          placeholder={placeholder || "Enter niche name"}
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
        />
        
        <button
          type="submit"
          disabled={!formData.name.trim()}
          className="w-full bg-primary text-white py-2 px-4 rounded-lg font-medium hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          Add Niche
        </button>
      </form>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Niche Name */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Niche Name *
        </label>
        <input
          type="text"
          placeholder="e.g., AI & Technology"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
          required
        />
      </div>

      {/* Description */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Audience Description
        </label>
        <textarea
          placeholder="Describe your target audience for this niche..."
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          rows={2}
          className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary resize-none"
        />
      </div>

      {/* Keywords */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Keywords
        </label>
        <div className="space-y-2">
          {formData.keywords.map((keyword, index) => (
            <div key={index} className="flex items-center space-x-2">
              <input
                type="text"
                placeholder="Enter a keyword"
                value={keyword}
                onChange={(e) => handleKeywordChange(index, e.target.value)}
                className="flex-1 px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
              />
              {formData.keywords.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeKeyword(index)}
                  className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          ))}
          
          <button
            type="button"
            onClick={addKeyword}
            className="flex items-center space-x-1 text-primary hover:text-primary/80 transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span className="text-sm">Add keyword</span>
          </button>
        </div>
      </div>

      <button
        type="submit"
        disabled={!formData.name.trim()}
        className="w-full bg-primary text-white py-2 px-4 rounded-lg font-medium hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center space-x-2"
      >
        <Plus className="w-4 h-4" />
        <span>Add Niche</span>
      </button>
    </form>
  )
}

export default NicheInput