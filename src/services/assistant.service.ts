import { Injectable, Inject } from '@nestjs/common';
import OpenAI from 'openai';
import { OPENAI_CLIENT, OPENAI_MODULE_OPTIONS, DEFAULT_CHAT_MODEL } from '../constants';
import { OpenAIModuleOptions } from '../interfaces/module.interface';
import {
  AssistantOptions,
  ThreadOptions,
  ThreadMessageOptions,
  RunOptions,
} from '../interfaces/assistant.interface';
import { handleOpenAIError } from '../utils/error-handler';

@Injectable()
export class AssistantService {
  constructor(
    @Inject(OPENAI_CLIENT) private readonly client: OpenAI,
    @Inject(OPENAI_MODULE_OPTIONS) private readonly options: OpenAIModuleOptions,
  ) {}

  async createAssistant(options: AssistantOptions) {
    try {
      const model = options.model || this.options.assistant?.defaultModel || DEFAULT_CHAT_MODEL;
      return await this.client.beta.assistants.create({
        ...options,
        model,
      });
    } catch (error) {
      throw handleOpenAIError(error);
    }
  }

  async getAssistant(assistantId: string) {
    try {
      return await this.client.beta.assistants.retrieve(assistantId);
    } catch (error) {
      throw handleOpenAIError(error);
    }
  }

  async listAssistants(limit: number = 20, order: 'asc' | 'desc' = 'desc', after?: string, before?: string) {
    try {
      return await this.client.beta.assistants.list({
        limit,
        order,
        after,
        before,
      });
    } catch (error) {
      throw handleOpenAIError(error);
    }
  }

  async updateAssistant(assistantId: string, options: Partial<AssistantOptions>) {
    try {
      return await this.client.beta.assistants.update(assistantId, options);
    } catch (error) {
      throw handleOpenAIError(error);
    }
  }

  async deleteAssistant(assistantId: string) {
    try {
      return await this.client.beta.assistants.del(assistantId);
    } catch (error) {
      throw handleOpenAIError(error);
    }
  }

  async createThread(options?: ThreadOptions) {
    try {
      return await this.client.beta.threads.create(options || {});
    } catch (error) {
      throw handleOpenAIError(error);
    }
  }

  async getThread(threadId: string) {
    try {
      return await this.client.beta.threads.retrieve(threadId);
    } catch (error) {
      throw handleOpenAIError(error);
    }
  }

  async updateThread(threadId: string, options: Partial<ThreadOptions>) {
    try {
      return await this.client.beta.threads.update(threadId, options);
    } catch (error) {
      throw handleOpenAIError(error);
    }
  }

  async deleteThread(threadId: string) {
    try {
      return await this.client.beta.threads.del(threadId);
    } catch (error) {
      throw handleOpenAIError(error);
    }
  }

  async createMessage(threadId: string, options: ThreadMessageOptions) {
    try {
      return await this.client.beta.threads.messages.create(threadId, options);
    } catch (error) {
      throw handleOpenAIError(error);
    }
  }

  async getMessage(threadId: string, messageId: string) {
    try {
      return await this.client.beta.threads.messages.retrieve(threadId, messageId);
    } catch (error) {
      throw handleOpenAIError(error);
    }
  }

  async listMessages(threadId: string, limit: number = 20, order: 'asc' | 'desc' = 'desc', after?: string, before?: string) {
    try {
      return await this.client.beta.threads.messages.list(threadId, {
        limit,
        order,
        after,
        before,
      });
    } catch (error) {
      throw handleOpenAIError(error);
    }
  }

  async updateMessage(threadId: string, messageId: string, options: Partial<ThreadMessageOptions>) {
    try {
      return await this.client.beta.threads.messages.update(threadId, messageId, options);
    } catch (error) {
      throw handleOpenAIError(error);
    }
  }

  async deleteMessage(threadId: string, messageId: string) {
    try {
      return await this.client.beta.threads.messages.del(threadId, messageId);
    } catch (error) {
      throw handleOpenAIError(error);
    }
  }

  async createRun(threadId: string, options: RunOptions) {
    try {
      if (options.stream) {
        return await this.client.beta.threads.runs.createAndStream(threadId, options);
      }
      return await this.client.beta.threads.runs.create(threadId, options);
    } catch (error) {
      throw handleOpenAIError(error);
    }
  }

  async getRun(threadId: string, runId: string) {
    try {
      return await this.client.beta.threads.runs.retrieve(threadId, runId);
    } catch (error) {
      throw handleOpenAIError(error);
    }
  }

  async listRuns(threadId: string, limit: number = 20, order: 'asc' | 'desc' = 'desc', after?: string, before?: string) {
    try {
      return await this.client.beta.threads.runs.list(threadId, {
        limit,
        order,
        after,
        before,
      });
    } catch (error) {
      throw handleOpenAIError(error);
    }
  }

  async updateRun(threadId: string, runId: string, options: Partial<RunOptions>) {
    try {
      return await this.client.beta.threads.runs.update(threadId, runId, options);
    } catch (error) {
      throw handleOpenAIError(error);
    }
  }

  async cancelRun(threadId: string, runId: string) {
    try {
      return await this.client.beta.threads.runs.cancel(threadId, runId);
    } catch (error) {
      throw handleOpenAIError(error);
    }
  }

  async submitToolOutputs(threadId: string, runId: string, toolOutputs: Array<{ tool_call_id: string; output: string }>) {
    try {
      return await this.client.beta.threads.runs.submitToolOutputs(threadId, runId, {
        tool_outputs: toolOutputs,
      });
    } catch (error) {
      throw handleOpenAIError(error);
    }
  }
}

