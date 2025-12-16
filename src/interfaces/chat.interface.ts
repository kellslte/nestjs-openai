import { ChatCompletionCreateParams, ChatCompletionMessageParam } from 'openai/resources/chat/completions';

export interface ChatCompletionOptions extends Omit<ChatCompletionCreateParams, 'messages'> {
  messages: ChatCompletionMessageParam[];
  model?: string;
  stream?: boolean;
}

export interface ChatCompletionResponse {
  id: string;
  object: string;
  created: number;
  model: string;
  choices: Array<{
    index: number;
    message: ChatCompletionMessageParam;
    finish_reason: string | null;
  }>;
  usage?: {
    prompt_tokens: number;
    completion_tokens: number;
    total_tokens: number;
  };
}

