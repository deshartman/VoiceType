# VoiceType

A voice-to-text typing application that converts speech to text and types it directly into the active application. Uses LLMs (Claude Bedrock and OpenAI) for intelligent command processing, transcription cleanup, and smart text transformation.

## Features

- **Real-time Voice Transcription**: Convert speech to text using Web Speech API
- **Voice Commands**: Control editing with natural language commands
- **LLM-Powered Processing**:
  - Clean up transcription (grammar, punctuation)
  - Process voice commands (e.g., "make this more formal")
  - Transform text (emails, code documentation, bullet points)
- **Multi-Platform**: Desktop (Electron) and Web versions
- **Provider Selection**: Choose between Claude Bedrock or OpenAI

## Architecture

VoiceType is built as a monorepo with four packages:

- **`@voicetype/core`**: Core business logic (speech recognition, LLM integration, command processing)
- **`@voicetype/shared`**: Shared React components and hooks
- **`@voicetype/web`**: Web application (clipboard-based output)
- **`@voicetype/desktop`**: Electron desktop app (system keyboard injection)

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Build all packages
npm run build
```

### Configuration

Copy `.env.example` to `.env` and configure your API keys:

```bash
cp .env.example .env
```

Then edit `.env` with your credentials:

```env
# For Claude Bedrock
AWS_REGION=us-east-1
AWS_ACCESS_KEY_ID=your_key
AWS_SECRET_ACCESS_KEY=your_secret

# For OpenAI
OPENAI_API_KEY=your_key

# Default provider
DEFAULT_LLM_PROVIDER=claude
```

### Running the Applications

#### Web App

```bash
npm run dev:web
```

Open http://localhost:3000

#### Desktop App

```bash
npm run dev:desktop
```

## Usage

### Basic Usage

1. Click the microphone button or press the hotkey (default: `Cmd+Shift+Space`)
2. Speak naturally
3. Your speech will be transcribed and processed
4. Desktop: Text is typed into the active application
5. Web: Text is available to copy to clipboard

### Voice Commands

VoiceType recognizes natural language commands:

#### Navigation
- "new line" - Insert a line break
- "new paragraph" - Insert a paragraph break
- "tab" - Insert a tab

#### Editing
- "delete that" / "scratch that" - Delete last word
- "delete last sentence" - Delete the last sentence
- "undo" - Undo last action

#### Formatting
- "capitalize" - Capitalize last word
- "all caps" - Make last word uppercase
- "lowercase" - Make last word lowercase

#### LLM-Powered Commands
- "make this formal" - Make text more formal
- "make this casual" - Make text more casual
- "fix grammar" - Fix grammar issues
- "fix spelling" - Fix spelling issues
- "simplify this" - Simplify the text
- "expand on this" - Elaborate and expand
- "make this an email" - Format as email
- "make bullet points" - Convert to bullet list
- "make this professional" - Professional tone
- "make this friendly" - Friendly tone

See [COMMANDS.md](docs/COMMANDS.md) for complete command reference.

## Development

### Project Structure

```
voicetype/
├── packages/
│   ├── core/           # Core logic
│   ├── shared/         # Shared UI components
│   ├── web/            # Web app
│   └── desktop/        # Desktop app
├── package.json        # Root workspace config
└── tsconfig.json       # TypeScript config
```

### Building

```bash
# Build all packages
npm run build

# Build specific package
npm run build -w @voicetype/core
```

### Testing

```bash
# Run tests
npm test
```

## Desktop App Features

### System Integration
- Global hotkeys for hands-free operation
- System tray integration
- Types into any active application
- macOS accessibility permissions handling

### Keyboard Injection
The desktop app can type text directly into any application. On first run, you'll need to grant accessibility permissions.

## Security

- API keys are stored encrypted in the desktop app
- Web version stores keys in browser localStorage (use with caution)
- No data is sent to third parties except chosen LLM provider
- All processing happens locally except LLM requests

## Contributing

Contributions are welcome! Please read the contributing guidelines before submitting PRs.

## License

MIT

## Troubleshooting

### Microphone Not Working
- Web: Check browser permissions for microphone access
- Desktop: Grant microphone permission in system settings

### LLM Commands Not Working
- Verify API keys are configured correctly
- Check internet connection
- Ensure chosen provider (Claude/OpenAI) is accessible

### Desktop App Can't Type
- macOS: Grant accessibility permissions in System Preferences > Security & Privacy > Accessibility
- Windows: Run as administrator (first time only)

## Documentation

- [Commands Reference](docs/COMMANDS.md)
- [LLM Integration Guide](docs/LLM_INTEGRATION.md)
- [Architecture Overview](docs/ARCHITECTURE.md)

## Roadmap

- [ ] Multi-language support
- [ ] Custom vocabulary training
- [ ] Voice profiles
- [ ] App-specific integrations (Notion, Google Docs)
- [ ] Local LLM support (Ollama)
- [ ] Mobile apps
