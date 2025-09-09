// Mock Twitter/X trend discovery service
export class TrendService {
  static async getTrendingTopics(niches = []) {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    const mockTrends = [
      {
        id: 1,
        topic: 'AI-powered productivity tools',
        description: 'New wave of AI applications helping remote workers boost productivity and streamline workflows.',
        relevanceScore: 92,
        engagement: 15420,
        velocity: 34,
        momentum: 'rising',
        peakTime: '2h ago',
        keywords: ['AI', 'productivity', 'automation', 'remote work'],
        platform: 'twitter',
        createdAt: new Date().toISOString()
      },
      {
        id: 2,
        topic: 'Sustainable fashion trends',
        description: 'Growing movement towards eco-friendly clothing brands and circular fashion economy.',
        relevanceScore: 78,
        engagement: 8920,
        velocity: 28,
        momentum: 'rising',
        peakTime: '4h ago',
        keywords: ['sustainable', 'fashion', 'eco-friendly', 'circular economy'],
        platform: 'twitter',
        createdAt: new Date().toISOString()
      },
      {
        id: 3,
        topic: 'Web3 gaming revolution',
        description: 'Blockchain-based games are reshaping the gaming industry with play-to-earn mechanics.',
        relevanceScore: 85,
        engagement: 22150,
        velocity: 45,
        momentum: 'rising',
        peakTime: '1h ago',
        keywords: ['Web3', 'gaming', 'blockchain', 'NFT', 'play-to-earn'],
        platform: 'twitter',
        createdAt: new Date().toISOString()
      },
      {
        id: 4,
        topic: 'Mental health awareness',
        description: 'Increased focus on workplace mental health and employee wellbeing programs.',
        relevanceScore: 72,
        engagement: 12780,
        velocity: 22,
        momentum: 'stable',
        peakTime: '6h ago',
        keywords: ['mental health', 'wellness', 'workplace', 'employee benefits'],
        platform: 'twitter',
        createdAt: new Date().toISOString()
      },
      {
        id: 5,
        topic: 'Electric vehicle adoption',
        description: 'Rapid growth in EV sales and charging infrastructure development worldwide.',
        relevanceScore: 88,
        engagement: 18640,
        velocity: 38,
        momentum: 'rising',
        peakTime: '3h ago',
        keywords: ['electric vehicles', 'EV', 'sustainability', 'charging infrastructure'],
        platform: 'twitter',
        createdAt: new Date().toISOString()
      },
      {
        id: 6,
        topic: 'Creator economy monetization',
        description: 'New platforms and tools helping content creators diversify income streams.',
        relevanceScore: 91,
        engagement: 25300,
        velocity: 52,
        momentum: 'rising',
        peakTime: '30m ago',
        keywords: ['creator economy', 'monetization', 'content creators', 'income streams'],
        platform: 'twitter',
        createdAt: new Date().toISOString()
      }
    ]

    // Filter trends based on niche relevance
    const relevantTrends = mockTrends.filter(trend => {
      if (niches.length === 0) return true
      
      return niches.some(niche => {
        const nicheKeywords = [niche.nicheName.toLowerCase(), ...niche.keywords.map(k => k.toLowerCase())]
        const trendKeywords = trend.keywords.map(k => k.toLowerCase())
        
        return nicheKeywords.some(nicheKeyword => 
          trendKeywords.some(trendKeyword => 
            trendKeyword.includes(nicheKeyword) || nicheKeyword.includes(trendKeyword)
          ) || 
          trend.topic.toLowerCase().includes(nicheKeyword) ||
          trend.description.toLowerCase().includes(nicheKeyword)
        )
      })
    })

    // Boost relevance scores for niche-matched trends
    return relevantTrends.map(trend => ({
      ...trend,
      relevanceScore: Math.min(100, trend.relevanceScore + (Math.random() * 10))
    })).sort((a, b) => b.relevanceScore - a.relevanceScore)
  }
}