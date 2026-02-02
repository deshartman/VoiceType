import OpenAI from 'openai';
import {
  LLMProvider,
  LLMRequest,
  LLMResponse,
  LLMProviderConfig,
  LLMProviderError,
} from './provider.js';

export class OpenAIProvider extends LLMProvider {
  private client: OpenAI | null = null;
  private defaultModel = 'gpt-4-turbo-preview';

  constructor(config: LLMProviderConfig) {
    super(config);
    console.log('[OpenAIProvider] Constructor called with config:', {
      type: config.type,
      hasApiKey: !!config.apiKey,
      apiKeyLength: config.apiKey?.length,
    });

    if (this.isConfigured()) {
      const apiKey = config.apiKey || (typeof process !== 'undefined' ? process.env?.OPENAI_API_KEY : undefined);
      console.log('[OpenAIProvider] Creating OpenAI client with key length:', apiKey?.length);
      this.client = new OpenAI({
        apiKey: apiKey,
        dangerouslyAllowBrowser: true, // Required for browser usage
      });
    } else {
      console.warn('[OpenAIProvider] Not configured - no API key found');
    }
  }

  isConfigured(): boolean {
    const hasKey = Boolean(
      this.config.apiKey ||
        (typeof process !== 'undefined' && process.env?.OPENAI_API_KEY)
    );
    console.log('[OpenAIProvider] isConfigured check:', {
      configApiKey: !!this.config.apiKey,
      hasKey,
    });
    return hasKey;
  }

  async complete(request: LLMRequest): Promise<LLMResponse> {
    if (!this.client) {
      throw new LLMProviderError(
        'OpenAI provider not configured. Please set OPENAI_API_KEY.',
        'openai'
      );
    }

    try {
      const response = await this.client.chat.completions.create({
        model: this.config.model || this.defaultModel,
        max_tokens: request.maxTokens || 4096,
        temperature: request.temperature || 0.7,
        messages: request.messages.map((m) => ({
          role: m.role,
          content: m.content,
        })),
      });

      const choice = response.choices[0];
      if (!choice?.message?.content) {
        throw new Error('No content in OpenAI response');
      }

      return {
        content: choice.message.content,
        usage: response.usage
          ? {
              promptTokens: response.usage.prompt_tokens,
              completionTokens: response.usage.completion_tokens,
              totalTokens: response.usage.total_tokens,
            }
          : undefined,
      };
    } catch (error) {
      throw new LLMProviderError(
        `OpenAI API error: ${error instanceof Error ? error.message : 'Unknown error'}`,
        'openai',
        error instanceof Error ? error : undefined
      );
    }
  }

  async *stream(request: LLMRequest): AsyncGenerator<string> {
    if (!this.client) {
      throw new LLMProviderError(
        'OpenAI provider not configured. Please set OPENAI_API_KEY.',
        'openai'
      );
    }

    try {
      const stream = await this.client.chat.completions.create({
        model: this.config.model || this.defaultModel,
        max_tokens: request.maxTokens || 4096,
        temperature: request.temperature || 0.7,
        stream: true,
        messages: request.messages.map((m) => ({
          role: m.role,
          content: m.content,
        })),
      });

      for await (const chunk of stream) {
        const content = chunk.choices[0]?.delta?.content;
        if (content) {
          yield content;
        }
      }
    } catch (error) {
      throw new LLMProviderError(
        `OpenAI streaming error: ${error instanceof Error ? error.message : 'Unknown error'}`,
        'openai',
        error instanceof Error ? error : undefined
      );
    }
  }
}
