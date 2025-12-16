export class OpenAIError extends Error {
  constructor(
    message: string,
    public readonly statusCode?: number,
    public readonly code?: string,
    public readonly type?: string,
  ) {
    super(message);
    this.name = 'OpenAIError';
    Object.setPrototypeOf(this, OpenAIError.prototype);
  }
}

export class APIError extends OpenAIError {
  constructor(message: string, statusCode?: number, code?: string, type?: string) {
    super(message, statusCode, code, type);
    this.name = 'APIError';
    Object.setPrototypeOf(this, APIError.prototype);
  }
}

export class RateLimitError extends OpenAIError {
  constructor(message: string = 'Rate limit exceeded') {
    super(message, 429, 'rate_limit_exceeded', 'rate_limit_error');
    this.name = 'RateLimitError';
    Object.setPrototypeOf(this, RateLimitError.prototype);
  }
}

export class AuthenticationError extends OpenAIError {
  constructor(message: string = 'Authentication failed') {
    super(message, 401, 'invalid_api_key', 'authentication_error');
    this.name = 'AuthenticationError';
    Object.setPrototypeOf(this, AuthenticationError.prototype);
  }
}

export class PermissionError extends OpenAIError {
  constructor(message: string = 'Permission denied') {
    super(message, 403, 'permission_denied', 'permission_error');
    this.name = 'PermissionError';
    Object.setPrototypeOf(this, PermissionError.prototype);
  }
}

export class NotFoundError extends OpenAIError {
  constructor(message: string = 'Resource not found') {
    super(message, 404, 'not_found', 'not_found_error');
    this.name = 'NotFoundError';
    Object.setPrototypeOf(this, NotFoundError.prototype);
  }
}

export class InvalidRequestError extends OpenAIError {
  constructor(message: string = 'Invalid request') {
    super(message, 400, 'invalid_request_error', 'invalid_request_error');
    this.name = 'InvalidRequestError';
    Object.setPrototypeOf(this, InvalidRequestError.prototype);
  }
}

export class InternalServerError extends OpenAIError {
  constructor(message: string = 'Internal server error') {
    super(message, 500, 'internal_error', 'internal_error');
    this.name = 'InternalServerError';
    Object.setPrototypeOf(this, InternalServerError.prototype);
  }
}

