import { Injectable, Inject } from '@nestjs/common';
import OpenAI from 'openai';
import { OPENAI_CLIENT, OPENAI_MODULE_OPTIONS, DEFAULT_EMBEDDING_MODEL } from '../constants';
import { OpenAIModuleOptions } from '../interfaces/module.interface';
import { EmbeddingOptions, EmbeddingResponse } from '../interfaces/embedding.interface';
import { handleOpenAIError } from '../utils/error-handler';

@Injectable()
export class EmbeddingService {
  constructor(
    @Inject(OPENAI_CLIENT) private readonly client: OpenAI,
    @Inject(OPENAI_MODULE_OPTIONS) private readonly options: OpenAIModuleOptions,
  ) {}

  async create(options: EmbeddingOptions): Promise<EmbeddingResponse> {
    try {
      const model = options.model || this.options.embedding?.defaultModel || DEFAULT_EMBEDDING_MODEL;
      const response = await this.client.embeddings.create({
        ...options,
        model,
      });

      return {
        object: response.object,
        data: response.data.map((item) => ({
          object: item.object,
          embedding: item.embedding,
          index: item.index,
        })),
        model: response.model,
        usage: response.usage,
      };
    } catch (error) {
      throw handleOpenAIError(error);
    }
  }
}

