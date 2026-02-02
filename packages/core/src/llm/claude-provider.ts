import { AnthropicBedrock } from '@anthropic-ai/bedrock-sdk';
import {
  LLMProvider,
  LLMRequest,
  LLMResponse,
  LLMProviderConfig,
  LLMProviderError,
} from './provider.js';

export class ClaudeBedrockProvider extends LLMProvider {
  private client: AnthropicBedrock | null = null;
  private defaultModel = 'anthropic.claude-3-5-sonnet-20241022-v2:0';

  constructor(config: LLMProviderConfig) {
    super(config);
    if (this.isConfigured()) {
      this.client = new AnthropicBedrock({
        awsRegion: config.region || 'us-east-1',
      });
    }
  }

  isConfigured(): boolean {
    // Bedrock SDK doesn't work in browser
    if (typeof window !== 'undefined') {
      return false;
    }
    return Boolean(
      typeof process !== 'undefined' &&
        process.env?.AWS_ACCESS_KEY_ID &&
        process.env?.AWS_SECRET_ACCESS_KEY &&
        this.config.region
    );
  }

  async complete(request: LLMRequest): Promise<LLMResponse> {
    if (!this.client) {
      throw new LLMProviderError(
        'Claude Bedrock provider not configured. Please set AWS credentials.',
        'claude'
      );
    }

    try {
      const systemMessages = request.messages.filter((m) => m.role === 'system');
      const conversationMessages = request.messages.filter(
        (m) => m.role !== 'system'
      );

      const response = await this.client.messages.create({
        model: this.config.model || this.defaultModel,
        max_tokens: request.maxTokens || 4096,
        temperature: request.temperature || 0.7,
        system:
          systemMessages.length > 0
            ? systemMessages.map((m) => m.content).join('\n')
            : undefined,
        messages: conversationMessages.map((m) => ({
          role: m.role as 'user' | 'assistant',
          content: m.content,
        })),
      });

      const textContent = response.content.find((c) => c.type === 'text');

      return {
        content: textContent?.type === 'text' ? textContent.text : '',
        usage: {
          promptTokens: response.usage.input_tokens,
          completionTokens: response.usage.output_tokens,
          totalTokens: response.usage.input_tokens + response.usage.output_tokens,
        },
      };
    } catch (error) {
      throw new LLMProviderError(
        `Claude Bedrock API error: ${error instanceof Error ? error.message : 'Unknown error'}`,
        'claude',
        error instanceof Error ? error : undefined
      );
    }
  }

  async *stream(request: LLMRequest): AsyncGenerator<string> {
    if (!this.client) {
      throw new LLMProviderError(
        'Claude Bedrock provider not configured. Please set AWS credentials.',
        'claude'
      );
    }

    try {
      const systemMessages = request.messages.filter((m) => m.role === 'system');
      const conversationMessages = request.messages.filter(
        (m) => m.role !== 'system'
      );

      const stream = await this.client.messages.create({
        model: this.config.model || this.defaultModel,
        max_tokens: request.maxTokens || 4096,
        temperature: request.temperature || 0.7,
        stream: true,
        system:
          systemMessages.length > 0
            ? systemMessages.map((m) => m.content).join('\n')
            : undefined,
        messages: conversationMessages.map((m) => ({
          role: m.role as 'user' | 'assistant',
          content: m.content,
        })),
      });

      for await (const event of stream) {
        if (
          event.type === 'content_block_delta' &&
          event.delta.type === 'text_delta'
        ) {
          yield event.delta.text;
        }
      }
    } catch (error) {
      throw new LLMProviderError(
        `Claude Bedrock streaming error: ${error instanceof Error ? error.message : 'Unknown error'}`,
        'claude',
        error instanceof Error ? error : undefined
      );
    }
  }
}
