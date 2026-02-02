import { CommandPattern } from './types.js';

export const BUILTIN_COMMANDS: CommandPattern[] = [
  // Navigation Commands
  {
    id: 'new-line',
    type: 'navigation',
    patterns: [/^new line$/i, /^next line$/i, /^line break$/i],
    description: 'Insert a new line',
  },
  {
    id: 'new-paragraph',
    type: 'navigation',
    patterns: [/^new paragraph$/i, /^next paragraph$/i],
    description: 'Insert a new paragraph (double line break)',
  },
  {
    id: 'tab',
    type: 'navigation',
    patterns: [/^tab$/i, /^indent$/i],
    description: 'Insert a tab',
  },

  // Editing Commands
  {
    id: 'delete-last-word',
    type: 'editing',
    patterns: [
      /^delete (that|last word)$/i,
      /^scratch that$/i,
      /^remove last word$/i,
    ],
    description: 'Delete the last word',
  },
  {
    id: 'delete-last-sentence',
    type: 'editing',
    patterns: [
      /^delete (that|last sentence)$/i,
      /^remove last sentence$/i,
    ],
    description: 'Delete the last sentence',
  },
  {
    id: 'undo',
    type: 'editing',
    patterns: [/^undo$/i, /^undo that$/i],
    description: 'Undo last action',
  },

  // Formatting Commands
  {
    id: 'capitalize',
    type: 'formatting',
    patterns: [
      /^capitalize$/i,
      /^capitalize that$/i,
      /^cap that$/i,
      /^uppercase$/i,
    ],
    description: 'Capitalize the last word or sentence',
  },
  {
    id: 'lowercase',
    type: 'formatting',
    patterns: [/^lowercase$/i, /^lowercase that$/i],
    description: 'Convert the last word or sentence to lowercase',
  },
  {
    id: 'all-caps',
    type: 'formatting',
    patterns: [/^all caps$/i, /^all caps that$/i],
    description: 'Convert to all caps',
  },

  // LLM-Powered Commands
  {
    id: 'make-formal',
    type: 'llm-powered',
    patterns: [
      /^make (this|that) (more )?formal$/i,
      /^formalize (this|that)$/i,
    ],
    description: 'Make the text more formal',
    requiresLLM: true,
  },
  {
    id: 'make-casual',
    type: 'llm-powered',
    patterns: [
      /^make (this|that) (more )?casual$/i,
      /^casualize (this|that)$/i,
    ],
    description: 'Make the text more casual',
    requiresLLM: true,
  },
  {
    id: 'fix-grammar',
    type: 'llm-powered',
    patterns: [
      /^fix grammar$/i,
      /^fix (the )?grammar$/i,
      /^correct grammar$/i,
    ],
    description: 'Fix grammar issues',
    requiresLLM: true,
  },
  {
    id: 'fix-spelling',
    type: 'llm-powered',
    patterns: [
      /^fix spelling$/i,
      /^fix (the )?spelling$/i,
      /^correct spelling$/i,
    ],
    description: 'Fix spelling issues',
    requiresLLM: true,
  },
  {
    id: 'simplify',
    type: 'llm-powered',
    patterns: [
      /^simplify (this|that)$/i,
      /^make (this|that) simpler$/i,
    ],
    description: 'Simplify the text',
    requiresLLM: true,
  },
  {
    id: 'expand',
    type: 'llm-powered',
    patterns: [
      /^expand (this|that)$/i,
      /^expand on (this|that)$/i,
      /^elaborate on (this|that)$/i,
    ],
    description: 'Expand and elaborate on the text',
    requiresLLM: true,
  },
  {
    id: 'make-email',
    type: 'llm-powered',
    patterns: [
      /^make (this|that) an email$/i,
      /^turn (this|that) into an email$/i,
      /^format as email$/i,
    ],
    description: 'Format the text as an email',
    requiresLLM: true,
  },
  {
    id: 'make-bullet-points',
    type: 'llm-powered',
    patterns: [
      /^make (this|that) bullet points$/i,
      /^turn (this|that) into (a )?bullet points?$/i,
      /^bulletize (this|that)$/i,
    ],
    description: 'Convert text to bullet points',
    requiresLLM: true,
  },
  {
    id: 'make-professional',
    type: 'llm-powered',
    patterns: [
      /^make (this|that) (more )?professional$/i,
      /^professionalize (this|that)$/i,
    ],
    description: 'Make the text more professional',
    requiresLLM: true,
  },
  {
    id: 'make-friendly',
    type: 'llm-powered',
    patterns: [
      /^make (this|that) (more )?friendly$/i,
      /^friendlier$/i,
    ],
    description: 'Make the text more friendly',
    requiresLLM: true,
  },
];

export class CommandRegistry {
  private commands = new Map<string, CommandPattern>();

  constructor() {
    BUILTIN_COMMANDS.forEach((cmd) => this.register(cmd));
  }

  register(command: CommandPattern): void {
    this.commands.set(command.id, command);
  }

  unregister(commandId: string): void {
    this.commands.delete(commandId);
  }

  get(commandId: string): CommandPattern | undefined {
    return this.commands.get(commandId);
  }

  getAll(): CommandPattern[] {
    return Array.from(this.commands.values());
  }

  getByType(type: CommandPattern['type']): CommandPattern[] {
    return this.getAll().filter((cmd) => cmd.type === type);
  }

  getLLMCommands(): CommandPattern[] {
    return this.getAll().filter((cmd) => cmd.requiresLLM);
  }
}
