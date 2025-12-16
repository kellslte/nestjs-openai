import { Injectable, Inject } from '@nestjs/common';
import OpenAI from 'openai';
import { OPENAI_CLIENT } from '../constants';
import { handleOpenAIError } from '../utils/error-handler';

@Injectable()
export class ModerationService {
  constructor(@Inject(OPENAI_CLIENT) private readonly client: OpenAI) {}

  async create(options: {
    input: string | string[];
    model?: string;
  }) {
    try {
      const model = options.model || 'text-moderation-latest';

      return await this.client.moderations.create({
        input: options.input,
        model,
      });
    } catch (error) {
      throw handleOpenAIError(error);
    }
  }
}

