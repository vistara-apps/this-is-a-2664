import React, { createContext, useContext, useState } from 'react'
import { generateContentIdeas } from '../services/aiService'

const TrendsContext = createContext()

export const useTrends = () => {
  const context = useContext(TrendsContext)
  if (!context) {
    throw new Error('useTrends must be used within a TrendsProvider')
  }
  return context
}

// Mock trending data that simulates real Twitter trends
const mockTrends = [
  {
    topic: "AI in Education",
    hashtags: ["#AIEducation", "#EdTech", "#FutureOfLearning"],
    volume: 45200,
    momentum: "rising",
    relevanceScore: 0.92,
    category: "Technology",
    description: "Discussion about artificial intelligence transforming educational systems"
  },
  {
    topic: "Remote Work Productivity",
    hashtags: ["#RemoteWork", "#Productivity", "#WorkFromHome"],
    volume: 38900,
    momentum: "stable",
    relevanceScore: 0.88,
    category: "Business",
    description: "Tips and tools for maintaining productivity while working remotely"
  },
  {
    topic: "Climate Change Solutions",
    hashtags: ["#ClimateAction", "#Sustainability", "#GreenTech"],
    volume: 52100,
    momentum: "rising",
    relevanceScore: 0.85,
    category: "Environment",
    description: "Innovative solutions and technologies for addressing climate change"
  },
  {
    topic: "Cryptocurrency Regulation",
    hashtags: ["#CryptoRegulation", "#Bitcoin", "#Blockchain"],
    volume: 41300,
    momentum: "falling",
    relevanceScore: 0.79,
    category: "Finance",
    description: "Latest developments in cryptocurrency regulation worldwide"
  },
  {
    topic: "Mental Health Awareness",
    hashtags: ["#MentalHealth", "#Wellness", "#SelfCare"],
    volume: 67800,
    momentum: "rising",
    relevanceScore: 0.94,
    category: "Health",
    description: "Growing conversation around mental health support and awareness"
  },
  {
    topic: "Space Exploration",
    hashtags: ["#SpaceExploration", "#NASA", "#Mars"],
    volume: 29400,
    momentum: "stable",
    relevanceScore: 0.76,
    category: "Science",
    description: "Latest missions and discoveries in space exploration"
  }
]

export const TrendsProvider = ({ children }) => {
  const [trends, setTrends] = useState(mockTrends)
  const [filteredTrends, setFilteredTrends] = useState(mockTrends)
  const [selectedTrend, setSelectedTrend] = useState(null)
  const [contentIdeas, setContentIdeas] = useState([])
  const [isLoading, setIsLoading] = useState(false)

  const filterTrendsByNiche = (niches) => {
    if (!niches.length) {
      setFilteredTrends(trends)
      return
    }

    const filtered = trends.filter(trend => {
      return niches.some(niche => {
        const keywords = niche.keywords.map(k => k.toLowerCase())
        const trendText = `${trend.topic} ${trend.description} ${trend.hashtags.join(' ')}`.toLowerCase()
        return keywords.some(keyword => trendText.includes(keyword))
      })
    })

    setFilteredTrends(filtered)
  }

  const generateContentForTrend = async (trend, userNiches, apiKey) => {
    if (!apiKey) {
      throw new Error('OpenAI API key is required for content generation')
    }

    setIsLoading(true)
    try {
      const ideas = await generateContentIdeas(trend, userNiches, apiKey)
      setContentIdeas(ideas)
      setSelectedTrend(trend)
    } catch (error) {
      console.error('Error generating content ideas:', error)
      throw error
    } finally {
      setIsLoading(false)
    }
  }

  const refreshTrends = () => {
    // Simulate API refresh by shuffling and updating volumes
    const refreshedTrends = [...mockTrends].map(trend => ({
      ...trend,
      volume: Math.floor(trend.volume * (0.8 + Math.random() * 0.4)), // ±20% variance
      momentum: ['rising', 'stable', 'falling'][Math.floor(Math.random() * 3)]
    }))
    setTrends(refreshedTrends)
    setFilteredTrends(refreshedTrends)
  }

  const value = {
    trends: filteredTrends,
    selectedTrend,
    contentIdeas,
    isLoading,
    filterTrendsByNiche,
    generateContentForTrend,
    refreshTrends,
    setSelectedTrend
  }

  return (
    <TrendsContext.Provider value={value}>
      {children}
    </TrendsContext.Provider>
  )
}