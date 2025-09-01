import axios from 'axios';

const VISTARA_API_URL = 'https://agents.vistara.dev/api';
const VISTARA_API_KEY = import.meta.env.VITE_VISTARA_API_KEY || 'demo-key-for-testing';

/**
 * Creates a CrewAI agent through the Vistara.dev HTTP wrapper
 * @param {Object} agentConfig - Configuration for the agent
 * @returns {Promise<Object>} - The created agent
 */
export const createAgent = async (agentConfig) => {
  try {
    const response = await axios.post(`${VISTARA_API_URL}/agents`, agentConfig, {
      headers: {
        'Authorization': `Bearer ${VISTARA_API_KEY}`,
        'Content-Type': 'application/json',
      },
    });
    return response.data;
  } catch (error) {
    console.error('Error creating CrewAI agent:', error);
    throw error;
  }
};

/**
 * Creates a CrewAI task through the Vistara.dev HTTP wrapper
 * @param {Object} taskConfig - Configuration for the task
 * @returns {Promise<Object>} - The created task
 */
export const createTask = async (taskConfig) => {
  try {
    const response = await axios.post(`${VISTARA_API_URL}/tasks`, taskConfig, {
      headers: {
        'Authorization': `Bearer ${VISTARA_API_KEY}`,
        'Content-Type': 'application/json',
      },
    });
    return response.data;
  } catch (error) {
    console.error('Error creating CrewAI task:', error);
    throw error;
  }
};

/**
 * Creates a CrewAI crew through the Vistara.dev HTTP wrapper
 * @param {Object} crewConfig - Configuration for the crew
 * @returns {Promise<Object>} - The created crew
 */
export const createCrew = async (crewConfig) => {
  try {
    const response = await axios.post(`${VISTARA_API_URL}/crews`, crewConfig, {
      headers: {
        'Authorization': `Bearer ${VISTARA_API_KEY}`,
        'Content-Type': 'application/json',
      },
    });
    return response.data;
  } catch (error) {
    console.error('Error creating CrewAI crew:', error);
    throw error;
  }
};

/**
 * Runs a CrewAI crew through the Vistara.dev HTTP wrapper
 * @param {string} crewId - ID of the crew to run
 * @param {Object} inputs - Input data for the crew run
 * @returns {Promise<Object>} - The result of the crew run
 */
export const runCrew = async (crewId, inputs = {}) => {
  try {
    const response = await axios.post(`${VISTARA_API_URL}/crews/${crewId}/run`, inputs, {
      headers: {
        'Authorization': `Bearer ${VISTARA_API_KEY}`,
        'Content-Type': 'application/json',
      },
    });
    return response.data;
  } catch (error) {
    console.error('Error running CrewAI crew:', error);
    throw error;
  }
};

/**
 * Gets the status of a CrewAI crew run
 * @param {string} runId - ID of the crew run
 * @returns {Promise<Object>} - The status of the crew run
 */
export const getRunStatus = async (runId) => {
  try {
    const response = await axios.get(`${VISTARA_API_URL}/runs/${runId}`, {
      headers: {
        'Authorization': `Bearer ${VISTARA_API_KEY}`,
      },
    });
    return response.data;
  } catch (error) {
    console.error('Error getting CrewAI run status:', error);
    throw error;
  }
};

/**
 * Creates a predefined market analysis crew
 * @returns {Promise<string>} - The ID of the created crew
 */
