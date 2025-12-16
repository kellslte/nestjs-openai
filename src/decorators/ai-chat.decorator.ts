import { SetMetadata } from '@nestjs/common';
import { ChatCompletionOptions } from '../interfaces/chat.interface';

export const AI_CHAT_METADATA_KEY = 'openai:chat';

export interface AIChatOptions extends Partial<ChatCompletionOptions> {
  model?: string;
  systemPrompt?: string;
  temperature?: number;
  maxTokens?: number;
  stream?: boolean;
}

export function AIChat(options: AIChatOptions = {}) {
  return SetMetadata(AI_CHAT_METADATA_KEY, options);
}

