import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENROUTER_API_KEY || 'demo-key-for-testing',
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
});

export const generateAIResponse = async (message, context = {}) => {
  try {
    const response = await openai.chat.completions.create({
      model: 'google/gemini-2.0-flash-001',
      messages: [
        {
          role: 'system',
          content: `You are AlphaFlow AI, an expert trading assistant. You help users with market analysis, trading decisions, and portfolio management. 
          
          Current market context: ${JSON.stringify(context.markets || [])}
          User preferences: ${JSON.stringify(context.userPreferences || [])}
          
          Provide helpful, accurate trading advice while being clear about risks. Keep responses concise and actionable.`
        },
        {
          role: 'user',
          content: message
        }
      ],
      max_tokens: 500,
      temperature: 0.7,
    });

    return response.choices[0]?.message?.content || 'I apologize, but I cannot process your request right now.';
  } catch (error) {
    console.error('OpenAI API Error:', error);
    return 'I apologize, but I cannot access real-time AI responses right now. Please try again later.';
  }
};

export const generateMarketInsight = async (marketData) => {
  try {
    const response = await openai.chat.completions.create({
      model: 'google/gemini-2.0-flash-001',
      messages: [
        {
          role: 'system',
          content: 'You are a market analysis AI. Generate concise trading insights based on market data.'
        },
        {
          role: 'user',
          content: `Analyze this market data and provide a trading insight: ${JSON.stringify(marketData)}`
        }
      ],
      max_tokens: 200,
      temperature: 0.6,
    });

    return response.choices[0]?.message?.content || 'Market analysis unavailable';
  } catch (error) {
    console.error('Market insight generation error:', error);
    return 'Market analysis unavailable at this time.';
  }
};