// Error Handler Utility
// Handles API errors gracefully without exposing raw stack traces

import { AxiosError } from 'axios';

// Check if we're in development mode
const isDevelopment = import.meta.env?.MODE === 'development' || 
                      import.meta.env?.DEV === true;

export interface ErrorResponse {
  message: string;
  userMessage: string;
  statusCode?: number;
}

/**
 * Handles API errors and returns user-friendly messages
 * Never exposes raw stack traces or sensitive error details
 */
export const handleApiError = (error: unknown): ErrorResponse => {
  // Default error response
  const defaultError: ErrorResponse = {
    message: 'An unexpected error occurred',
    userMessage: 'Something went wrong. Please try again later.',
  };

  // Handle Axios errors
  if (isAxiosError(error)) {
    const axiosError = error as AxiosError<{message?: string}>;

    // Network error (no response from server)
    if (!axiosError.response) {
      return {
        message: 'Network error',
        userMessage: 'Unable to connect to the server. Please check your internet connection.',
      };
    }

    const statusCode = axiosError.response.status;
    const responseData = axiosError.response.data;

    // Handle different HTTP status codes
    switch (statusCode) {
      case 400:
        return {
          message: 'Bad request',
          userMessage: responseData?.message || 'Invalid request. Please check your input.',
          statusCode,
        };

      case 401:
        return {
          message: 'Unauthorized',
          userMessage: 'You are not authorized. Please log in again.',
          statusCode,
        };

      case 403:
        return {
          message: 'Forbidden',
          userMessage: 'You do not have permission to perform this action.',
          statusCode,
        };

      case 404:
        return {
          message: 'Not found',
          userMessage: 'The requested resource was not found.',
          statusCode,
        };

      case 409:
        return {
          message: 'Conflict',
          userMessage: responseData?.message || 'A conflict occurred with existing data.',
          statusCode,
        };

      case 422:
        return {
          message: 'Validation error',
          userMessage: responseData?.message || 'The data you submitted is invalid.',
          statusCode,
        };

      case 500:
        return {
          message: 'Internal server error',
          userMessage: 'A server error occurred. Please try again later.',
          statusCode,
        };

      case 503:
        return {
          message: 'Service unavailable',
          userMessage: 'The service is temporarily unavailable. Please try again later.',
          statusCode,
        };

      default:
        return {
          message: `HTTP ${statusCode} error`,
          userMessage: responseData?.message || 'An error occurred. Please try again.',
          statusCode,
        };
    }
  }

  // Handle generic JavaScript errors
  if (error instanceof Error) {
    // Log to console for debugging (only in development)
    if (isDevelopment) {
      console.error('Error:', error.message);
    }

    return {
      message: error.message,
      userMessage: 'An error occurred. Please try again.',
    };
  }

  return defaultError;
};

/**
 * Type guard to check if error is an Axios error
 */
const isAxiosError = (error: unknown): error is AxiosError => {
  return (error as AxiosError).isAxiosError === true;
};

/**
 * Logs errors safely without exposing sensitive information
 * In production, this could send to an error tracking service
 */
export const logError = (
  error: unknown,
  context?: string
): void => {
  const errorResponse = handleApiError(error);

  // Only log detailed errors in development
  if (isDevelopment) {
    console.error(`[Error${context ? ` - ${context}` : ''}]:`, {
      message: errorResponse.message,
      statusCode: errorResponse.statusCode,
      timestamp: new Date().toISOString(),
    });
  }

  // In production, you could send to error tracking service like Sentry
  // Example: Sentry.captureException(error);
};

/**
 * Format validation errors for display
 */
export const formatValidationErrors = (errors: string[]): string => {
  if (errors.length === 0) return '';
  if (errors.length === 1) return errors[0];
  return `• ${errors.join('\n• ')}`;
};

/**
 * Creates a safe error message for UI display
 */
export const getSafeErrorMessage = (error: unknown): string => {
  const errorResponse = handleApiError(error);
  return errorResponse.userMessage;
};

/**
 * Checks if error is a network error
 */
export const isNetworkError = (error: unknown): boolean => {
  if (isAxiosError(error)) {
    return !error.response;
  }
  return false;
};

/**
 * Checks if error is a client error (4xx)
 */
export const isClientError = (error: unknown): boolean => {
  if (isAxiosError(error)) {
    const status = error.response?.status;
    return status ? status >= 400 && status < 500 : false;
  }
  return false;
};

/**
 * Checks if error is a server error (5xx)
 */
export const isServerError = (error: unknown): boolean => {
  if (isAxiosError(error)) {
    const status = error.response?.status;
    return status ? status >= 500 && status < 600 : false;
  }
  return false;
};