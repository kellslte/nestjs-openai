export interface OpenAIModuleOptions {
  apiKey: string;
  organization?: string;
  baseURL?: string;
  defaultModel?: string;
  timeout?: number;
  maxRetries?: number;
  chat?: {
    defaultModel?: string;
  };
  completion?: {
    defaultModel?: string;
  };
  embedding?: {
    defaultModel?: string;
  };
  assistant?: {
    defaultModel?: string;
  };
  image?: {
    defaultModel?: string;
    defaultSize?: '256x256' | '512x512' | '1024x1024' | '1792x1024' | '1024x1792';
    defaultResponseFormat?: 'url' | 'b64_json';
  };
  audio?: {
    defaultModel?: string;
    defaultVoice?: 'alloy' | 'echo' | 'fable' | 'onyx' | 'nova' | 'shimmer';
  };
}

