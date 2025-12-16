import { Injectable, Inject } from '@nestjs/common';
import OpenAI from 'openai';
import { OPENAI_CLIENT, OPENAI_MODULE_OPTIONS } from './constants';
import { OpenAIModuleOptions } from './interfaces/module.interface';
import { ChatService } from './services/chat.service';
import { CompletionService } from './services/completion.service';
import { EmbeddingService } from './services/embedding.service';
import { AssistantService } from './services/assistant.service';
import { FineTuningService } from './services/fine-tuning.service';
import { FileService } from './services/file.service';
import { ImageService } from './services/image.service';
import { AudioService } from './services/audio.service';
import { ModerationService } from './services/moderation.service';

@Injectable()
export class OpenAIService {
  public readonly chat: ChatService;
  public readonly completion: CompletionService;
  public readonly embedding: EmbeddingService;
  public readonly assistant: AssistantService;
  public readonly fineTuning: FineTuningService;
  public readonly file: FileService;
  public readonly image: ImageService;
  public readonly audio: AudioService;
  public readonly moderation: ModerationService;

  constructor(
    @Inject(OPENAI_CLIENT) private readonly client: OpenAI,
    @Inject(OPENAI_MODULE_OPTIONS) private readonly options: OpenAIModuleOptions,
    chatService: ChatService,
    completionService: CompletionService,
    embeddingService: EmbeddingService,
    assistantService: AssistantService,
    fineTuningService: FineTuningService,
    fileService: FileService,
    imageService: ImageService,
    audioService: AudioService,
    moderationService: ModerationService,
  ) {
    this.chat = chatService;
    this.completion = completionService;
    this.embedding = embeddingService;
    this.assistant = assistantService;
    this.fineTuning = fineTuningService;
    this.file = fileService;
    this.image = imageService;
    this.audio = audioService;
    this.moderation = moderationService;
  }

  /**
   * Get the OpenAI client instance
   */
  getClient(): OpenAI {
    return this.client;
  }

  /**
   * Get the current configuration
   */
  getConfig(): OpenAIModuleOptions {
    return { ...this.options };
  }

  /**
   * Check if the service is properly configured
   */
  isConfigured(): boolean {
    return !!this.options.apiKey;
  }
}

