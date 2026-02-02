export type CommandType =
  | 'navigation'
  | 'editing'
  | 'formatting'
  | 'llm-powered';

export interface CommandPattern {
  id: string;
  type: CommandType;
  patterns: RegExp[];
  description: string;
  requiresLLM?: boolean;
}

export interface ParsedCommand {
  id: string;
  type: CommandType;
  match: string;
  parameters?: Record<string, string>;
  requiresLLM?: boolean;
}

export interface CommandContext {
  text: string;
  cursorPosition?: number;
  selection?: { start: number; end: number };
}

export interface CommandResult {
  success: boolean;
  text?: string;
  cursorPosition?: number;
  error?: string;
}

export type CommandExecutorFn = (
  command: ParsedCommand,
  context: CommandContext
) => Promise<CommandResult> | CommandResult;
