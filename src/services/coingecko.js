import axios from 'axios';

const COINGECKO_API_URL = 'https://api.coingecko.com/api/v3';
const COINGECKO_PRO_API_URL = 'https://pro-api.coingecko.com/api/v3';
const COINGECKO_API_KEY = import.meta.env.VITE_COINGECKO_API_KEY;

// Determine which API URL to use based on whether an API key is available
const apiUrl = COINGECKO_API_KEY ? COINGECKO_PRO_API_URL : COINGECKO_API_URL;

// Helper function to create request headers
const getHeaders = () => {
  const headers = {
    'Accept': 'application/json',
    'Content-Type': 'application/json',
  };
  
  if (COINGECKO_API_KEY) {
    headers['x-cg-pro-api-key'] = COINGECKO_API_KEY;
  }
  
  return headers;
};

/**
 * Get global cryptocurrency market data
 * @returns {Promise<Object>} Global market data
 */
export const getGlobalMarketData = async () => {
  try {
    const response = await axios.get(`${apiUrl}/global`, {
      headers: getHeaders()
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching global market data:', error);
    throw error;
  }
};

/**
 * Get trending coins on CoinGecko
 * @returns {Promise<Array>} List of trending coins
 */
export const getTrendingCoins = async () => {
  try {
    const response = await axios.get(`${apiUrl}/search/trending`, {
      headers: getHeaders()
    });
    return response.data.coins;
  } catch (error) {
    console.error('Error fetching trending coins:', error);
    throw error;
  }
};

/**
 * Get price data for multiple coins
 * @param {Array<string>} coinIds - Array of coin IDs (e.g., ['bitcoin', 'ethereum'])
 * @param {string} currency - Currency to get prices in (default: 'usd')
 * @param {boolean} includeMarketCap - Whether to include market cap data
 * @param {boolean} include24hVol - Whether to include 24h volume data
 * @param {boolean} include24hChange - Whether to include 24h price change data
 * @returns {Promise<Object>} Price data for requested coins
 */
export const getMultipleCoinsPrice = async (
  coinIds,
  currency = 'usd',
  includeMarketCap = true,
  include24hVol = true,
  include24hChange = true
) => {
  try {
    const params = {
      ids: coinIds.join(','),
      vs_currencies: currency,
      include_market_cap: includeMarketCap,
      include_24hr_vol: include24hVol,
      include_24hr_change: include24hChange,
      include_last_updated_at: true,
    };
    
    const response = await axios.get(`${apiUrl}/simple/price`, {
      params,
      headers: getHeaders()
    });
    
    return response.data;
  } catch (error) {
    console.error('Error fetching multiple coins price:', error);
    throw error;
  }
};

/**
 * Get detailed data for a specific coin
 * @param {string} coinId - Coin ID (e.g., 'bitcoin')
 * @param {boolean} localization - Include localized data
 * @param {boolean} tickers - Include ticker data
 * @param {boolean} marketData - Include market data
 * @param {boolean} communityData - Include community data
 * @param {boolean} developerData - Include developer data
 * @returns {Promise<Object>} Detailed coin data
 */
export const getCoinData = async (
  coinId,
  localization = false,
  tickers = true,
  marketData = true,
  communityData = true,
  developerData = true
) => {
  try {
    const params = {
      localization,
      tickers,
      market_data: marketData,
      community_data: communityData,
      developer_data: developerData,
    };
    
    const response = await axios.get(`${apiUrl}/coins/${coinId}`, {
      params,
      headers: getHeaders()
    });
    
    return response.data;
  } catch (error) {
    console.error(`Error fetching data for coin ${coinId}:`, error);
    throw error;
  }
};

/**
 * Get historical market data for a specific coin
 * @param {string} coinId - Coin ID (e.g., 'bitcoin')
 * @param {string} currency - Currency to get prices in (default: 'usd')
 * @param {number} days - Number of days of data to retrieve (1, 7, 14, 30, 90, 180, 365, max)
 * @param {string} interval - Data interval (daily, hourly)
 * @returns {Promise<Object>} Historical market data
 */
export const getCoinMarketChart = async (
  coinId,
  currency = 'usd',
  days = 30,
  interval = 'daily'
) => {
  try {
    const params = {
      vs_currency: currency,
      days,
      interval,
    };
    
    const response = await axios.get(`${apiUrl}/coins/${coinId}/market_chart`, {
      params,
      headers: getHeaders()
    });
    
    return response.data;
  } catch (error) {
    console.error(`Error fetching market chart for coin ${coinId}:`, error);
    throw error;
  }
};

/**
 * Search for coins, categories, and markets
 * @param {string} query - Search query
 * @returns {Promise<Object>} Search results
 */
export const searchCoins = async (query) => {
  try {
    const params = {
      query,
    };
    
    const response = await axios.get(`${apiUrl}/search`, {
      params,
      headers: getHeaders()
    });
    
    return response.data;
  } catch (error) {
    console.error(`Error searching for ${query}:`, error);
    throw error;
  }
};

/**
 * Get list of supported coins
 * @param {boolean} includePlatform - Include platform contract addresses
 * @returns {Promise<Array>} List of supported coins
 */
export const getCoinsList = async (includePlatform = false) => {
  try {
    const params = {
      include_platform: includePlatform,
    };
    
    const response = await axios.get(`${apiUrl}/coins/list`, {
      params,
      headers: getHeaders()
    });
    
    return response.data;
  } catch (error) {
    console.error('Error fetching coins list:', error);
    throw error;
  }
};

/**
 * Get market data for coins (paginated)
 * @param {string} currency - Currency to get prices in (default: 'usd')
 * @param {number} page - Page number for pagination
 * @param {number} perPage - Number of results per page
 * @param {string} order - Sort order (market_cap_desc, market_cap_asc, volume_desc, volume_asc, id_desc, id_asc)
 * @param {string} category - Filter by coin category
 * @returns {Promise<Array>} Market data for coins
 */
export const getCoinsMarkets = async (
  currency = 'usd',
  page = 1,
  perPage = 100,
  order = 'market_cap_desc',
  category = ''
) => {
  try {
    const params = {
      vs_currency: currency,
      page,
      per_page: perPage,
      order,
      sparkline: false,
    };
    
    if (category) {
      params.category = category;
    }
    
    const response = await axios.get(`${apiUrl}/coins/markets`, {
      params,
      headers: getHeaders()
    });
    
    return response.data;
  } catch (error) {
    console.error('Error fetching coins markets:', error);
    throw error;
  }
};

/**
 * Format CoinGecko data into a standardized format for the app
 * @param {Array} coinsData - Raw coins data from CoinGecko
 * @returns {Array} Formatted market data
 */
export const formatCoinGeckoData = (coinsData) => {
  return coinsData.map(coin => ({
    marketId: coin.id,
    symbol: coin.symbol.toUpperCase() + '/USD',
    name: coin.name,
    exchange: 'CoinGecko',
    price: coin.current_price,
    change24h: coin.price_change_percentage_24h || 0,
    volume: formatLargeNumber(coin.total_volume),
    marketCap: formatLargeNumber(coin.market_cap),
    image: coin.image,
    rank: coin.market_cap_rank,
    high24h: coin.high_24h,
    low24h: coin.low_24h,
    priceChangeAmount24h: coin.price_change_24h,
    lastUpdated: coin.last_updated,
  }));
};

/**
 * Helper function to format large numbers (e.g., 1200000 -> 1.2M)
 * @param {number} num - Number to format
 * @returns {string} Formatted number
 */
const formatLargeNumber = (num) => {
  if (num === null || num === undefined) return 'N/A';
  
  if (num >= 1e12) return (num / 1e12).toFixed(1) + 'T';
  if (num >= 1e9) return (num / 1e9).toFixed(1) + 'B';
  if (num >= 1e6) return (num / 1e6).toFixed(1) + 'M';
  if (num >= 1e3) return (num / 1e3).toFixed(1) + 'K';
  
  return num.toString();
};

