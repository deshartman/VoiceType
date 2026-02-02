export class AnthropicBedrock {
  constructor() {
    throw new Error(
      'Bedrock SDK is not available in browser. Please use OpenAI provider instead.'
    );
  }
}
