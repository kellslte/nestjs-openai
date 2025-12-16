import { Test, TestingModule } from '@nestjs/testing';
import { OpenAIService } from '../src/openai.service';
import { OpenAIModuleOptions } from '../src/interfaces/module.interface';
import { OPENAI_MODULE_OPTIONS, OPENAI_CLIENT } from '../src/constants';
import { ChatService } from '../src/services/chat.service';
import { CompletionService } from '../src/services/completion.service';
import { EmbeddingService } from '../src/services/embedding.service';
import { AssistantService } from '../src/services/assistant.service';
import { FineTuningService } from '../src/services/fine-tuning.service';
import { FileService } from '../src/services/file.service';
import { ImageService } from '../src/services/image.service';
import { AudioService } from '../src/services/audio.service';
import { ModerationService } from '../src/services/moderation.service';
import OpenAI from 'openai';

describe('OpenAIService', () => {
  let service: OpenAIService;
  let moduleOptions: OpenAIModuleOptions;
  let mockClient: jest.Mocked<OpenAI>;

  beforeEach(async () => {
    moduleOptions = {
      apiKey: 'test-api-key',
    };

    mockClient = {
      chat: {} as any,
      completions: {} as any,
      embeddings: {} as any,
      beta: {} as any,
      fineTuning: {} as any,
      files: {} as any,
      images: {} as any,
      audio: {} as any,
      moderations: {} as any,
    } as any;

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        {
          provide: OPENAI_MODULE_OPTIONS,
          useValue: moduleOptions,
        },
        {
          provide: OPENAI_CLIENT,
          useValue: mockClient,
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
    }).compile();

    service = module.get<OpenAIService>(OpenAIService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should have chat service', () => {
    expect(service.chat).toBeDefined();
  });

  it('should have completion service', () => {
    expect(service.completion).toBeDefined();
  });

  it('should have embedding service', () => {
    expect(service.embedding).toBeDefined();
  });

  it('should have assistant service', () => {
    expect(service.assistant).toBeDefined();
  });

  it('should have fineTuning service', () => {
    expect(service.fineTuning).toBeDefined();
  });

  it('should have file service', () => {
    expect(service.file).toBeDefined();
  });

  it('should have image service', () => {
    expect(service.image).toBeDefined();
  });

  it('should have audio service', () => {
    expect(service.audio).toBeDefined();
  });

  it('should have moderation service', () => {
    expect(service.moderation).toBeDefined();
  });

  it('should return config', () => {
    const config = service.getConfig();
    expect(config).toBeDefined();
    expect(config.apiKey).toBe('test-api-key');
  });

  it('should check if configured', () => {
    expect(service.isConfigured()).toBe(true);
  });

  it('should return client', () => {
    const client = service.getClient();
    expect(client).toBe(mockClient);
  });
});

