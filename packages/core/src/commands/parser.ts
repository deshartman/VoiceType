import { CommandPattern, ParsedCommand } from './types.js';

export class CommandParser {
  private patterns: CommandPattern[] = [];

  registerPattern(pattern: CommandPattern): void {
    this.patterns.push(pattern);
  }

  registerPatterns(patterns: CommandPattern[]): void {
    patterns.forEach((pattern) => this.registerPattern(pattern));
  }

  parse(text: string): ParsedCommand | null {
    const lowerText = text.toLowerCase().trim();

    for (const pattern of this.patterns) {
      for (const regex of pattern.patterns) {
        const match = lowerText.match(regex);
        if (match) {
          return {
            id: pattern.id,
            type: pattern.type,
            match: match[0],
            parameters: this.extractParameters(match),
            requiresLLM: pattern.requiresLLM,
          };
        }
      }
    }

    return null;
  }

  parseFromTranscript(transcript: string): {
    commands: ParsedCommand[];
    plainText: string;
  } {
    const sentences = this.splitIntoSentences(transcript);
    const commands: ParsedCommand[] = [];
    const plainTextParts: string[] = [];

    for (const sentence of sentences) {
      const command = this.parse(sentence);
      if (command) {
        commands.push(command);
      } else {
        plainTextParts.push(sentence);
      }
    }

    return {
      commands,
      plainText: plainTextParts.join(' ').trim(),
    };
  }

  private extractParameters(match: RegExpMatchArray): Record<string, string> {
    const params: Record<string, string> = {};

    if (match.groups) {
      Object.entries(match.groups).forEach(([key, value]) => {
        if (value) {
          params[key] = value;
        }
      });
    }

    return params;
  }

  private splitIntoSentences(text: string): string[] {
    return text
      .split(/[.!?]+/)
      .map((s) => s.trim())
      .filter((s) => s.length > 0);
  }

  isCommand(text: string): boolean {
    return this.parse(text) !== null;
  }
}
