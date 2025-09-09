import OpenAI from 'openai'

export class ContentService {
  static openai = new OpenAI({
    apiKey: import.meta.env.VITE_OPENAI_API_KEY || 'demo-key',
    baseURL: "https://openrouter.ai/api/v1",
    dangerouslyAllowBrowser: true,
  })

  static async generateContentAngles(trend, niches = []) {
    try {
      // If no API key, return mock data
      if (!import.meta.env.VITE_OPENAI_API_KEY || import.meta.env.VITE_OPENAI_API_KEY === 'demo-key') {
        return this.getMockContentIdeas(trend)
      }

      const nicheContext = niches.map(n => n.nicheName).join(', ')
      
      const prompt = `
        Generate 3 unique content ideas for the trending topic: "${trend.topic}"
        
        Context: ${trend.description}
        Target niches: ${nicheContext}
        
        For each idea, provide:
        1. A specific content angle or hook
        2. Suggested format (Twitter thread, video script, or blog post)
        3. Estimated engagement potential
        4. Time to create
        
        Make ideas actionable and tailored to the specified niches.
        Return as JSON array with fields: suggestedAngle, contentFormat, projectedReach, engagement, timeToCreate
      `

      const response = await this.openai.chat.completions.create({
        model: 'google/gemini-2.0-flash-001',
        messages: [{ role: 'user', content: prompt }],
        temperature: 0.8,
        max_tokens: 1000
      })

      const content = response.choices[0].message.content
      const ideas = JSON.parse(content)
      
      return ideas.map((idea, index) => ({
        id: Date.now() + index,
        trendTopic: trend.topic,
        ...idea,
        createdAt: new Date().toISOString()
      }))
    } catch (error) {
      console.error('Error generating content ideas:', error)
      return this.getMockContentIdeas(trend)
    }
  }

  static getMockContentIdeas(trend) {
    const formats = ['thread', 'video', 'blog']
    const angles = [
      `"5 ways ${trend.topic} will change your daily routine"`,
      `"The surprising truth about ${trend.topic} that no one talks about"`,
      `"How to leverage ${trend.topic} for your business in 2024"`,
      `"My ${trend.topic} experiment: What I learned in 30 days"`,
      `"The biggest mistakes people make with ${trend.topic}"`
    ]

    return [1, 2, 3].map((i) => ({
      id: Date.now() + i,
      trendTopic: trend.topic,
      suggestedAngle: angles[Math.floor(Math.random() * angles.length)],
      contentFormat: formats[Math.floor(Math.random() * formats.length)],
      projectedReach: `${(Math.random() * 10 + 1).toFixed(1)}K`,
      engagement: `${(Math.random() * 5 + 2).toFixed(1)}%`,
      timeToCreate: `${Math.floor(Math.random() * 30 + 10)} min`,
      createdAt: new Date().toISOString()
    }))
  }
}