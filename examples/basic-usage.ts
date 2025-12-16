import { Module } from '@nestjs/common';
import { OpenAIModule, OpenAIService } from '@scwar/nestjs-openai';

// Example 1: Basic module setup
@Module({
  imports: [
    OpenAIModule.forRoot({
      apiKey: process.env.OPENAI_API_KEY || 'your-api-key-here',
      defaultModel: 'gpt-4',
      timeout: 60000,
      maxRetries: 2,
    }),
  ],
})
export class AppModule {}

// Example 2: Async configuration
@Module({
  imports: [
    OpenAIModule.forRootAsync({
      useFactory: () => ({
        apiKey: process.env.OPENAI_API_KEY || 'your-api-key-here',
        organization: process.env.OPENAI_ORG_ID,
        chat: {
          defaultModel: 'gpt-4',
        },
        embedding: {
          defaultModel: 'text-embedding-ada-002',
        },
      }),
    }),
  ],
})
export class AppModuleAsync {}

// Example 3: Using the service
import { Injectable } from '@nestjs/common';

@Injectable()
export class ExampleService {
  constructor(private readonly openai: OpenAIService) {}

  async chatExample() {
    const response = await this.openai.chat.create({
      messages: [
        { role: 'system', content: 'You are a helpful assistant.' },
        { role: 'user', content: 'Hello, how are you?' },
      ],
      model: 'gpt-4',
      temperature: 0.7,
    });

    return response.choices[0].message.content;
  }

  async embeddingExample() {
    const response = await this.openai.embedding.create({
      input: 'Hello, world!',
      model: 'text-embedding-ada-002',
    });

    return response.data[0].embedding;
  }

  async completionExample() {
    const response = await this.openai.completion.create({
      prompt: 'The capital of France is',
      model: 'text-davinci-003',
      max_tokens: 10,
    });

    return response.choices[0].text;
  }

  async assistantExample() {
    // Create an assistant
    const assistant = await this.openai.assistant.createAssistant({
      name: 'Math Tutor',
      instructions: 'You are a helpful math tutor.',
      model: 'gpt-4',
      tools: [{ type: 'code_interpreter' }],
    });

    // Create a thread
    const thread = await this.openai.assistant.createThread();

    // Add a message
    await this.openai.assistant.createMessage(thread.id, {
      role: 'user',
      content: 'What is 2+2?',
    });

    // Run the assistant
    const run = await this.openai.assistant.createRun(thread.id, {
      assistant_id: assistant.id,
    });

    return run;
  }
}

