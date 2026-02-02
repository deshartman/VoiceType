import { LLMProvider } from '../llm/provider.js';
import { CommandParser } from '../commands/parser.js';
import { CommandExecutor } from '../commands/executor.js';
import { CommandRegistry } from '../commands/registry.js';
import { CommandContext } from '../commands/types.js';
import { SYSTEM_PROMPTS, buildCleanupPrompt, buildContextualEditPrompt, buildIntentDetectionPrompt, buildSmartTranscriptionPrompt } from '../llm/prompts.js';

export interface ProcessorConfig {
  enableTranscriptionCleanup: boolean;
  enableCommandProcessing: boolean;
  autoCapitalize: boolean;
  autoPunctuation: boolean;
}

export interface ProcessorResult {
  text: string;
  commandsExecuted: number;
  errors: string[];
}

export class TextProcessor {
  private llmProvider?: LLMProvider;
  private commandParser: CommandParser;
  private commandExecutor: CommandExecutor;
  private config: ProcessorConfig;
  private buffer: string = '';

  constructor(
    llmProvider?: LLMProvider,
    config: Partial<ProcessorConfig> = {}
  ) {
    this.llmProvider = llmProvider;
    this.commandExecutor = new CommandExecutor(llmProvider);

    const registry = new CommandRegistry();
    this.commandParser = new CommandParser();
    this.commandParser.registerPatterns(registry.getAll());

    this.config = {
      enableTranscriptionCleanup: config.enableTranscriptionCleanup ?? true,
      enableCommandProcessing: config.enableCommandProcessing ?? true,
      autoCapitalize: config.autoCapitalize ?? true,
      autoPunctuation: config.autoPunctuation ?? false,
    };
  }

  setLLMProvider(provider: LLMProvider): void {
    this.llmProvider = provider;
    this.commandExecutor.setLLMProvider(provider);
  }

  updateConfig(config: Partial<ProcessorConfig>): void {
    this.config = { ...this.config, ...config };
  }

  async processTranscript(transcript: string): Promise<ProcessorResult> {
    const errors: string[] = [];
    let text = transcript;
    let commandsExecuted = 0;

    if (this.config.enableCommandProcessing) {
      const { commands, plainText } =
        this.commandParser.parseFromTranscript(transcript);

      text = plainText;

      for (const command of commands) {
        try {
          const context: CommandContext = {
            text: this.buffer + text,
          };

          const result = await this.commandExecutor.execute(command, context);

          if (result.success && result.text !== undefined) {
            text = result.text;
            commandsExecuted++;
          } else if (!result.success && result.error) {
            errors.push(result.error);
          }
        } catch (error) {
          errors.push(
            `Command execution error: ${error instanceof Error ? error.message : 'Unknown'}`
          );
        }
      }
    }

    if (this.config.autoCapitalize && text.length > 0) {
      text = text.charAt(0).toUpperCase() + text.slice(1);
    }

    if (
      this.config.enableTranscriptionCleanup &&
      this.llmProvider &&
      text.length > 20
    ) {
      try {
        const cleanedText = await this.cleanupTranscription(text);
        text = cleanedText;
      } catch (error) {
        errors.push(
          `Transcription cleanup error: ${error instanceof Error ? error.message : 'Unknown'}`
        );
      }
    }

    return {
      text,
      commandsExecuted,
      errors,
    };
  }

  private async cleanupTranscription(text: string): Promise<string> {
    if (!this.llmProvider) {
      return text;
    }

    const prompt = buildCleanupPrompt(text);
    const response = await this.llmProvider.complete({
      messages: [
        { role: 'system', content: SYSTEM_PROMPTS.transcriptionCleanup },
        { role: 'user', content: prompt },
      ],
      temperature: 0.3,
      maxTokens: 2048,
    });

    return response.content.trim();
  }

  appendToBuffer(text: string): void {
    this.buffer += text;
  }

  getBuffer(): string {
    return this.buffer;
  }

  clearBuffer(): void {
    this.buffer = '';
  }

