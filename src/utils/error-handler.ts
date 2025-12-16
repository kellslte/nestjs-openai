import {
  OpenAIError,
  APIError,
  RateLimitError,
  AuthenticationError,
  PermissionError,
  NotFoundError,
  InvalidRequestError,
  InternalServerError,
} from '../errors/openai.error';

export function handleOpenAIError(error: any): OpenAIError {
  if (error instanceof OpenAIError) {
    return error;
  }

  // Handle OpenAI SDK errors
  if (error?.status) {
    const status = error.status;
    const message = error.message || 'An error occurred';
    const code = error.code;
    const type = error.type;

    switch (status) {
      case 400:
        return new InvalidRequestError(message);
      case 401:
        return new AuthenticationError(message);
      case 403:
        return new PermissionError(message);
      case 404:
        return new NotFoundError(message);
      case 429:
        return new RateLimitError(message);
      case 500:
      case 502:
      case 503:
        return new InternalServerError(message);
      default:
        return new APIError(message, status, code, type);
    }
  }

  // Handle network errors
  if (error?.code === 'ECONNREFUSED' || error?.code === 'ETIMEDOUT') {
    return new APIError('Network error: Unable to connect to OpenAI API', 0, error.code);
  }

  // Generic error
  return new OpenAIError(error?.message || 'An unknown error occurred');
}

