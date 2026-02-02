import { z } from 'zod';

export const LLMProviderType = z.enum(['claude', 'openai']);
export type LLMProviderType = z.infer<typeof LLMProviderType>;

export interface LLMMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

export interface LLMRequest {
  messages: LLMMessage[];
  temperature?: number;
  maxTokens?: number;
}

export interface LLMResponse {
  content: string;
  usage?: {
    promptTokens: number;
    completionTokens: number;
    totalTokens: number;
  };
}

export interface LLMProviderConfig {
  type: LLMProviderType;
  apiKey?: string;
  region?: string;
  model?: string;
}

export abstract class LLMProvider {
  protected config: LLMProviderConfig;

  constructor(config: LLMProviderConfig) {
    this.config = config;
  }

  abstract complete(request: LLMRequest): Promise<LLMResponse>;
  abstract stream(request: LLMRequest): AsyncGenerator<string>;
  abstract isConfigured(): boolean;

  protected buildMessages(request: LLMRequest): LLMMessage[] {
    return request.messages;
  }
}

export class LLMProviderError extends Error {
  constructor(
    message: string,
    public provider: LLMProviderType,
    public cause?: Error
  ) {
    super(message);
    this.name = 'LLMProviderError';
  }
}
