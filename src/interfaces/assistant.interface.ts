import {
  AssistantCreateParams,
  ThreadCreateParams,
  ThreadMessageCreateParams,
  RunCreateParams,
} from 'openai/resources/beta/assistants';

export interface AssistantOptions extends AssistantCreateParams {
  model?: string;
}

export interface ThreadOptions extends ThreadCreateParams {}

export interface ThreadMessageOptions extends ThreadMessageCreateParams {}

export interface RunOptions extends RunCreateParams {
  stream?: boolean;
}

