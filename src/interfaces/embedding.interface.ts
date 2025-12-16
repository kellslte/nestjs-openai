import { EmbeddingCreateParams } from 'openai/resources/embeddings';

export interface EmbeddingOptions extends Omit<EmbeddingCreateParams, 'input'> {
  input: string | string[] | number[] | number[][];
  model?: string;
}

export interface EmbeddingResponse {
  object: string;
  data: Array<{
    object: string;
    embedding: number[];
    index: number;
  }>;
  model: string;
  usage: {
    prompt_tokens: number;
    total_tokens: number;
  };
}

