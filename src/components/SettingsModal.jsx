import React, { useState } from 'react'
import { X, Crown, Key, User, Trash2 } from 'lucide-react'
import { useUser } from '../contexts/UserContext'

const SettingsModal = ({ onClose }) => {
  const { user, updateUser, saveApiKey, apiKey } = useUser()
  const [newApiKey, setNewApiKey] = useState(apiKey)
  const [showApiKey, setShowApiKey] = useState(false)

  const handleSaveApiKey = () => {
    saveApiKey(newApiKey)
    alert('API key updated successfully!')
  }

  const handleUpgradeToPro = () => {
    updateUser({ subscriptionTier: 'pro' })
    alert('Upgraded to Pro! (Demo - no actual payment processed)')
  }

  const handleDowngradeToFree = () => {
    updateUser({ subscriptionTier: 'free', dailySearches: 0 })
    alert('Downgraded to Free tier')
  }

  const clearNiches = () => {
    if (window.confirm('Are you sure you want to clear all your niche preferences?')) {
      updateUser({ nichePreferences: [] })
    }
  }

  const clearSavedIdeas = () => {
    if (window.confirm('Are you sure you want to clear all saved content ideas?')) {
      updateUser({ savedContentIdeas: [] })
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-surface rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">Settings</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Account Section */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <User className="w-5 h-5 text-gray-600" />
              <h3 className="text-lg font-medium text-gray-900">Account</h3>
            </div>
            
            <div className="bg-gray-50 rounded-lg p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Email:</span>
                <span className="text-sm font-medium text-gray-900">{user.email}</span>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Subscription:</span>
                <div className="flex items-center space-x-2">
                  <span className={`px-2 py-1 rounded text-xs font-medium ${
                    user.subscriptionTier === 'pro' 
                      ? 'bg-accent text-white'
                      : 'bg-gray-200 text-gray-700'
                  }`}>
                    {user.subscriptionTier === 'pro' ? (
                      <>
                        <Crown className="w-3 h-3 inline mr-1" />
                        Pro
                      </>
                    ) : (
                      'Free'
                    )}
                  </span>
                  
                  {user.subscriptionTier === 'free' ? (
                    <button
                      onClick={handleUpgradeToPro}
                      className="text-xs text-primary hover:underline"
                    >
                      Upgrade
                    </button>
                  ) : (
                    <button
                      onClick={handleDowngradeToFree}
                      className="text-xs text-gray-500 hover:underline"
                    >
                      Downgrade
                    </button>
                  )}
                </div>
              </div>
              
              {user.subscriptionTier === 'free' && (
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Daily searches:</span>
                  <span className="text-sm text-gray-900">
                    {user.dailySearches}/{user.maxDailySearches}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* API Key Section */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Key className="w-5 h-5 text-gray-600" />
              <h3 className="text-lg font-medium text-gray-900">OpenAI API Key</h3>
            </div>
            
            <div className="space-y-3">
              <div className="relative">
                <input
                  type={showApiKey ? 'text' : 'password'}
                  placeholder="Enter your OpenAI API key"
                  value={newApiKey}
                  onChange={(e) => setNewApiKey(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary pr-20"
                />
                <button
                  type="button"
                  onClick={() => setShowApiKey(!showApiKey)}
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 text-xs text-gray-500 hover:text-gray-700"
                >
                  {showApiKey ? 'Hide' : 'Show'}
                </button>
              </div>
              
              <div className="flex space-x-2">
                <button
                  onClick={handleSaveApiKey}
                  disabled={newApiKey === apiKey}
                  className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-sm"
                >
                  Save API Key
                </button>
                
                <a
                  href="https://platform.openai.com/api-keys"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm"
                >
                  Get API Key
                </a>
              </div>
              
              <p className="text-xs text-gray-500">
                Your API key is stored locally in your browser and never sent to our servers.
              </p>
            </div>
          </div>

          {/* Data Management */}
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-4">Data Management</h3>
            
            <div className="space-y-3">
              <div className="flex items-center justify-between py-3 border-b border-gray-100">
                <div>
                  <h4 className="text-sm font-medium text-gray-900">Niche Preferences</h4>
                  <p className="text-xs text-gray-500">{user.nichePreferences.length} niches configured</p>
                </div>
                <button
                  onClick={clearNiches}
                  className="flex items-center space-x-1 text-red-600 hover:text-red-700 text-sm"
                >
                  <Trash2 className="w-4 h-4" />
                  <span>Clear</span>
                </button>
              </div>
              
              <div className="flex items-center justify-between py-3">
                <div>
                  <h4 className="text-sm font-medium text-gray-900">Saved Content Ideas</h4>
                  <p className="text-xs text-gray-500">{user.savedContentIdeas.length} ideas saved</p>
                </div>
                <button
                  onClick={clearSavedIdeas}
                  className="flex items-center space-x-1 text-red-600 hover:text-red-700 text-sm"
                >
                  <Trash2 className="w-4 h-4" />
                  <span>Clear</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-gray-200 bg-gray-50 rounded-b-lg">
          <button
            onClick={onClose}
            className="w-full bg-primary text-white py-2 px-4 rounded-lg font-medium hover:bg-primary/90 transition-colors"
          >
            Close Settings
          </button>
        </div>
      </div>
    </div>
  )
}

export default SettingsModal