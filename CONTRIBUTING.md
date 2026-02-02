# Contributing to VoiceType

Thank you for your interest in contributing to VoiceType! This guide will help you get started.

## Development Setup

### Prerequisites

- Node.js 18+
- npm 9+
- Git

### Initial Setup

1. Clone the repository
```bash
git clone <repository-url>
cd VoiceType
```

2. Install dependencies
```bash
npm install
```

3. Configure environment
```bash
cp .env.example .env
# Edit .env with your API keys
```

4. Build all packages
```bash
npm run build
```

## Project Structure

```
VoiceType/
├── packages/
│   ├── core/       # Core logic (no UI)
│   ├── shared/     # Shared React components
│   ├── web/        # Web application
│   └── desktop/    # Electron desktop app
├── docs/           # Documentation
└── package.json    # Root workspace config
```

## Development Workflow

### Working on Core Logic

```bash
cd packages/core

# Watch mode for development
npm run dev

# Run tests
npm test

# Type check
npm run lint
```

### Working on Web App

```bash
# From root
npm run dev:web

# Or from package
cd packages/web
npm run dev
```

### Working on Desktop App

```bash
# From root
npm run dev:desktop

# Or from package
cd packages/desktop
npm run dev
```

### Working on Shared Components

```bash
cd packages/shared

# Watch mode
npm run dev

# Run component tests
npm test
```

## Making Changes

### 1. Create a Branch

```bash
git checkout -b feature/your-feature-name
# or
git checkout -b fix/your-bug-fix
```

### 2. Make Your Changes

Follow the coding standards below.

### 3. Test Your Changes

```bash
# Run tests in affected packages
npm test

# Test web app manually
npm run dev:web

# Test desktop app manually
npm run dev:desktop
```

### 4. Commit Your Changes

Use conventional commit messages:

```bash
git commit -m "feat: add new voice command"
git commit -m "fix: resolve speech recognition issue"
git commit -m "docs: update command reference"
git commit -m "refactor: improve LLM provider interface"
```

Types:
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation
- `refactor`: Code refactoring
- `test`: Adding tests
- `chore`: Maintenance

### 5. Submit a Pull Request

1. Push your branch
```bash
git push origin feature/your-feature-name
```

2. Open a pull request on GitHub
3. Describe your changes
4. Link any related issues

## Coding Standards

### TypeScript

- Use TypeScript for all code
- Provide explicit types for public APIs
- Avoid `any` type
- Use interfaces for objects
- Use type aliases for unions

### Code Style

```typescript
// Good
export interface CommandPattern {
  id: string;
  type: CommandType;
  patterns: RegExp[];
  description: string;
}

// Avoid
export interface CommandPattern {
  id: any;
  type: string;
  patterns: any[];
}
```

### React Components

```tsx
// Good
interface MicrophoneButtonProps {
  isListening: boolean;
  onClick: () => void;
}

export function MicrophoneButton({
  isListening,
  onClick,
}: MicrophoneButtonProps) {
  return <button onClick={onClick}>...</button>;
}

// Use functional components
// Use TypeScript props
// Export named components
```

### Naming Conventions

- **Files**: `kebab-case.ts` or `PascalCase.tsx` (components)
- **Functions**: `camelCase`
- **Classes**: `PascalCase`
- **Constants**: `UPPER_SNAKE_CASE`
- **Types/Interfaces**: `PascalCase`

### Comments

```typescript
// Good: Explain WHY, not WHAT
// Use LLM for command processing because it handles
// natural language variations better than regex
const result = await llmProvider.complete(request);

// Avoid: Obvious comments
// Call the LLM provider
const result = await llmProvider.complete(request);
```

## Adding Features

### Adding a New Voice Command

1. Add pattern to `packages/core/src/commands/registry.ts`:

```typescript
{
  id: 'your-command',
  type: 'editing',
  patterns: [/^your pattern$/i],
  description: 'What your command does',
}
```

2. Add executor to `packages/core/src/commands/executor.ts`:

```typescript
this.register('your-command', (cmd, ctx) => {
  // Implementation
  return { success: true, text: modifiedText };
});
```

3. Document in `docs/COMMANDS.md`

4. Add tests

### Adding a New LLM Provider