export const createMarketAnalysisCrew = async () => {
  // Create market analyst agent
  const marketAnalyst = await createAgent({
    name: "Market Analyst",
    role: "Expert in analyzing cryptocurrency market trends and patterns",
    goal: "Provide accurate market analysis and trading insights",
    backstory: "A seasoned market analyst with years of experience in cryptocurrency trading",
    llm: {
      provider: "openai",
      model: "gpt-4-turbo",
      temperature: 0.7
    },
    tools: ["web_search", "calculator"]
  });

  // Create trading strategist agent
  const tradingStrategist = await createAgent({
    name: "Trading Strategist",
    role: "Expert in developing trading strategies based on market analysis",
    goal: "Create effective trading strategies that maximize profit while managing risk",
    backstory: "A professional trader who has developed numerous successful trading strategies",
    llm: {
      provider: "openai",
      model: "gpt-4-turbo",
      temperature: 0.5
    },
    tools: ["calculator"]
  });

  // Create market analysis task
  const analyzeMarketTask = await createTask({
    name: "Analyze Market",
    description: "Analyze current market conditions and identify key trends",
    expected_output: "A comprehensive analysis of current market conditions with key trends identified",
    agent_id: marketAnalyst.id
  });

  // Create strategy development task
  const developStrategyTask = await createTask({
    name: "Develop Strategy",
    description: "Develop a trading strategy based on market analysis",
    expected_output: "A detailed trading strategy with entry/exit points and risk management",
    agent_id: tradingStrategist.id,
    dependencies: [analyzeMarketTask.id]
  });

  // Create the crew
  const crew = await createCrew({
    name: "Market Analysis Crew",
    description: "A crew that analyzes market conditions and develops trading strategies",
    tasks: [analyzeMarketTask.id, developStrategyTask.id],
    agents: [marketAnalyst.id, tradingStrategist.id],
    verbose: true
  });

  return crew.id;
};

/**
 * Runs a market analysis with the predefined crew
 * @param {Object} marketData - Market data to analyze
 * @returns {Promise<Object>} - The result of the market analysis
 */
export const runMarketAnalysis = async (marketData) => {
  try {
    // Create the crew if it doesn't exist yet
    const crewId = await createMarketAnalysisCrew();
    
    // Run the crew with the market data
    const run = await runCrew(crewId, { marketData });
    
    // Poll for the result
    let result = await getRunStatus(run.id);
    while (result.status !== 'completed' && result.status !== 'failed') {
      await new Promise(resolve => setTimeout(resolve, 5000)); // Wait 5 seconds
      result = await getRunStatus(run.id);
    }
    
    if (result.status === 'failed') {
      throw new Error('Market analysis failed');
    }
    
    return result.output;
  } catch (error) {
    console.error('Error running market analysis:', error);
    throw error;
  }
};

/**
 * Generates a trading recommendation using CrewAI
 * @param {string} query - User query about trading
 * @param {Object} context - Context data for the recommendation
 * @returns {Promise<string>} - The trading recommendation
 */
export const generateTradingRecommendation = async (query, context = {}) => {
  try {
    // Create a custom crew for this specific recommendation
    const advisor = await createAgent({
      name: "Trading Advisor",
      role: "Expert in providing personalized trading recommendations",
      goal: "Provide accurate and helpful trading advice based on user queries",
      backstory: "A professional trading advisor with years of experience helping clients make informed decisions",
      llm: {
        provider: "openai",
        model: "gpt-4-turbo",
        temperature: 0.7
      },
      tools: ["web_search", "calculator"]
    });
    
    const advisoryTask = await createTask({
      name: "Generate Trading Recommendation",
      description: `Generate a trading recommendation based on the user query: "${query}"`,
      expected_output: "A detailed trading recommendation with rationale and risk assessment",
      agent_id: advisor.id,
      context: JSON.stringify(context)
    });
    
    const crew = await createCrew({
      name: "Trading Advisory Crew",
      description: "A crew that generates personalized trading recommendations",
      tasks: [advisoryTask.id],
      agents: [advisor.id],
      verbose: true
    });
    
    // Run the crew
    const run = await runCrew(crew.id);
    
    // Poll for the result
    let result = await getRunStatus(run.id);
    while (result.status !== 'completed' && result.status !== 'failed') {
      await new Promise(resolve => setTimeout(resolve, 5000)); // Wait 5 seconds
      result = await getRunStatus(run.id);
    }
    
    if (result.status === 'failed') {
      throw new Error('Failed to generate trading recommendation');
    }
    
    return result.output;
  } catch (error) {
    console.error('Error generating trading recommendation:', error);
    return 'I apologize, but I cannot generate a trading recommendation at this time. Please try again later.';
  }
};

