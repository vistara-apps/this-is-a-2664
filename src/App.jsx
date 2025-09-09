import React, { useState, useEffect } from 'react'
import AppShell from './components/AppShell'
import Dashboard from './components/Dashboard'
import Onboarding from './components/Onboarding'
import { UserProvider } from './contexts/UserContext'
import { TrendsProvider } from './contexts/TrendsContext'

function App() {
  const [isOnboarded, setIsOnboarded] = useState(false)

  useEffect(() => {
    // Check if user has completed onboarding
    const onboardingComplete = localStorage.getItem('trendspark_onboarded')
    setIsOnboarded(!!onboardingComplete)
  }, [])

  const handleOnboardingComplete = () => {
    localStorage.setItem('trendspark_onboarded', 'true')
    setIsOnboarded(true)
  }

  return (
    <UserProvider>
      <TrendsProvider>
        <div className="min-h-screen bg-bg">
          {!isOnboarded ? (
            <Onboarding onComplete={handleOnboardingComplete} />
          ) : (
            <AppShell>
              <Dashboard />
            </AppShell>
          )}
        </div>
      </TrendsProvider>
    </UserProvider>
  )
}

export default App