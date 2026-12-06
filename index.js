/**
 * Retries an async function with exponential backoff.
 * 
 * @param {Function} fn - The async function to retry.
 * @param {object} [options] - Configuration options.
 * @param {number} [options.maxRetries=3] - Maximum number of retries.
 * @param {number} [options.baseDelayMs=1000] - Initial delay in ms (default 1 second).
 * @param {Function} [options.shouldRetry] - Custom function to decide if an error is retryable.
 * @returns {Promise<any>} - The result of the successful function call.
 */
async function retry(fn, options = {}) {
  const maxRetries = options.maxRetries || 3;
  const baseDelayMs = options.baseDelayMs || 1000;
  
  // By default, retry on network errors or 5xx/429 status codes
  const shouldRetry = options.shouldRetry || ((error) => {
    if (error.status >= 500 || error.status === 429) return true;
    if (error.code === 'ECONNRESET' || error.code === 'ETIMEDOUT') return true;
    return false; // Don't retry 400s (Bad Request), 401s (Unauthorized), etc.
  });

  let attempt = 0;

  while (true) {
    try {
      // Try to run the function
      return await fn();
    } catch (error) {
      attempt++;

      // If we've reached the max retries, or the error isn't retryable, throw it.
      if (attempt > maxRetries || !shouldRetry(error)) {
        throw error;
      }

      // Calculate exponential backoff: 1s, 2s, 4s, 8s...
      // We add a bit of random "jitter" so multiple servers don't retry at the exact same millisecond.
      const jitter = Math.random() * 100; 
      const delay = (baseDelayMs * Math.pow(2, attempt - 1)) + jitter;

      // Wait before the next attempt
      await new Promise((resolve) => setTimeout(resolve, delay));
    }
  }
}

module.exports = { retry };
