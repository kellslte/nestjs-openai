import { Injectable, Inject } from '@nestjs/common';
import OpenAI from 'openai';
import { OPENAI_CLIENT } from '../constants';
import { handleOpenAIError } from '../utils/error-handler';

@Injectable()
export class FileService {
  constructor(@Inject(OPENAI_CLIENT) private readonly client: OpenAI) {}

  async upload(file: File | Blob | Buffer, purpose: 'fine-tune' | 'assistants' | 'batch' = 'assistants') {
    try {
      return await this.client.files.create({
        file: file as any,
        purpose,
      });
    } catch (error) {
      throw handleOpenAIError(error);
    }
  }

  async list(purpose?: string) {
    try {
      return await this.client.files.list({
        purpose: purpose as any,
      });
    } catch (error) {
      throw handleOpenAIError(error);
    }
  }

  async get(fileId: string) {
    try {
      return await this.client.files.retrieve(fileId);
    } catch (error) {
      throw handleOpenAIError(error);
    }
  }

  async download(fileId: string) {
    try {
      return await this.client.files.content(fileId);
    } catch (error) {
      throw handleOpenAIError(error);
    }
  }

  async delete(fileId: string) {
    try {
      return await this.client.files.del(fileId);
    } catch (error) {
      throw handleOpenAIError(error);
    }
  }
}

