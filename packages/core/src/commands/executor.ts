import {
  ParsedCommand,
  CommandContext,
  CommandResult,
  CommandExecutorFn,
} from './types.js';
import { LLMProvider } from '../llm/provider.js';
import { buildCommandPrompt, SYSTEM_PROMPTS } from '../llm/prompts.js';

export class CommandExecutor {
  private executors = new Map<string, CommandExecutorFn>();
  private history: Array<{ context: CommandContext; result: CommandResult }> =
    [];
  private llmProvider?: LLMProvider;

  constructor(llmProvider?: LLMProvider) {
    this.llmProvider = llmProvider;
    this.registerBuiltinExecutors();
  }

  setLLMProvider(provider: LLMProvider): void {
    this.llmProvider = provider;
  }

  private registerBuiltinExecutors(): void {
    this.register('new-line', (_cmd, ctx) => ({
      success: true,
      text: ctx.text + '\n',
    }));

    this.register('new-paragraph', (_cmd, ctx) => ({
      success: true,
      text: ctx.text + '\n\n',
    }));

    this.register('tab', (_cmd, ctx) => ({
      success: true,
      text: ctx.text + '\t',
    }));

    this.register('delete-last-word', (_cmd, ctx) => {
      const words = ctx.text.trim().split(/\s+/);
      words.pop();
      return {
        success: true,
        text: words.join(' '),
      };
    });

    this.register('delete-last-sentence', (_cmd, ctx) => {
      const sentences = ctx.text.split(/[.!?]+/);
      sentences.pop();
      return {
        success: true,
        text: sentences.join('. ').trim() + (sentences.length > 0 ? '.' : ''),
      };
    });

    this.register('undo', () => {
      if (this.history.length === 0) {
        return {
          success: false,
          error: 'Nothing to undo',
        };
      }

      const previous = this.history.pop()!;
      return {
        success: true,
        text: previous.context.text,
        cursorPosition: previous.context.cursorPosition,
      };
    });

    this.register('capitalize', (_cmd, ctx) => {
      const words = ctx.text.trim().split(/\s+/);
      if (words.length === 0) {
        return { success: false, error: 'No text to capitalize' };
      }

      words[words.length - 1] =
        words[words.length - 1].charAt(0).toUpperCase() +
        words[words.length - 1].slice(1);

      return {
        success: true,
        text: words.join(' '),
      };
    });

    this.register('lowercase', (_cmd, ctx) => {
      const words = ctx.text.trim().split(/\s+/);
      if (words.length === 0) {
        return { success: false, error: 'No text to lowercase' };
      }

      words[words.length - 1] = words[words.length - 1].toLowerCase();

      return {
        success: true,
        text: words.join(' '),
      };
    });

    this.register('all-caps', (_cmd, ctx) => {
      const words = ctx.text.trim().split(/\s+/);
      if (words.length === 0) {
        return { success: false, error: 'No text to capitalize' };
      }

      words[words.length - 1] = words[words.length - 1].toUpperCase();

      return {
        success: true,
        text: words.join(' '),
      };
    });

    const llmCommands = [
      'make-formal',
      'make-casual',
      'fix-grammar',
      'fix-spelling',
      'simplify',
      'expand',
      'make-email',
      'make-bullet-points',
      'make-professional',
      'make-friendly',
    ];

    llmCommands.forEach((commandId) => {
      this.register(commandId, async (_cmd, ctx) =>
        this.executeLLMCommand(_cmd, ctx)
      );
    });
  }

  register(commandId: string, executor: CommandExecutorFn): void {
    this.executors.set(commandId, executor);
  }

  async execute(
    command: ParsedCommand,
    context: CommandContext
  ): Promise<CommandResult> {
    const executor = this.executors.get(command.id);

    if (!executor) {
      return {
        success: false,
        error: `No executor found for command: ${command.id}`,
      };
    }

    try {
      const result = await executor(command, context);

      if (result.success) {
        this.history.push({ context, result });

        if (this.history.length > 50) {
          this.history.shift();
        }
      }

      return result;
    } catch (error) {
      return {
        success: false,
        error:
          error instanceof Error ? error.message : 'Unknown error occurred',
      };
    }
  }

  private async executeLLMCommand(
    command: ParsedCommand,
    context: CommandContext
  ): Promise<CommandResult> {
    if (!this.llmProvider) {
      return {
        success: false,
        error: 'LLM provider not configured',
      };
    }

    if (!context.text.trim()) {
      return {
        success: false,
        error: 'No text to process',
      };
    }

    try {
      const commandInstruction = this.getCommandInstruction(command.id);
      const prompt = buildCommandPrompt(commandInstruction, context.text);

      const response = await this.llmProvider.complete({
        messages: [
          { role: 'system', content: SYSTEM_PROMPTS.commandProcessing },
          { role: 'user', content: prompt },
        ],
        temperature: 0.7,
        maxTokens: 2048,
      });

      return {
        success: true,
        text: response.content.trim(),
      };
    } catch (error) {
      return {
        success: false,
        error:
          error instanceof Error
            ? `LLM error: ${error.message}`
            : 'LLM processing failed',
      };
    }
  }

  private getCommandInstruction(commandId: string): string {
    const instructions: Record<string, string> = {
      'make-formal': 'Make this text more formal and professional',
      'make-casual': 'Make this text more casual and conversational',
      'fix-grammar': 'Fix any grammar issues in this text',
      'fix-spelling': 'Fix any spelling issues in this text',
      simplify: 'Simplify this text to make it easier to understand',
      expand: 'Expand and elaborate on this text with more details',
      'make-email': 'Format this text as a professional email',
      'make-bullet-points': 'Convert this text into bullet points',
      'make-professional':
        'Make this text more professional and business-appropriate',
      'make-friendly': 'Make this text more friendly and approachable',
    };

    return instructions[commandId] || 'Process this text';
  }

  clearHistory(): void {
    this.history = [];
  }

  getHistory(): Array<{ context: CommandContext; result: CommandResult }> {
    return [...this.history];
  }
}
