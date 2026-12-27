export interface ErrorMessage {
  title: string;
  description: string;
  action: string | null;
}

export const ERROR_MESSAGES: Record<string, ErrorMessage> = {
  INVALID_URL: {
    title: "Invalid URL",
    description: "Please enter a full link starting with https://",
    action: "Try again"
  },
  NO_CONTENT: {
    title: "No Content Found",
    description: "We couldn't extract content from this page. Try another URL.",
    action: "Try different URL"
  },
  RSS_FAILED: {
    title: "RSS Error",
    description: "We couldn't read this RSS feed. Make sure it's a valid RSS or Atom feed.",
    action: "Try different feed"
  },
  ACCESS_BLOCKED: {
    title: "Access Blocked",
    description: "This website blocks automated access. Try using the direct RSS feed URL.",
    action: "Try RSS feed"
  },
  RATE_LIMIT: {
    title: "Limit Reached",
    description: "You've reached your free limit. Upgrade to generate more pins.",
    action: "View Plans"
  },
  NO_IMAGE: {
    title: "Image Missing",
    description: "No image detected. We'll use a stock image instead.",
    action: null
  },
  PARTIAL_FETCH: {
    title: "Partial Data",
    description: "Some content couldn't be extracted. You can edit before publishing.",
    action: null
  },
  NETWORK_ERROR: {
    title: "Network Error",
    description: "Could not connect to the server. Please check your internet connection.",
    action: "Retry"
  },
  TIMEOUT: {
    title: "Request Timeout",
    description: "The request took too long. The server might be slow or unresponsive.",
    action: "Try again"
  },
  AUTH_REQUIRED: {
    title: "Login Required",
    description: "Please log in to continue with this action.",
    action: "Log In"
  },
  GENERATION_FAILED: {
    title: "Generation Failed",
    description: "Failed to generate pins. Please try again.",
    action: "Retry"
  },
  SAVE_FAILED: {
    title: "Save Failed",
    description: "Could not save your changes. Please try again.",
    action: "Retry"
  }
};

export const getErrorMessage = (errorCode: keyof typeof ERROR_MESSAGES): ErrorMessage => {
  return ERROR_MESSAGES[errorCode] || {
    title: "Error",
    description: "Something went wrong. Please try again.",
    action: "Retry"
  };
};

// Helper to detect error type from error message
export const detectErrorType = (error: Error | string): keyof typeof ERROR_MESSAGES => {
  const message = typeof error === 'string' ? error : error.message;
  const lowerMessage = message.toLowerCase();

  if (lowerMessage.includes('403') || lowerMessage.includes('block') || lowerMessage.includes('forbidden')) {
    return 'ACCESS_BLOCKED';
  }
  if (lowerMessage.includes('404') || lowerMessage.includes('not found')) {
    return 'NO_CONTENT';
  }
  if (lowerMessage.includes('timeout') || lowerMessage.includes('timed out')) {
    return 'TIMEOUT';
  }
  if (lowerMessage.includes('network') || lowerMessage.includes('fetch')) {
    return 'NETWORK_ERROR';
  }
  if (lowerMessage.includes('rss') || lowerMessage.includes('feed') || lowerMessage.includes('xml')) {
    return 'RSS_FAILED';
  }
  if (lowerMessage.includes('limit') || lowerMessage.includes('quota')) {
    return 'RATE_LIMIT';
  }
  if (lowerMessage.includes('auth') || lowerMessage.includes('login') || lowerMessage.includes('unauthorized')) {
    return 'AUTH_REQUIRED';
  }

  return 'NO_CONTENT';
};
