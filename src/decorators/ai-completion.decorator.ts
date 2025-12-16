import { SetMetadata } from '@nestjs/common';
import { CompletionOptions } from '../interfaces/completion.interface';

export const AI_COMPLETION_METADATA_KEY = 'openai:completion';

export interface AICompletionOptions extends Partial<CompletionOptions> {
  model?: string;
  temperature?: number;
  maxTokens?: number;
  stream?: boolean;
}

export function AICompletion(options: AICompletionOptions = {}) {
  return SetMetadata(AI_COMPLETION_METADATA_KEY, options);
}

