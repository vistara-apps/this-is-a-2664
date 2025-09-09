import React, { useState } from 'react'
import { NicheInput } from './NicheInput'
import { X, Sparkles, ArrowRight, CheckCircle } from 'lucide-react'

export function OnboardingModal({ onComplete }) {
  const [step, setStep] = useState(1)
  const [userData, setUserData] = useState({
    email: '',
    subscriptionTier: 'free',
    nichePreferences: []
  })

  const handleNext = () => {
    if (step < 3) {
      setStep(step + 1)
    } else {
      onComplete(userData)
    }
  }

  const handlePrevious = () => {
    if (step > 1) {
      setStep(step - 1)
    }
  }

  const isStepValid = () => {
    switch (step) {
      case 1: return userData.email.includes('@')
      case 2: return userData.nichePreferences.length > 0
      case 3: return true
      default: return false
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-surface dark:bg-dark-surface rounded-xl shadow-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="gradient-bg text-white p-6 rounded-t-xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                <Sparkles className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-xl font-bold">Welcome to TrendSpark</h2>
                <p className="text-white/80 text-sm">Let's get you started in 3 steps</p>
              </div>
            </div>
          </div>
          
          {/* Progress */}
          <div className="mt-6">
            <div className="flex items-center space-x-2">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    step >= i 
                      ? 'bg-white text-primary' 
                      : 'bg-white/20 text-white/60'
                  }`}>
                    {step > i ? <CheckCircle className="w-4 h-4" /> : i}
                  </div>
                  {i < 3 && (
                    <div className={`w-8 h-1 mx-2 rounded ${
                      step > i ? 'bg-white' : 'bg-white/20'
                    }`} />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          {step === 1 && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  Create Your Account
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Enter your email to get started with personalized trend discovery.
                </p>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={userData.email}
                    onChange={(e) => setUserData({ ...userData, email: e.target.value })}
                    placeholder="your@email.com"
                    className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary dark:focus:ring-dark-accent focus:border-transparent"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Subscription Plan
                  </label>
                  <div className="space-y-2">
                    <label className="flex items-center p-3 border border-gray-300 dark:border-gray-600 rounded-lg cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700">
                      <input
                        type="radio"
                        value="free"
                        checked={userData.subscriptionTier === 'free'}
                        onChange={(e) => setUserData({ ...userData, subscriptionTier: e.target.value })}
                        className="mr-3"
                      />
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">Free Plan</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">5 trend searches per day</p>
                      </div>
                    </label>
                    <label className="flex items-center p-3 border border-gray-300 dark:border-gray-600 rounded-lg cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700">
                      <input
                        type="radio"
                        value="pro"
                        checked={userData.subscriptionTier === 'pro'}
                        onChange={(e) => setUserData({ ...userData, subscriptionTier: e.target.value })}
                        className="mr-3"
                      />
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">Pro Plan - $10/month</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Unlimited searches + AI content angles</p>
                      </div>
                    </label>
                  </div>
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  Define Your Niche
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Tell us about your content focus so we can personalize trend recommendations.
                </p>
              </div>
              
              <NicheInput
                variant="multi"
                value={userData.nichePreferences}
                onChange={(niches) => setUserData({ ...userData, nichePreferences: niches })}
              />
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6 text-center">
              <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle className="w-8 h-8 text-green-600 dark:text-green-400" />
              </div>
              
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  You're All Set!
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  TrendSpark is now configured for your niches. Start discovering trending content ideas!
                </p>
              </div>

              <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 space-y-2">
                <p className="text-sm font-medium text-gray-900 dark:text-white">Your Setup:</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Email: {userData.email}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Plan: {userData.subscriptionTier}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Niches: {userData.nichePreferences.map(n => n.nicheName).join(', ')}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 pb-6">
          <div className="flex items-center justify-between">
            <button
              onClick={handlePrevious}
              disabled={step === 1}
              className="px-4 py-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Previous
            </button>
            
            <button
              onClick={handleNext}
              disabled={!isStepValid()}
              className="flex items-center space-x-2 bg-primary dark:bg-dark-accent text-white px-6 py-2 rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span>{step === 3 ? 'Get Started' : 'Next'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}