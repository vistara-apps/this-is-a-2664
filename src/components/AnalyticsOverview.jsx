import React from 'react'
import { 
  TrendingUp, 
  Users, 
  Lightbulb, 
  Target,
  ArrowUpRight,
  ArrowDownRight,
  Minus
} from 'lucide-react'

export function AnalyticsOverview({ trends, contentIdeas, user }) {
  const totalTrends = trends.length
  const highRelevanceTrends = trends.filter(t => t.relevanceScore >= 80).length
  const avgRelevance = trends.length > 0 
    ? Math.round(trends.reduce((sum, t) => sum + t.relevanceScore, 0) / trends.length)
    : 0
  const totalIdeas = contentIdeas.length

  const metrics = [
    {
      label: 'Active Trends',
      value: totalTrends,
      change: '+12%',
      trend: 'up',
      icon: TrendingUp,
      color: 'text-blue-600 dark:text-blue-400'
    },
    {
      label: 'High Relevance',
      value: highRelevanceTrends,
      change: '+8%',
      trend: 'up',
      icon: Target,
      color: 'text-green-600 dark:text-green-400'
    },
    {
      label: 'Avg. Relevance',
      value: `${avgRelevance}%`,
      change: '+3%',
      trend: 'up',
      icon: Users,
      color: 'text-purple-600 dark:text-purple-400'
    },
    {
      label: 'Content Ideas',
      value: totalIdeas,
      change: '+25%',
      trend: 'up',
      icon: Lightbulb,
      color: 'text-orange-600 dark:text-orange-400'
    }
  ]

  const getTrendIcon = (trend) => {
    if (trend === 'up') return <ArrowUpRight className="w-3 h-3 text-green-500" />
    if (trend === 'down') return <ArrowDownRight className="w-3 h-3 text-red-500" />
    return <Minus className="w-3 h-3 text-gray-500" />
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {metrics.map((metric, index) => (
        <div
          key={index}
          className="bg-surface dark:bg-dark-surface rounded-lg shadow-card dark:shadow-card-dark p-6 border border-gray-100 dark:border-gray-700"
        >
          <div className="flex items-center justify-between mb-4">
            <div className={`p-2 rounded-lg bg-gray-100 dark:bg-gray-800 ${metric.color}`}>
              <metric.icon className="w-5 h-5" />
            </div>
            <div className="flex items-center space-x-1 text-sm">
              {getTrendIcon(metric.trend)}
              <span className={`${
                metric.trend === 'up' 
                  ? 'text-green-600 dark:text-green-400' 
                  : metric.trend === 'down'
                  ? 'text-red-600 dark:text-red-400'
                  : 'text-gray-600 dark:text-gray-400'
              }`}>
                {metric.change}
              </span>
            </div>
          </div>
          
          <div>
            <p className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
              {metric.value}
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {metric.label}
            </p>
          </div>
        </div>
      ))}
    </div>
  )
}