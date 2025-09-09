import React, { useState, useEffect } from 'react'
import { AppShell } from './components/AppShell'
import { Dashboard } from './components/Dashboard'
import { OnboardingModal } from './components/OnboardingModal'
import { TrendService } from './services/TrendService'
import { ContentService } from './services/ContentService'

function App() {
  const [user, setUser] = useState(null)
  const [trends, setTrends] = useState([])
  const [contentIdeas, setContentIdeas] = useState([])
  const [loading, setLoading] = useState(false)
  const [showOnboarding, setShowOnboarding] = useState(true)
  const [darkMode, setDarkMode] = useState(false)

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [darkMode])

  const handleUserSetup = async (userData) => {
    setUser(userData)
    setShowOnboarding(false)
    await loadTrends(userData.nichePreferences)
  }

  const loadTrends = async (niches) => {
    setLoading(true)
    try {
      const trendData = await TrendService.getTrendingTopics(niches)
      setTrends(trendData)
    } catch (error) {
      console.error('Failed to load trends:', error)
    } finally {
      setLoading(false)
    }
  }

  const generateContentIdeas = async (trend) => {
    setLoading(true)
    try {
      const ideas = await ContentService.generateContentAngles(trend, user.nichePreferences)
      setContentIdeas(prev => [...prev, ...ideas])
    } catch (error) {
      console.error('Failed to generate content ideas:', error)
    } finally {
      setLoading(false)
    }
  }

  const refreshTrends = () => {
    if (user) {
      loadTrends(user.nichePreferences)
    }
  }

  return (
    <div className="min-h-screen bg-bg dark:bg-dark transition-colors duration-300">
      <AppShell 
        user={user} 
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode(!darkMode)}
        onRefresh={refreshTrends}
      >
        <Dashboard 
          trends={trends}
          contentIdeas={contentIdeas}
          loading={loading}
          onGenerateContent={generateContentIdeas}
          user={user}
        />
      </AppShell>
      
      {showOnboarding && (
        <OnboardingModal onComplete={handleUserSetup} />
      )}
    </div>
  )
}

export default App