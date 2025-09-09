import React, { useState } from 'react'
import { Search, TrendingUp, Settings, User, Zap, Crown } from 'lucide-react'
import { useUser } from '../contexts/UserContext'
import SettingsModal from './SettingsModal'

const AppShell = ({ children }) => {
  const { user } = useUser()
  const [showSettings, setShowSettings] = useState(false)

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="glass-effect border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 trend-gradient rounded-lg flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">TrendSpark</h1>
                <p className="text-xs text-gray-500">Ignite your content</p>
              </div>
            </div>

            {/* Navigation */}
            <nav className="hidden md:flex items-center space-x-6">
              <button className="flex items-center space-x-2 text-gray-700 hover:text-primary transition-colors">
                <TrendingUp className="w-4 h-4" />
                <span>Trends</span>
              </button>
              <button className="flex items-center space-x-2 text-gray-700 hover:text-primary transition-colors">
                <Search className="w-4 h-4" />
                <span>Discover</span>
              </button>
            </nav>

            {/* User Menu */}
            <div className="flex items-center space-x-4">
              {/* Subscription Badge */}
              <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                user.subscriptionTier === 'pro' 
                  ? 'bg-accent text-white flex items-center space-x-1'
                  : 'bg-gray-100 text-gray-600'
              }`}>
                {user.subscriptionTier === 'pro' && <Crown className="w-3 h-3" />}
                <span>{user.subscriptionTier === 'pro' ? 'Pro' : 'Free'}</span>
              </div>

              {/* Usage indicator for free users */}
              {user.subscriptionTier === 'free' && (
                <div className="text-xs text-gray-500">
                  {user.dailySearches}/{user.maxDailySearches} searches
                </div>
              )}

              <button
                onClick={() => setShowSettings(true)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <Settings className="w-5 h-5 text-gray-600" />
              </button>

              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <User className="w-5 h-5 text-gray-600" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 md:px-6 py-6">
        {children}
      </main>

      {/* Settings Modal */}
      {showSettings && (
        <SettingsModal onClose={() => setShowSettings(false)} />
      )}
    </div>
  )
}

export default AppShell