import { SetMetadata } from '@nestjs/common';
import { EmbeddingOptions } from '../interfaces/embedding.interface';

export const AI_EMBEDDING_METADATA_KEY = 'openai:embedding';

export interface AIEmbeddingOptions extends Partial<EmbeddingOptions> {
  model?: string;
}

export function AIEmbedding(options: AIEmbeddingOptions = {}) {
  return SetMetadata(AI_EMBEDDING_METADATA_KEY, options);
}

