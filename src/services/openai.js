import OpenAI from 'openai';
import { generateTradingRecommendation } from './crewai';

// Initialize OpenAI client with API key
const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY || import.meta.env.VITE_OPENROUTER_API_KEY || 'demo-key-for-testing',
  baseURL: import.meta.env.VITE_OPENROUTER_API_KEY ? "https://openrouter.ai/api/v1" : undefined,
  dangerouslyAllowBrowser: true,
});

/**
 * Generate an AI response using OpenAI API
 * @param {string} message - User message
 * @param {Object} context - Context data for the response
 * @param {boolean} useCrewAI - Whether to use CrewAI for more complex analysis
 * @returns {Promise<string>} AI response
 */
export const generateAIResponse = async (message, context = {}, useCrewAI = false) => {
  try {
    // For complex trading questions, use CrewAI for more sophisticated analysis
    if (useCrewAI && message.toLowerCase().includes('trading') || 
        message.toLowerCase().includes('strategy') || 
        message.toLowerCase().includes('invest')) {
      try {
        const crewAIResponse = await generateTradingRecommendation(message, context);
        return crewAIResponse;
      } catch (crewError) {
        console.error('CrewAI Error:', crewError);
        // Fall back to OpenAI if CrewAI fails
      }
    }
    
    // Use OpenAI API for standard responses
    const response = await openai.chat.completions.create({
      model: import.meta.env.VITE_OPENROUTER_API_KEY ? 'google/gemini-2.0-flash-001' : 'gpt-4-turbo',
      messages: [
        {
          role: 'system',
          content: `You are AlphaFlow AI, an expert trading assistant. You help users with market analysis, trading decisions, and portfolio management. 
          
          Current market context: ${JSON.stringify(context.markets || [])}
          User preferences: ${JSON.stringify(context.userPreferences || [])}
          
          Provide helpful, accurate trading advice while being clear about risks. Keep responses concise and actionable.
          
          When discussing cryptocurrencies, include relevant data like price trends, market cap, and trading volume when available.
          
          Always remind users that cryptocurrency trading involves significant risks and that your analysis is not financial advice.`
        },
        {
          role: 'user',
          content: message
        }
      ],
      max_tokens: 800,
      temperature: 0.7,
    });

    return response.choices[0]?.message?.content || 'I apologize, but I cannot process your request right now.';
  } catch (error) {
    console.error('AI Response Generation Error:', error);
    return 'I apologize, but I cannot access real-time AI responses right now. Please try again later.';
  }
};

/**
 * Generate market insights based on market data
 * @param {Object} marketData - Market data to analyze
 * @param {boolean} useCrewAI - Whether to use CrewAI for more sophisticated analysis
 * @returns {Promise<string>} Market insight
 */
export const generateMarketInsight = async (marketData, useCrewAI = false) => {
  try {
    // For more sophisticated market analysis, use CrewAI
    if (useCrewAI) {
      try {
        const { runMarketAnalysis } = await import('./crewai');
        const crewAIInsight = await runMarketAnalysis(marketData);
        return crewAIInsight;
      } catch (crewError) {
        console.error('CrewAI Market Analysis Error:', crewError);
        // Fall back to OpenAI if CrewAI fails
      }
    }
    
    // Use OpenAI API for standard market insights
    const response = await openai.chat.completions.create({
      model: import.meta.env.VITE_OPENROUTER_API_KEY ? 'google/gemini-2.0-flash-001' : 'gpt-4-turbo',
      messages: [
        {
          role: 'system',
          content: `You are a market analysis AI specializing in cryptocurrency trading. 
          Generate concise, data-driven trading insights based on market data.
          
          Focus on:
          1. Key price movements and their significance
          2. Support and resistance levels
          3. Volume analysis and what it indicates
          4. Market sentiment indicators
          5. Potential catalysts affecting prices
          
          Keep your analysis concise, factual, and actionable. Include specific numbers and percentages when relevant.
          Always note the confidence level of your analysis and any significant risks.`
        },
        {
          role: 'user',
          content: `Analyze this market data and provide a trading insight: ${JSON.stringify(marketData)}`
        }
      ],
      max_tokens: 400,
      temperature: 0.6,
    });

    return response.choices[0]?.message?.content || 'Market analysis unavailable';
  } catch (error) {
    console.error('Market insight generation error:', error);
    return 'Market analysis unavailable at this time.';
  }
};

/**
 * Generate personalized trading strategy based on user preferences and market data
 * @param {Object} userPreferences - User trading preferences
 * @param {Object} marketData - Current market data
 * @returns {Promise<string>} Personalized trading strategy
 */
export const generateTradingStrategy = async (userPreferences, marketData) => {
  try {
    const response = await openai.chat.completions.create({
      model: import.meta.env.VITE_OPENROUTER_API_KEY ? 'google/gemini-2.0-flash-001' : 'gpt-4-turbo',
      messages: [
        {
          role: 'system',
          content: `You are a professional trading strategist. Create a personalized trading strategy based on the user's preferences and current market conditions.
          
          The strategy should include:
          1. Entry and exit criteria
          2. Risk management rules
          3. Position sizing recommendations
          4. Specific assets to focus on
          5. Timeframe considerations
          
          Be specific and actionable while acknowledging market risks.`
        },
        {
          role: 'user',
          content: `Create a trading strategy based on these preferences: ${JSON.stringify(userPreferences)}
          Current market data: ${JSON.stringify(marketData)}`
        }
      ],
      max_tokens: 800,
      temperature: 0.7,
    });

    return response.choices[0]?.message?.content || 'Unable to generate trading strategy at this time.';
  } catch (error) {
    console.error('Trading strategy generation error:', error);
    return 'Trading strategy generation unavailable at this time.';
  }
};
