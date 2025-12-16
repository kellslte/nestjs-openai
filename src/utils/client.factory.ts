import OpenAI from 'openai';
import { OpenAIModuleOptions } from '../interfaces/module.interface';
import {
  DEFAULT_TIMEOUT,
  DEFAULT_MAX_RETRIES,
} from '../constants';
import { OpenAIError } from '../errors/openai.error';

export function createOpenAIClient(options: OpenAIModuleOptions): OpenAI {
  if (!options.apiKey) {
    throw new OpenAIError('OpenAI API key is required');
  }

  const clientOptions: OpenAI.ClientOptions = {
    apiKey: options.apiKey,
    organization: options.organization,
    baseURL: options.baseURL,
    timeout: options.timeout || DEFAULT_TIMEOUT,
    maxRetries: options.maxRetries || DEFAULT_MAX_RETRIES,
  };

  try {
    return new OpenAI(clientOptions);
  } catch (error) {
    if (error instanceof Error) {
      throw new OpenAIError(`Failed to create OpenAI client: ${error.message}`);
    }
    throw new OpenAIError('Failed to create OpenAI client: Unknown error');
  }
}

