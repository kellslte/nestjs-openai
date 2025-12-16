import { Injectable, Inject } from '@nestjs/common';
import OpenAI from 'openai';
import { OPENAI_CLIENT, OPENAI_MODULE_OPTIONS, DEFAULT_CHAT_MODEL } from '../constants';
import { OpenAIModuleOptions } from '../interfaces/module.interface';
import { ChatCompletionOptions, ChatCompletionResponse } from '../interfaces/chat.interface';
import { handleOpenAIError } from '../utils/error-handler';

@Injectable()
export class ChatService {
  constructor(
    @Inject(OPENAI_CLIENT) private readonly client: OpenAI,
    @Inject(OPENAI_MODULE_OPTIONS) private readonly options: OpenAIModuleOptions,
  ) {}

  async create(options: ChatCompletionOptions): Promise<ChatCompletionResponse> {
    try {
      const model = options.model || this.options.chat?.defaultModel || DEFAULT_CHAT_MODEL;
      const response = await this.client.chat.completions.create({
        ...options,
        model,
      });

      return {
        id: response.id,
        object: response.object,
        created: response.created,
        model: response.model,
        choices: response.choices.map((choice) => ({
          index: choice.index,
          message: choice.message,
          finish_reason: choice.finish_reason,
        })),
        usage: response.usage,
      };
    } catch (error) {
      throw handleOpenAIError(error);
    }
  }

  async stream(options: ChatCompletionOptions) {
    try {
      const model = options.model || this.options.chat?.defaultModel || DEFAULT_CHAT_MODEL;
      return await this.client.chat.completions.create({
        ...options,
        model,
        stream: true,
      });
    } catch (error) {
      throw handleOpenAIError(error);
    }
  }
}

