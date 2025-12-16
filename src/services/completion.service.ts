import { Injectable, Inject } from '@nestjs/common';
import OpenAI from 'openai';
import { OPENAI_CLIENT, OPENAI_MODULE_OPTIONS, DEFAULT_COMPLETION_MODEL } from '../constants';
import { OpenAIModuleOptions } from '../interfaces/module.interface';
import { CompletionOptions, CompletionResponse } from '../interfaces/completion.interface';
import { handleOpenAIError } from '../utils/error-handler';

@Injectable()
export class CompletionService {
  constructor(
    @Inject(OPENAI_CLIENT) private readonly client: OpenAI,
    @Inject(OPENAI_MODULE_OPTIONS) private readonly options: OpenAIModuleOptions,
  ) {}

  async create(options: CompletionOptions): Promise<CompletionResponse> {
    try {
      const model = options.model || this.options.completion?.defaultModel || DEFAULT_COMPLETION_MODEL;
      const response = await this.client.completions.create({
        ...options,
        model,
      });

      return {
        id: response.id,
        object: response.object,
        created: response.created,
        model: response.model,
        choices: response.choices.map((choice) => ({
          text: choice.text,
          index: choice.index,
          logprobs: choice.logprobs,
          finish_reason: choice.finish_reason,
        })),
        usage: response.usage,
      };
    } catch (error) {
      throw handleOpenAIError(error);
    }
  }

  async stream(options: CompletionOptions) {
    try {
      const model = options.model || this.options.completion?.defaultModel || DEFAULT_COMPLETION_MODEL;
      return await this.client.completions.create({
        ...options,
        model,
        stream: true,
      });
    } catch (error) {
      throw handleOpenAIError(error);
    }
  }
}

