import { LLMProvider, LLMProviderConfig, LLMProviderType } from './provider.js';
import { ClaudeBedrockProvider } from './claude-provider.js';
import { OpenAIProvider } from './openai-provider.js';

export class LLMProviderFactory {
  private static providers = new Map<string, LLMProvider>();

  static createProvider(config: LLMProviderConfig): LLMProvider {
    const cacheKey = `${config.type}-${config.apiKey || 'default'}`;

    if (this.providers.has(cacheKey)) {
      return this.providers.get(cacheKey)!;
    }

    let provider: LLMProvider;

    switch (config.type) {
      case 'claude':
        provider = new ClaudeBedrockProvider(config);
        break;
      case 'openai':
        provider = new OpenAIProvider(config);
        break;
      default:
        throw new Error(`Unknown LLM provider type: ${config.type}`);
    }

    this.providers.set(cacheKey, provider);
    return provider;
  }

  static clearCache(): void {
    this.providers.clear();
  }

  static getAvailableProviders(): LLMProviderType[] {
    const providers: LLMProviderType[] = [];

    const claudeConfig: LLMProviderConfig = {
      type: 'claude',
      region: process.env.AWS_REGION || 'us-east-1',
    };
    const claudeProvider = new ClaudeBedrockProvider(claudeConfig);
    if (claudeProvider.isConfigured()) {
      providers.push('claude');
    }

    const openaiConfig: LLMProviderConfig = {
      type: 'openai',
      apiKey: process.env.OPENAI_API_KEY,
    };
    const openaiProvider = new OpenAIProvider(openaiConfig);
    if (openaiProvider.isConfigured()) {
      providers.push('openai');
    }

    return providers;
  }
}
