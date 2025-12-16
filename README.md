# @scwar/nestjs-openai

A comprehensive NestJS package for OpenAI API integration with support for Chat, Completions, Embeddings, Assistants, Fine-tuning, Images, Audio, and more.

## Features

- **Full OpenAI API Coverage**: Chat, Completions, Embeddings, Assistants, Fine-tuning, Files, Images, Audio, Moderation
- **NestJS Native**: Decorator-based configuration, dependency injection, and lifecycle hooks integration
- **Type Safe**: Full TypeScript support with proper types
- **Error Handling**: Comprehensive error handling with custom error classes
- **Flexible Configuration**: Support for both sync and async configuration
- **Decorators**: Optional decorators for AI-powered features

## Installation

```bash
npm install @scwar/nestjs-openai
```

## Quick Start

### 1. Import the Module

```typescript
import { Module } from '@nestjs/common';
import { OpenAIModule } from '@scwar/nestjs-openai';

@Module({
  imports: [
    OpenAIModule.forRoot({
      apiKey: process.env.OPENAI_API_KEY,
      defaultModel: 'gpt-4',
    }),
  ],
})
export class AppModule {}
```

### 2. Use the Service

```typescript
import { Injectable } from '@nestjs/common';
import { OpenAIService } from '@scwar/nestjs-openai';

@Injectable()
export class MyService {
  constructor(private readonly openai: OpenAIService) {}

  async chat() {
    const response = await this.openai.chat.create({
      messages: [
        { role: 'user', content: 'Hello, how are you?' },
      ],
    });

    return response.choices[0].message.content;
  }
}
```

## Configuration

### Synchronous Configuration

```typescript
OpenAIModule.forRoot({
  apiKey: 'your-api-key',
  organization: 'org-xxx', // Optional
  baseURL: 'https://api.openai.com/v1', // Optional
  defaultModel: 'gpt-4', // Optional
  timeout: 60000, // Optional, default: 60000
  maxRetries: 2, // Optional, default: 2
  chat: {
    defaultModel: 'gpt-4', // Optional
  },
  embedding: {
    defaultModel: 'text-embedding-ada-002', // Optional
  },
  image: {
    defaultModel: 'dall-e-3',
    defaultSize: '1024x1024',
    defaultResponseFormat: 'url',
  },
  audio: {
    defaultModel: 'tts-1',
    defaultVoice: 'alloy',
  },
})
```

### Async Configuration

```typescript
OpenAIModule.forRootAsync({
  imports: [ConfigModule],
  useFactory: (configService: ConfigService) => ({
    apiKey: configService.get('OPENAI_API_KEY'),
    organization: configService.get('OPENAI_ORG_ID'),
  }),
  inject: [ConfigService],
})
```

## API Reference

### OpenAIService

The main service that provides access to all OpenAI capabilities.

#### Chat Completions

```typescript
// Basic chat
const response = await openai.chat.create({
  messages: [
    { role: 'system', content: 'You are a helpful assistant.' },
    { role: 'user', content: 'Hello!' },
  ],
  model: 'gpt-4',
  temperature: 0.7,
});

// Streaming
const stream = await openai.chat.stream({
  messages: [{ role: 'user', content: 'Tell me a story' }],
  model: 'gpt-4',
});

for await (const chunk of stream) {
  console.log(chunk.choices[0]?.delta?.content || '');
}
```

#### Completions

```typescript
const response = await openai.completion.create({
  prompt: 'The capital of France is',
  model: 'text-davinci-003',
  max_tokens: 10,
});
```

#### Embeddings

```typescript
const response = await openai.embedding.create({
  input: 'Hello, world!',
  model: 'text-embedding-ada-002',
});

const embedding = response.data[0].embedding;
```

#### Assistants

```typescript
// Create an assistant
const assistant = await openai.assistant.createAssistant({
  name: 'Math Tutor',
  instructions: 'You are a helpful math tutor.',
  model: 'gpt-4',
  tools: [{ type: 'code_interpreter' }],
});

// Create a thread
const thread = await openai.assistant.createThread();

// Add a message
await openai.assistant.createMessage(thread.id, {
  role: 'user',
  content: 'What is 2+2?',
});

// Run the assistant
const run = await openai.assistant.createRun(thread.id, {
  assistant_id: assistant.id,
});
```

#### Fine-tuning

```typescript
// Create a fine-tuning job
const job = await openai.fineTuning.createJob({
  model: 'gpt-3.5-turbo',
  training_file: 'file-xxx',
});

// List jobs
const jobs = await openai.fineTuning.listJobs();

// Get job status
const jobStatus = await openai.fineTuning.getJob(job.id);
```

#### Files

```typescript
// Upload a file
const file = await openai.file.upload(fileBuffer, 'assistants');

// List files
const files = await openai.file.list();

// Download a file
const content = await openai.file.download(file.id);

// Delete a file
await openai.file.delete(file.id);
```

#### Images

```typescript
// Generate an image
const image = await openai.image.generate({
  prompt: 'A beautiful sunset over the ocean',
  model: 'dall-e-3',
  size: '1024x1024',
});

// Edit an image
const edited = await openai.image.edit({
  image: imageFile,
  prompt: 'Add a rainbow',
  mask: maskFile,
});

// Create a variation
const variation = await openai.image.createVariation({
  image: imageFile,
});
```

#### Audio

```typescript
// Text to speech
const audio = await openai.audio.speech({
  input: 'Hello, world!',
  voice: 'alloy',
  model: 'tts-1',
});

// Speech to text (transcription)
const transcription = await openai.audio.transcription({
  file: audioFile,
  model: 'whisper-1',
});

// Translation
const translation = await openai.audio.translation({
  file: audioFile,
  model: 'whisper-1',
});
```

#### Moderation

```typescript
const moderation = await openai.moderation.create({
  input: 'This is a test message',
  model: 'text-moderation-latest',
});
```

## Decorators

### @AIChat

Method decorator for chat completions (metadata only - implementation requires custom interceptors).

```typescript
import { AIChat } from '@scwar/nestjs-openai';

class MyService {
  @AIChat({ model: 'gpt-4', temperature: 0.7 })
  async chatMethod() {
    // Method implementation
  }
}
```

### @AIEmbedding

Method decorator for embeddings (metadata only - implementation requires custom interceptors).

```typescript
import { AIEmbedding } from '@scwar/nestjs-openai';

class MyService {
  @AIEmbedding({ model: 'text-embedding-ada-002' })
  async embeddingMethod() {
    // Method implementation
  }
}
```

### @AICompletion

Method decorator for completions (metadata only - implementation requires custom interceptors).

```typescript
import { AICompletion } from '@scwar/nestjs-openai';

class MyService {
  @AICompletion({ model: 'text-davinci-003' })
  async completionMethod() {
    // Method implementation
  }
}
```

## Error Handling

The package provides custom error classes for better error handling:

```typescript
import {
  OpenAIError,
  APIError,
  RateLimitError,
  AuthenticationError,
  PermissionError,
  NotFoundError,
  InvalidRequestError,
  InternalServerError,
} from '@scwar/nestjs-openai';

try {
  await openai.chat.create({ messages: [] });
} catch (error) {
  if (error instanceof RateLimitError) {
    // Handle rate limit
  } else if (error instanceof AuthenticationError) {
    // Handle authentication error
  }
}
```

## License

MIT

