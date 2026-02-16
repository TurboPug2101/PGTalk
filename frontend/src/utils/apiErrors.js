/**
 * API Error Handler
 * Provides consistent error handling across the application
 */

export class APIError extends Error {
  constructor(message, status = null, details = null) {
    super(message);
    this.name = 'APIError';
    this.status = status;
    this.details = details;
  }
}

/**
 * Parse API errors and return user-friendly messages
 */
export const parseAPIError = (error) => {
  if (error instanceof APIError) {
    return {
      message: error.message,
      status: error.status,
      details: error.details,
    };
  }

  if (error instanceof Response) {
    return {
      message: `HTTP ${error.status}: ${error.statusText}`,
      status: error.status,
    };
  }

  if (error instanceof TypeError) {
    return {
      message: 'Network error. Please check your connection.',
      status: 'NETWORK_ERROR',
    };
  }

  return {
    message: error.message || 'An unexpected error occurred',
    status: 'UNKNOWN_ERROR',
  };
};

/**
 * Retry API call with exponential backoff
 */
export const retryAPICall = async (
  apiFunction,
  maxRetries = 3,
  delayMs = 1000
) => {
  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      return await apiFunction();
    } catch (error) {
      if (attempt === maxRetries) {
        throw error;
      }

      // Only retry on network errors, not validation errors
      if (error instanceof TypeError || error.status >= 500) {
        const delay = delayMs * Math.pow(2, attempt - 1);
        console.warn(
          `API call failed (attempt ${attempt}/${maxRetries}), retrying in ${delay}ms...`
        );
        await new Promise((resolve) => setTimeout(resolve, delay));
      } else {
        throw error;
      }
    }
  }
};
