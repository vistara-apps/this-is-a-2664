import React, { createContext, useContext, useState, useEffect } from 'react'

const UserContext = createContext()

export const useUser = () => {
  const context = useContext(UserContext)
  if (!context) {
    throw new Error('useUser must be used within a UserProvider')
  }
  return context
}

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState({
    userId: 'user_1',
    email: 'creator@example.com',
    subscriptionTier: 'free', // 'free' or 'pro'
    nichePreferences: [],
    savedContentIdeas: [],
    dailySearches: 0,
    maxDailySearches: 5 // Free tier limit
  })

  const [apiKey, setApiKey] = useState('')

  useEffect(() => {
    // Load user data from localStorage
    const savedUser = localStorage.getItem('trendspark_user')
    const savedApiKey = localStorage.getItem('trendspark_api_key')
    
    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }
    if (savedApiKey) {
      setApiKey(savedApiKey)
    }
  }, [])

  const updateUser = (updates) => {
    const updatedUser = { ...user, ...updates }
    setUser(updatedUser)
    localStorage.setItem('trendspark_user', JSON.stringify(updatedUser))
  }

  const saveApiKey = (key) => {
    setApiKey(key)
    localStorage.setItem('trendspark_api_key', key)
  }

  const addNichePreference = (niche) => {
    const newNiche = {
      nicheId: Date.now().toString(),
      userId: user.userId,
      nicheName: niche.name,
      keywords: niche.keywords,
      audienceDescription: niche.description
    }
    updateUser({
      nichePreferences: [...user.nichePreferences, newNiche]
    })
  }

  const saveContentIdea = (idea) => {
    const savedIdea = {
      ...idea,
      savedAt: new Date().toISOString()
    }
    updateUser({
      savedContentIdeas: [...user.savedContentIdeas, savedIdea]
    })
  }

  const incrementSearches = () => {
    updateUser({ dailySearches: user.dailySearches + 1 })
  }

  const canPerformSearch = () => {
    return user.subscriptionTier === 'pro' || user.dailySearches < user.maxDailySearches
  }

  const value = {
    user,
    apiKey,
    updateUser,
    saveApiKey,
    addNichePreference,
    saveContentIdea,
    incrementSearches,
    canPerformSearch
  }

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  )
}