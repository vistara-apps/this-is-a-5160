import axios from 'axios';

const DEXSCREENER_API_URL = 'https://api.dexscreener.com/latest';

/**
 * Search for tokens on DexScreener
 * @param {string} query - Search query (token name, symbol, or address)
 * @returns {Promise<Object>} Search results
 */
export const searchTokens = async (query) => {
  try {
    const response = await axios.get(`${DEXSCREENER_API_URL}/dex/search`, {
      params: { q: query }
    });
    return response.data;
  } catch (error) {
    console.error('Error searching tokens on DexScreener:', error);
    throw error;
  }
};

/**
 * Get token information by address
 * @param {string} tokenAddress - Token contract address
 * @returns {Promise<Object>} Token information
 */
export const getTokenByAddress = async (tokenAddress) => {
  try {
    const response = await axios.get(`${DEXSCREENER_API_URL}/dex/tokens/${tokenAddress}`);
    return response.data;
  } catch (error) {
    console.error(`Error fetching token ${tokenAddress} on DexScreener:`, error);
    throw error;
  }
};

/**
 * Get trading pair information
 * @param {string} pairAddress - Pair contract address
 * @returns {Promise<Object>} Pair information
 */
export const getPairByAddress = async (pairAddress) => {
  try {
    const response = await axios.get(`${DEXSCREENER_API_URL}/dex/pairs/${pairAddress}`);
    return response.data;
  } catch (error) {
    console.error(`Error fetching pair ${pairAddress} on DexScreener:`, error);
    throw error;
  }
};

/**
 * Get trending pairs on a specific chain
 * @param {string} chainId - Chain ID (e.g., 'ethereum', 'bsc', 'polygon')
 * @returns {Promise<Object>} Trending pairs
 */
export const getTrendingPairsByChain = async (chainId) => {
  try {
    const response = await axios.get(`${DEXSCREENER_API_URL}/dex/pairs/${chainId}`);
    return response.data;
  } catch (error) {
    console.error(`Error fetching trending pairs for chain ${chainId} on DexScreener:`, error);
    throw error;
  }
};

/**
 * Get multiple pairs by addresses
 * @param {Array<string>} pairAddresses - Array of pair addresses
 * @returns {Promise<Object>} Pairs information
 */
export const getMultiplePairsByAddresses = async (pairAddresses) => {
  try {
    const addressesString = pairAddresses.join(',');
    const response = await axios.get(`${DEXSCREENER_API_URL}/dex/pairs/multi/${addressesString}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching multiple pairs on DexScreener:', error);
    throw error;
  }
};

/**
 * Format DexScreener pair data into a standardized format for the app
 * @param {Array} pairsData - Raw pairs data from DexScreener
 * @returns {Array} Formatted market data
 */
export const formatDexScreenerData = (pairsData) => {
  if (!pairsData || !pairsData.pairs || !Array.isArray(pairsData.pairs)) {
    return [];
  }
  
  return pairsData.pairs.map(pair => {
    const baseToken = pair.baseToken || {};
    const quoteToken = pair.quoteToken || {};
    const priceChange = pair.priceChange || {};
    
    return {
      marketId: `${pair.chainId}_${pair.dexId}_${pair.pairAddress}`.toLowerCase(),
      symbol: `${baseToken.symbol}/${quoteToken.symbol}`,
      name: baseToken.name || 'Unknown Token',
      exchange: pair.dexId || 'Unknown DEX',
      price: parseFloat(pair.priceUsd) || 0,
      change24h: parseFloat(priceChange.h24) || 0,
      volume: formatLargeNumber(pair.volume?.h24 || 0),
      liquidity: formatLargeNumber(pair.liquidity?.usd || 0),
      fdv: formatLargeNumber(pair.fdv || 0),
      pairAddress: pair.pairAddress,
      baseTokenAddress: baseToken.address,
      quoteTokenAddress: quoteToken.address,
      chainId: pair.chainId,
      dexId: pair.dexId,
      url: pair.url,
      lastUpdated: new Date().toISOString(),
    };
  });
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

