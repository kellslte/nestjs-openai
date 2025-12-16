import { Injectable, Inject } from '@nestjs/common';
import OpenAI from 'openai';
import { OPENAI_CLIENT, OPENAI_MODULE_OPTIONS } from '../constants';
import { OpenAIModuleOptions } from '../interfaces/module.interface';
import { handleOpenAIError } from '../utils/error-handler';

@Injectable()
export class AudioService {
  constructor(
    @Inject(OPENAI_CLIENT) private readonly client: OpenAI,
    @Inject(OPENAI_MODULE_OPTIONS) private readonly options: OpenAIModuleOptions,
  ) {}

  async speech(options: {
    input: string;
    model?: string;
    voice?: 'alloy' | 'echo' | 'fable' | 'onyx' | 'nova' | 'shimmer';
    responseFormat?: 'mp3' | 'opus' | 'aac' | 'flac';
    speed?: number;
  }) {
    try {
      const model = options.model || this.options.audio?.defaultModel || 'tts-1';
      const voice = options.voice || this.options.audio?.defaultVoice || 'alloy';

      return await this.client.audio.speech.create({
        model,
        input: options.input,
        voice,
        response_format: options.responseFormat,
        speed: options.speed,
      });
    } catch (error) {
      throw handleOpenAIError(error);
    }
  }

  async transcription(options: {
    file: File | Blob | Buffer;
    model?: string;
    language?: string;
    prompt?: string;
    responseFormat?: 'json' | 'text' | 'srt' | 'verbose_json' | 'vtt';
    temperature?: number;
    timestampGranularities?: ('word' | 'segment')[];
  }) {
    try {
      const model = options.model || 'whisper-1';

      return await this.client.audio.transcriptions.create({
        file: options.file as any,
        model,
        language: options.language,
        prompt: options.prompt,
        response_format: options.responseFormat,
        temperature: options.temperature,
        timestamp_granularities: options.timestampGranularities,
      });
    } catch (error) {
      throw handleOpenAIError(error);
    }
  }

  async translation(options: {
    file: File | Blob | Buffer;
    model?: string;
    prompt?: string;
    responseFormat?: 'json' | 'text' | 'srt' | 'verbose_json' | 'vtt';
    temperature?: number;
  }) {
    try {
      const model = options.model || 'whisper-1';

      return await this.client.audio.translations.create({
        file: options.file as any,
        model,
        prompt: options.prompt,
        response_format: options.responseFormat,
        temperature: options.temperature,
      });
    } catch (error) {
      throw handleOpenAIError(error);
    }
  }
}

