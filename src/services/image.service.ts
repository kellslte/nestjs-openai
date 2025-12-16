import { Injectable, Inject } from '@nestjs/common';
import OpenAI from 'openai';
import { OPENAI_CLIENT, OPENAI_MODULE_OPTIONS } from '../constants';
import { OpenAIModuleOptions } from '../interfaces/module.interface';
import { handleOpenAIError } from '../utils/error-handler';

@Injectable()
export class ImageService {
  constructor(
    @Inject(OPENAI_CLIENT) private readonly client: OpenAI,
    @Inject(OPENAI_MODULE_OPTIONS) private readonly options: OpenAIModuleOptions,
  ) {}

  async generate(options: {
    prompt: string;
    model?: string;
    n?: number;
    size?: '256x256' | '512x512' | '1024x1024' | '1792x1024' | '1024x1792';
    quality?: 'standard' | 'hd';
    responseFormat?: 'url' | 'b64_json';
    user?: string;
  }) {
    try {
      const model = options.model || this.options.image?.defaultModel || 'dall-e-3';
      const size = options.size || this.options.image?.defaultSize || '1024x1024';
      const responseFormat = options.responseFormat || this.options.image?.defaultResponseFormat || 'url';

      return await this.client.images.generate({
        model,
        prompt: options.prompt,
        n: options.n,
        size,
        quality: options.quality,
        response_format: responseFormat,
        user: options.user,
      });
    } catch (error) {
      throw handleOpenAIError(error);
    }
  }

  async edit(options: {
    image: File | Blob | Buffer;
    prompt: string;
    mask?: File | Blob | Buffer;
    model?: string;
    n?: number;
    size?: '256x256' | '512x512' | '1024x1024';
    responseFormat?: 'url' | 'b64_json';
    user?: string;
  }) {
    try {
      return await this.client.images.edit({
        image: options.image as any,
        prompt: options.prompt,
        mask: options.mask as any,
        model: options.model || 'dall-e-2',
        n: options.n,
        size: options.size,
        response_format: options.responseFormat,
        user: options.user,
      });
    } catch (error) {
      throw handleOpenAIError(error);
    }
  }

  async createVariation(options: {
    image: File | Blob | Buffer;
    model?: string;
    n?: number;
    size?: '256x256' | '512x512' | '1024x1024';
    responseFormat?: 'url' | 'b64_json';
    user?: string;
  }) {
    try {
      return await this.client.images.createVariation({
        image: options.image as any,
        model: options.model || 'dall-e-2',
        n: options.n,
        size: options.size,
        response_format: options.responseFormat,
        user: options.user,
      });
    } catch (error) {
      throw handleOpenAIError(error);
    }
  }
}