1. Create `packages/core/src/llm/your-provider.ts`:

```typescript
export class YourProvider extends LLMProvider {
  async complete(request: LLMRequest): Promise<LLMResponse> {
    // Implementation
  }

  async *stream(request: LLMRequest): AsyncGenerator<string> {
    // Implementation
  }

  isConfigured(): boolean {
    // Check configuration
  }
}
```

2. Register in `packages/core/src/llm/factory.ts`

3. Update types in `packages/core/src/llm/provider.ts`

4. Add to settings schema

5. Document in `docs/LLM_INTEGRATION.md`

### Adding a UI Component

1. Create component in `packages/shared/src/components/`:

```tsx
interface YourComponentProps {
  // Props
}

export function YourComponent(props: YourComponentProps) {
  return <div>...</div>;
}
```

2. Export from `packages/shared/src/index.ts`

3. Add styles (inline or CSS)

4. Write tests

5. Update documentation

## Testing

### Unit Tests

```typescript
import { describe, it, expect } from 'vitest';

describe('CommandParser', () => {
  it('should parse new line command', () => {
    const parser = new CommandParser();
    const result = parser.parse('new line');
    expect(result?.id).toBe('new-line');
  });
});
```

### Component Tests

```tsx
import { render, screen } from '@testing-library/react';
import { MicrophoneButton } from './MicrophoneButton';

describe('MicrophoneButton', () => {
  it('should render with listening state', () => {
    render(
      <MicrophoneButton
        isListening={true}
        isAvailable={true}
        onClick={() => {}}
      />
    );
    expect(screen.getByText(/listening/i)).toBeInTheDocument();
  });
});
```

### Running Tests

```bash
# All tests
npm test

# Specific package
npm test -w @voicetype/core

# Watch mode
npm test -- --watch
```

## Documentation

### Code Documentation

- Document public APIs with JSDoc
- Explain complex algorithms
- Provide usage examples

```typescript
/**
 * Parses voice commands from natural language text.
 *
 * @param text - The text to parse
 * @returns Parsed command or null if no command found
 *
 * @example
 * ```ts
 * const parser = new CommandParser();
 * const cmd = parser.parse('new line');
 * // Returns: { id: 'new-line', type: 'navigation', ... }
 * ```
 */
parse(text: string): ParsedCommand | null {
  // Implementation
}
```

### User Documentation

When adding features, update:
- `README.md` - If it affects getting started
- `docs/COMMANDS.md` - For new commands
- `docs/LLM_INTEGRATION.md` - For LLM changes
- `docs/ARCHITECTURE.md` - For architectural changes

## Performance Guidelines

### Do's
- ✅ Cache expensive computations
- ✅ Debounce rapid events
- ✅ Use streaming for long responses
- ✅ Lazy load components
- ✅ Memoize React components when appropriate

### Don'ts
- ❌ Synchronous blocking operations
- ❌ Unnecessary re-renders
- ❌ Large bundle sizes
- ❌ Memory leaks (event listeners, timers)

## Security Guidelines

### API Keys
- Never commit API keys
- Use environment variables
- Encrypt in storage
- Validate on server side

### User Data
- Minimize data collection
- Get consent for LLM processing
- No logging of sensitive data
- Clear data retention policy

### Dependencies
- Audit dependencies regularly
- Keep packages updated
- Review new dependencies

## Accessibility

All UI components must:
- Work with keyboard only
- Have proper ARIA labels
- Support screen readers
- Meet WCAG 2.1 AA standards

```tsx
// Good
<button
  onClick={onClick}
  aria-label="Start recording"
  aria-pressed={isListening}
>
  <MicIcon />
  <span className="sr-only">Start recording</span>
</button>
```

## Release Process

1. Update version in package.json files
2. Update CHANGELOG.md
3. Create git tag
4. Build release artifacts
5. Publish to npm (if applicable)
6. Create GitHub release

## Getting Help

- Check existing documentation
- Search issues on GitHub
- Ask in discussions
- Join community chat

## Code of Conduct

- Be respectful and inclusive
- Provide constructive feedback
- Focus on the code, not the person
- Help others learn and grow

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

## Questions?

Feel free to open an issue with the "question" label or start a discussion.

Thank you for contributing to VoiceType! 🎤✨
