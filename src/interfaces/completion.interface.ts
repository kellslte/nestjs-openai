import { CompletionCreateParams } from 'openai/resources/completions';

export interface CompletionOptions extends Omit<CompletionCreateParams, 'prompt'> {
  prompt: string | string[] | number[] | number[][];
  model?: string;
  stream?: boolean;
}

export interface CompletionResponse {
  id: string;
  object: string;
  created: number;
  model: string;
  choices: Array<{
    text: string;
    index: number;
    logprobs: any;
    finish_reason: string | null;
  }>;
  usage?: {
    prompt_tokens: number;
    completion_tokens: number;
    total_tokens: number;
  };
}

