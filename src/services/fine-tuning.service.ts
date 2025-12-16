import { Injectable, Inject } from '@nestjs/common';
import OpenAI from 'openai';
import { OPENAI_CLIENT } from '../constants';
import { handleOpenAIError } from '../utils/error-handler';

@Injectable()
export class FineTuningService {
  constructor(@Inject(OPENAI_CLIENT) private readonly client: OpenAI) {}

  async createJob(options: OpenAI.FineTuning.FineTuningJobCreateParams) {
    try {
      return await this.client.fineTuning.jobs.create(options);
    } catch (error) {
      throw handleOpenAIError(error);
    }
  }

  async getJob(jobId: string) {
    try {
      return await this.client.fineTuning.jobs.retrieve(jobId);
    } catch (error) {
      throw handleOpenAIError(error);
    }
  }

  async listJobs(limit: number = 20, after?: string, before?: string) {
    try {
      return await this.client.fineTuning.jobs.list({
        limit,
        after,
        before,
      });
    } catch (error) {
      throw handleOpenAIError(error);
    }
  }

  async cancelJob(jobId: string) {
    try {
      return await this.client.fineTuning.jobs.cancel(jobId);
    } catch (error) {
      throw handleOpenAIError(error);
    }
  }

  async listJobEvents(jobId: string, limit: number = 20, after?: string, before?: string) {
    try {
      return await this.client.fineTuning.jobs.listEvents(jobId, {
        limit,
        after,
        before,
      });
    } catch (error) {
      throw handleOpenAIError(error);
    }
  }
}

