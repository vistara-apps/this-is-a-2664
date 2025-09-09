import React from 'react'
import { 
  Sparkles, 
  Moon, 
  Sun, 
  RefreshCw, 
  User, 
  Settings,
  TrendingUp,
  Zap
} from 'lucide-react'

export function AppShell({ children, user, darkMode, onToggleDarkMode, onRefresh }) {
  return (
    <div className="min-h-screen bg-bg dark:bg-dark">
      {/* Header */}
      <header className="bg-surface dark:bg-dark-surface shadow-card dark:shadow-card-dark border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 gradient-bg rounded-lg flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900 dark:text-white">TrendSpark</h1>
                <p className="text-xs text-gray-500 dark:text-gray-400">Ignite your content</p>
              </div>
            </div>

            {/* Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <button className="flex items-center space-x-2 text-primary dark:text-dark-accent font-medium">
                <TrendingUp className="w-4 h-4" />
                <span>Trends</span>
              </button>
              <button className="flex items-center space-x-2 text-gray-600 dark:text-gray-300 hover:text-primary dark:hover:text-dark-accent transition-colors">
                <Zap className="w-4 h-4" />
                <span>Ideas</span>
              </button>
            </nav>

            {/* Actions */}
            <div className="flex items-center space-x-4">
              <button
                onClick={onRefresh}
                className="p-2 text-gray-600 dark:text-gray-300 hover:text-primary dark:hover:text-dark-accent transition-colors"
                title="Refresh trends"
              >
                <RefreshCw className="w-5 h-5" />
              </button>
              
              <button
                onClick={onToggleDarkMode}
                className="p-2 text-gray-600 dark:text-gray-300 hover:text-primary dark:hover:text-dark-accent transition-colors"
                title="Toggle theme"
              >
                {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>

              {user && (
                <div className="flex items-center space-x-3">
                  <div className="hidden sm:block text-right">
                    <p className="text-sm font-medium text-gray-900 dark:text-white">{user.email}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 capitalize">{user.subscriptionTier}</p>
                  </div>
                  <div className="w-8 h-8 bg-primary dark:bg-dark-accent rounded-full flex items-center justify-center">
                    <User className="w-4 h-4 text-white" />
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>
    </div>
  )
}