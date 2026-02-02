# LLM Integration Guide

VoiceType uses Large Language Models (LLMs) for intelligent text processing. This guide explains how LLM providers work and how to add new ones.

## Supported Providers

### Claude (Bedrock)
- **Model**: Claude 3.5 Sonnet
- **Region**: Configurable (default: us-east-1)
- **Authentication**: AWS credentials
- **Best For**: High-quality text transformation, nuanced understanding

### OpenAI
- **Model**: GPT-4 Turbo
- **Authentication**: API key
- **Best For**: Fast responses, wide availability

## Provider Architecture

### Interface

All LLM providers implement the `LLMProvider` abstract class:

```typescript
abstract class LLMProvider {
  abstract complete(request: LLMRequest): Promise<LLMResponse>;
  abstract stream(request: LLMRequest): AsyncGenerator<string>;
  abstract isConfigured(): boolean;
}
```

### Request/Response Types

```typescript
interface LLMRequest {
  messages: LLMMessage[];
  temperature?: number;
  maxTokens?: number;
}

interface LLMResponse {
  content: string;
  usage?: {
    promptTokens: number;
    completionTokens: number;
    totalTokens: number;
  };
}
```

## How LLMs Are Used

### 1. Command Processing

When you say "make this formal", VoiceType:

1. Detects the command pattern
2. Builds a prompt with system instructions
3. Sends text + command to LLM
4. Returns transformed text

**System Prompt:**
```
You are a voice command processor. When the user says a command
like "make this more formal", you should apply the transformation
and return ONLY the transformed text.
```

### 2. Transcription Cleanup

After transcription completes, VoiceType optionally:

1. Sends raw transcription to LLM
2. LLM adds punctuation and fixes obvious errors
3. Returns cleaned text

**System Prompt:**
```
You are a transcription cleanup assistant. Improve voice-to-text
transcriptions by adding proper punctuation, fixing obvious errors,
and capitalizing appropriately. Preserve the user's original meaning.
```

### 3. Text Transformation

For commands like "make this an email":

1. User dictates content
2. Command triggers transformation
3. LLM restructures content into requested format
4. Returns formatted output

## Configuration

### Claude Bedrock

**Environment Variables:**
```bash
AWS_REGION=us-east-1
AWS_ACCESS_KEY_ID=your_access_key
AWS_SECRET_ACCESS_KEY=your_secret_key
```

**Code:**
```typescript
const provider = new ClaudeBedrockProvider({
  type: 'claude',
  region: 'us-east-1',
  model: 'anthropic.claude-3-5-sonnet-20241022-v2:0', // optional
});
```

### OpenAI

**Environment Variable:**
```bash
OPENAI_API_KEY=your_api_key
```

**Code:**
```typescript
const provider = new OpenAIProvider({
  type: 'openai',
  apiKey: process.env.OPENAI_API_KEY,
  model: 'gpt-4-turbo-preview', // optional
});
```

## Adding a New Provider

### Step 1: Create Provider Class

Create `packages/core/src/llm/new-provider.ts`:

```typescript
import { LLMProvider, LLMRequest, LLMResponse } from './provider';

export class NewProvider extends LLMProvider {
  private client: any;

  constructor(config: LLMProviderConfig) {
    super(config);
    // Initialize client
  }

  isConfigured(): boolean {
    // Check if API key/credentials exist
    return Boolean(this.config.apiKey);
  }

  async complete(request: LLMRequest): Promise<LLMResponse> {
    // Implementation
  }

  async *stream(request: LLMRequest): AsyncGenerator<string> {
    // Implementation
  }
}
```

### Step 2: Register in Factory

Update `packages/core/src/llm/factory.ts`:

```typescript
import { NewProvider } from './new-provider';

export class LLMProviderFactory {
  static createProvider(config: LLMProviderConfig): LLMProvider {
    switch (config.type) {
      case 'claude':
        return new ClaudeBedrockProvider(config);
      case 'openai':
        return new OpenAIProvider(config);
      case 'new-provider':
        return new NewProvider(config);
      default:
        throw new Error(`Unknown provider: ${config.type}`);
    }
  }
}
```

### Step 3: Update Types

Update `packages/core/src/llm/provider.ts`:

```typescript
export const LLMProviderType = z.enum(['claude', 'openai', 'new-provider']);
```

### Step 4: Add to Settings

Update `packages/core/src/config/settings.ts` to include new provider configuration.

## Prompt Engineering

### Best Practices

1. **Clear Instructions**: Be explicit about what you want
2. **Preserve User Intent**: Don't change meaning
3. **Return Only Result**: No explanations or meta-commentary
4. **Handle Edge Cases**: Empty input, very long text, etc.

### Example Prompts

**Good:**
```
Transform the following text to a professional tone.
Return only the transformed text.

Text: {user_text}
```

**Bad:**
```
Can you help me make this more professional? Let me know
what you think about: {user_text}
```

### Custom Prompts

You can customize prompts in `packages/core/src/llm/prompts.ts`:

```typescript
export const SYSTEM_PROMPTS = {
  commandProcessing: `...`,
  transcriptionCleanup: `...`,
  textTransformation: `...`,
  customTask: `Your custom system prompt here`,
};
```

## Rate Limiting

Consider implementing rate limiting for LLM requests:

```typescript
class RateLimitedProvider extends LLMProvider {
  private lastRequest = 0;
  private minInterval = 1000; // 1 second

  async complete(request: LLMRequest): Promise<LLMResponse> {
    const now = Date.now();
    const timeSinceLastRequest = now - this.lastRequest;

    if (timeSinceLastRequest < this.minInterval) {
      await new Promise(resolve =>
        setTimeout(resolve, this.minInterval - timeSinceLastRequest)
      );
    }

    this.lastRequest = Date.now();
    return super.complete(request);
  }
}
```

## Error Handling

Always wrap LLM calls in try-catch:

```typescript
try {
  const response = await provider.complete(request);
  return response.content;
} catch (error) {
  if (error instanceof LLMProviderError) {
    // Handle provider-specific error
    console.error(`${error.provider} error:`, error.message);
  }
  // Fallback behavior
  return originalText;
}
```

## Cost Optimization

1. **Cache Results**: Identical inputs return cached outputs
2. **Adjust Temperature**: Lower for consistent results (0.3), higher for creative (0.9)
3. **Limit Tokens**: Set reasonable `maxTokens` limits
4. **Batch Requests**: Combine multiple operations when possible
5. **Use Cheaper Models**: Consider using faster/cheaper models for simple tasks

## Testing

Mock the LLM provider in tests:

```typescript
class MockLLMProvider extends LLMProvider {
  async complete(request: LLMRequest): Promise<LLMResponse> {
    return {
      content: 'mocked response',
      usage: { promptTokens: 10, completionTokens: 5, totalTokens: 15 },
    };
  }

  async *stream(request: LLMRequest): AsyncGenerator<string> {
    yield 'mocked';
    yield ' response';
  }

  isConfigured(): boolean {
    return true;
  }
}
```

## Security Considerations

1. **API Key Storage**: Never commit API keys
2. **User Data**: Be transparent about what's sent to LLMs
3. **Content Filtering**: Consider filtering sensitive data before sending
4. **Privacy Mode**: Offer option to disable LLM processing

## Performance

### Latency
- Claude Bedrock: ~1-3s for typical requests
- OpenAI: ~0.5-2s for typical requests
- Streaming: Improves perceived latency for long responses

### Optimization Tips
- Use streaming for better UX on long responses
- Cache provider instances (done automatically by factory)
- Process commands asynchronously
- Show loading states during processing
