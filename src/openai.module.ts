import { DynamicModule, Module } from '@nestjs/common';
import { OPENAI_MODULE_OPTIONS, OPENAI_CLIENT } from './constants';
import { OpenAIModuleOptions } from './interfaces/module.interface';
import { OpenAIService } from './openai.service';
import { ChatService } from './services/chat.service';
import { CompletionService } from './services/completion.service';
import { EmbeddingService } from './services/embedding.service';
import { AssistantService } from './services/assistant.service';
import { FineTuningService } from './services/fine-tuning.service';
import { FileService } from './services/file.service';
import { ImageService } from './services/image.service';
import { AudioService } from './services/audio.service';
import { ModerationService } from './services/moderation.service';
import { createOpenAIClient } from './utils/client.factory';

@Module({})
export class OpenAIModule {
  static forRoot(options: OpenAIModuleOptions): DynamicModule {
    const client = createOpenAIClient(options);

    return {
      module: OpenAIModule,
      providers: [
        {
          provide: OPENAI_MODULE_OPTIONS,
          useValue: options,
        },
        {
          provide: OPENAI_CLIENT,
          useValue: client,
        },
        ChatService,
        CompletionService,
        EmbeddingService,
        AssistantService,
        FineTuningService,
        FileService,
        ImageService,
        AudioService,
        ModerationService,
        OpenAIService,
      ],
      exports: [OpenAIService],
      global: true,
    };
  }

  static forRootAsync(options: {
    imports?: any[];
    useFactory: (...args: any[]) => Promise<OpenAIModuleOptions> | OpenAIModuleOptions;
    inject?: any[];
  }): DynamicModule {
    return {
      module: OpenAIModule,
      imports: options.imports || [],
      providers: [
        {
          provide: OPENAI_MODULE_OPTIONS,
          useFactory: options.useFactory,
          inject: options.inject || [],
        },
        {
          provide: OPENAI_CLIENT,
          useFactory: (moduleOptions: OpenAIModuleOptions) => {
            return createOpenAIClient(moduleOptions);
          },
          inject: [OPENAI_MODULE_OPTIONS],
        },
        ChatService,
        CompletionService,
        EmbeddingService,
        AssistantService,
        FineTuningService,
        FileService,
        ImageService,
        AudioService,
        ModerationService,
        OpenAIService,
      ],
      exports: [OpenAIService],
      global: true,
    };
  }
}

