import React, { useState } from 'react'
import { ArrowRight, Zap, TrendingUp, Brain, BarChart3 } from 'lucide-react'
import { useUser } from '../contexts/UserContext'
import NicheInput from './NicheInput'

const Onboarding = ({ onComplete }) => {
  const { saveApiKey, addNichePreference } = useUser()
  const [step, setStep] = useState(1)
  const [apiKey, setApiKey] = useState('')
  const [niches, setNiches] = useState([])

  const handleApiKeySubmit = () => {
    if (apiKey.trim()) {
      saveApiKey(apiKey.trim())
      setStep(2)
    }
  }

  const handleNicheAdd = (niche) => {
    addNichePreference(niche)
    setNiches([...niches, niche])
  }

  const handleComplete = () => {
    onComplete()
  }

  const features = [
    {
      icon: TrendingUp,
      title: "Real-time Trend Discovery",
      description: "Scan X (Twitter) for trending topics relevant to your niche"
    },
    {
      icon: Brain,
      title: "AI-Powered Content Ideas",
      description: "Get tailored content suggestions with specific angles and formats"
    },
    {
      icon: BarChart3,
      title: "Content Velocity Forecasting",
      description: "Estimate potential reach and engagement for your content ideas"
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/10 via-bg to-accent/10 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full">
        {step === 1 && (
          <div className="text-center animate-fade-in">
            {/* Welcome Section */}
            <div className="mb-8">
              <div className="w-16 h-16 trend-gradient rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Zap className="w-8 h-8 text-white" />
              </div>
              <h1 className="text-display text-gray-900 mb-2">Welcome to TrendSpark</h1>
              <p className="text-xl text-gray-600">Ignite your content with trending ideas, tailored for you</p>
            </div>

            {/* Features */}
            <div className="grid gap-6 mb-8">
              {features.map((feature, index) => (
                <div key={index} className="bg-surface rounded-lg p-6 shadow-card text-left">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                      <feature.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">{feature.title}</h3>
                      <p className="text-gray-600 text-sm">{feature.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* API Key Setup */}
            <div className="bg-surface rounded-lg p-6 shadow-card mb-6">
              <h3 className="font-semibold text-gray-900 mb-2">Connect Your OpenAI API</h3>
              <p className="text-gray-600 text-sm mb-4">
                To generate AI-powered content ideas, we need your OpenAI API key. This stays secure in your browser.
              </p>
              
              <div className="space-y-4">
                <input
                  type="password"
                  placeholder="Enter your OpenAI API key"
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                />
                
                <div className="text-xs text-gray-500 text-left">
                  <p>Don't have an API key? <a href="https://platform.openai.com/api-keys" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Get one here</a></p>
                  <p className="mt-1">Your API key is stored locally and never sent to our servers.</p>
                </div>
              </div>
            </div>

            <button
              onClick={handleApiKeySubmit}
              disabled={!apiKey.trim()}
              className="w-full bg-primary text-white py-3 px-6 rounded-lg font-medium hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center space-x-2"
            >
              <span>Continue to Niche Setup</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="text-center animate-fade-in">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Define Your Content Niches</h2>
            <p className="text-gray-600 mb-8">
              Help us understand your audience so we can find the most relevant trending topics for you.
            </p>

            <div className="bg-surface rounded-lg p-6 shadow-card mb-6">
              <NicheInput
                variant="multi"
                onNicheAdd={handleNicheAdd}
                placeholder="e.g., AI & Technology, Digital Marketing, Remote Work"
              />
              
              {niches.length > 0 && (
                <div className="mt-6">
                  <h4 className="font-medium text-gray-900 mb-3">Your Niches:</h4>
                  <div className="space-y-2">
                    {niches.map((niche, index) => (
                      <div key={index} className="bg-gray-50 rounded-lg p-3 text-left">
                        <h5 className="font-medium text-gray-900">{niche.name}</h5>
                        <p className="text-sm text-gray-600">{niche.description}</p>
                        <div className="flex flex-wrap gap-1 mt-2">
                          {niche.keywords.map((keyword, kIndex) => (
                            <span key={kIndex} className="px-2 py-1 bg-primary/10 text-primary text-xs rounded">
                              {keyword}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="flex space-x-4">
              <button
                onClick={handleComplete}
                className="flex-1 bg-gray-100 text-gray-700 py-3 px-6 rounded-lg font-medium hover:bg-gray-200 transition-colors"
              >
                {niches.length > 0 ? 'Start with Current Niches' : 'Skip for Now'}
              </button>
              
              {niches.length > 0 && (
                <button
                  onClick={handleComplete}
                  className="flex-1 bg-primary text-white py-3 px-6 rounded-lg font-medium hover:bg-primary/90 transition-colors flex items-center justify-center space-x-2"
                >
                  <span>Start Discovering Trends</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Onboarding