  async processCommand(
    commandText: string,
    targetText: string
  ): Promise<string> {
    const command = this.commandParser.parse(commandText);

    if (!command) {
      throw new Error(`Unrecognized command: ${commandText}`);
    }

    const context: CommandContext = { text: targetText };
    const result = await this.commandExecutor.execute(command, context);

    if (!result.success) {
      throw new Error(result.error || 'Command execution failed');
    }

    return result.text || targetText;
  }

  async processContextualEdit(
    existingText: string,
    editInstruction: string
  ): Promise<string> {
    if (!this.llmProvider) {
      throw new Error('LLM provider not configured for contextual editing');
    }

    if (!existingText.trim()) {
      throw new Error('No existing text to edit');
    }

    if (!editInstruction.trim()) {
      throw new Error('No editing instruction provided');
    }

    const prompt = buildContextualEditPrompt(existingText, editInstruction);

    const response = await this.llmProvider.complete({
      messages: [
        { role: 'system', content: SYSTEM_PROMPTS.contextualEditing },
        { role: 'user', content: prompt },
      ],
      temperature: 0.3,
      maxTokens: 2048,
    });

    return response.content.trim();
  }

  async detectIntent(
    existingText: string,
    newSpeech: string
  ): Promise<'NEW_CONTENT' | 'EDIT_INSTRUCTION'> {
    console.log('[detectIntent] Called with:', { existingText, newSpeech });

    if (!this.llmProvider) {
      console.log('[detectIntent] No LLM provider, defaulting to NEW_CONTENT');
      return 'NEW_CONTENT';
    }

    if (!existingText.trim()) {
      console.log('[detectIntent] No existing text, must be NEW_CONTENT');
      return 'NEW_CONTENT';
    }

    const prompt = buildIntentDetectionPrompt(existingText, newSpeech);
    console.log('[detectIntent] Sending prompt to LLM:', prompt);

    const response = await this.llmProvider.complete({
      messages: [
        { role: 'system', content: SYSTEM_PROMPTS.intentDetection },
        { role: 'user', content: prompt },
      ],
      temperature: 0.1, // Low temperature for consistent classification
      maxTokens: 10, // We only need one word
    });

    const intent = response.content.trim().toUpperCase();
    console.log('[detectIntent] LLM response:', intent);

    // Default to NEW_CONTENT if response is unclear
    if (intent.includes('EDIT')) {
      console.log('[detectIntent] Detected as EDIT_INSTRUCTION');
      return 'EDIT_INSTRUCTION';
    }

    console.log('[detectIntent] Detected as NEW_CONTENT');
    return 'NEW_CONTENT';
  }

  async processSmartTranscription(rawTranscript: string): Promise<string> {
    if (!this.llmProvider) {
      // Without LLM, return raw transcript
      return rawTranscript;
    }

    if (!rawTranscript.trim()) {
      return '';
    }

    console.log('[processSmartTranscription] Processing:', rawTranscript);

    const prompt = buildSmartTranscriptionPrompt(rawTranscript);

    const response = await this.llmProvider.complete({
      messages: [
        { role: 'system', content: SYSTEM_PROMPTS.smartTranscription },
        { role: 'user', content: prompt },
      ],
      temperature: 0.3,
      maxTokens: 2048,
    });

    const cleanedText = response.content.trim();
    console.log('[processSmartTranscription] Result:', cleanedText);

    return cleanedText;
  }

  async processWithIntentDetection(
    existingText: string,
    newSpeech: string
  ): Promise<{ text: string; intent: 'NEW_CONTENT' | 'EDIT_INSTRUCTION' }> {
    // First, process the new speech for self-corrections
    const cleanedSpeech = await this.processSmartTranscription(newSpeech);
    console.log('[processWithIntentDetection] Cleaned speech:', cleanedSpeech);

    if (!existingText) {
      // No existing text, just return the cleaned speech
      return { text: cleanedSpeech, intent: 'NEW_CONTENT' };
    }

    const intent = await this.detectIntent(existingText, cleanedSpeech);

    let resultText: string;

    if (intent === 'EDIT_INSTRUCTION') {
      // Apply edit to existing text
      resultText = await this.processContextualEdit(existingText, cleanedSpeech);
    } else {
      // Append new content
      resultText = existingText ? `${existingText} ${cleanedSpeech}` : cleanedSpeech;
    }

    return { text: resultText, intent };
  }
}
