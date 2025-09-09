import OpenAI from 'openai'

export const generateContentIdeas = async (trend, userNiches, apiKey) => {
  if (!apiKey) {
    throw new Error('OpenAI API key is required')
  }

  const openai = new OpenAI({
    apiKey: apiKey,
    baseURL: "https://openrouter.ai/api/v1",
    dangerouslyAllowBrowser: true,
  })

  const nicheContext = userNiches.length > 0 
    ? `User's niches: ${userNiches.map(n => `${n.nicheName} (${n.audienceDescription})`).join(', ')}`
    : 'General audience'

  const prompt = `
As a content strategy expert, generate 3 unique content ideas for the trending topic "${trend.topic}" (${trend.description}).

Context:
- Trend volume: ${trend.volume.toLocaleString()} mentions
- Momentum: ${trend.momentum}
- Hashtags: ${trend.hashtags.join(', ')}
- Target audience: ${nicheContext}

For each idea, provide:
1. Content format (Twitter thread, video script, or blog post)
2. Specific angle/hook
3. Brief outline (3-4 key points)
4. Projected engagement potential (High/Medium/Low)
5. Why this angle works for the trend

Format as JSON array with objects containing: contentFormat, angle, outline, projectedReach, reasoning
`

  try {
    const completion = await openai.chat.completions.create({
      model: "google/gemini-2.0-flash-001",
      messages: [
        {
          role: "system",
          content: "You are a content strategy expert who creates viral content ideas. Always respond with valid JSON."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      temperature: 0.8,
      max_tokens: 1500
    })

    const responseText = completion.choices[0].message.content.trim()
    
    // Clean up response to extract JSON
    const jsonMatch = responseText.match(/\[[\s\S]*\]/)
    if (!jsonMatch) {
      throw new Error('Invalid response format from AI')
    }

    const ideas = JSON.parse(jsonMatch[0])
    
    // Ensure each idea has the required fields and add metadata
    return ideas.map((idea, index) => ({
      ideaId: `idea_${Date.now()}_${index}`,
      trendTopic: trend.topic,
      suggestedAngle: idea.angle || idea.hook,
      contentFormat: idea.contentFormat,
      outline: idea.outline || [],
      projectedReach: idea.projectedReach || 'Medium',
      reasoning: idea.reasoning || '',
      createdAt: new Date().toISOString(),
      hashtags: trend.hashtags
    }))
  } catch (error) {
    console.error('Error calling OpenAI API:', error)
    
    // Fallback with mock data if API fails
    return [
      {
        ideaId: `idea_${Date.now()}_1`,
        trendTopic: trend.topic,
        suggestedAngle: `5 Ways ${trend.topic} is Changing Everything`,
        contentFormat: 'Twitter thread',
        outline: [
          'Hook: Bold prediction about the trend',
          'Current state vs future state',
          'Real examples and case studies',
          'Actionable tips for readers',
          'Call to action for engagement'
        ],
        projectedReach: 'High',
        reasoning: 'List-based content performs well on Twitter, especially with numbered hooks',
        createdAt: new Date().toISOString(),
        hashtags: trend.hashtags
      },
      {
        ideaId: `idea_${Date.now()}_2`,
        trendTopic: trend.topic,
        suggestedAngle: `The Hidden Truth About ${trend.topic}`,
        contentFormat: 'Video script',
        outline: [
          'Controversial opening statement',
          'Common misconceptions revealed',
          'Behind-the-scenes insights',
          'Personal experience or case study'
        ],
        projectedReach: 'Medium',
        reasoning: 'Contrarian takes generate engagement and discussion',
        createdAt: new Date().toISOString(),
        hashtags: trend.hashtags
      }
    ]
  }
}