// Main module exports
export { OpenAIModule } from './openai.module';
export { OpenAIService } from './openai.service';

// Service exports
export { ChatService } from './services/chat.service';
export { CompletionService } from './services/completion.service';
export { EmbeddingService } from './services/embedding.service';
export { AssistantService } from './services/assistant.service';
export { FineTuningService } from './services/fine-tuning.service';
export { FileService } from './services/file.service';
export { ImageService } from './services/image.service';
export { AudioService } from './services/audio.service';
export { ModerationService } from './services/moderation.service';

// Interface exports
export * from './interfaces';

// Type exports
export * from './types';

// Error exports
export {
  OpenAIError,
  APIError,
  RateLimitError,
  AuthenticationError,
  PermissionError,
  NotFoundError,
  InvalidRequestError,
  InternalServerError,
} from './errors/openai.error';

// Decorator exports
export { AIChat, AIChatOptions } from './decorators/ai-chat.decorator';
export { AIEmbedding, AIEmbeddingOptions } from './decorators/ai-embedding.decorator';
export { AICompletion, AICompletionOptions } from './decorators/ai-completion.decorator';

