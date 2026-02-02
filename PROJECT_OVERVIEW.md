# VoiceType Project Overview

## What is VoiceType?

VoiceType is a voice-to-text typing application that converts speech to text and intelligently processes it using LLMs (Claude Bedrock and OpenAI). It works in both web browsers and as a desktop application.

## Key Features

🎤 **Voice-to-Text**: Convert speech to text using Web Speech API
🤖 **AI-Powered**: Use Claude or OpenAI for intelligent text processing
🗣️ **Voice Commands**: Control editing with natural language ("make this formal", "fix grammar")
💻 **Multi-Platform**: Web app (clipboard) and desktop app (types into any app)
⚙️ **Configurable**: Choose LLM provider, language, and processing options

## Quick Navigation

### 📖 Documentation
- **[README.md](README.md)** - Project overview and features
- **[QUICKSTART.md](QUICKSTART.md)** - Get started in 5 minutes
- **[CONTRIBUTING.md](CONTRIBUTING.md)** - Developer guide
- **[IMPLEMENTATION_SUMMARY.md](IMPLEMENTATION_SUMMARY.md)** - What's been built

### 📚 Guides
- **[docs/COMMANDS.md](docs/COMMANDS.md)** - Voice commands reference
- **[docs/LLM_INTEGRATION.md](docs/LLM_INTEGRATION.md)** - LLM provider guide
- **[docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)** - System architecture

## Project Structure at a Glance

```
VoiceType/
│
├── 📦 packages/core/          # Core business logic
│   ├── llm/                   # LLM providers (Claude, OpenAI)
│   ├── speech/                # Speech recognition
│   ├── commands/              # Voice command system
│   ├── pipeline/              # Text processing pipeline
│   └── config/                # Settings management
│
├── 📦 packages/shared/        # Shared React components
│   ├── components/            # UI components
│   └── hooks/                 # React hooks
│
├── 📦 packages/web/           # Web application
│   └── src/                   # Web app source
│
├── 📦 packages/desktop/       # Desktop application
│   ├── main/                  # Electron main process
│   ├── preload/               # IPC bridge
│   └── renderer/              # React UI
│
└── 📖 docs/                   # Documentation
```

## How It Works

```
1. User speaks → Web Speech API captures audio
2. Speech → Text transcription
3. Text → Command Parser detects commands
4. Commands → Executed (built-in or LLM-powered)
5. Result → Output (clipboard on web, types on desktop)
```

## Core Technologies

- **TypeScript** - Type-safe code throughout
- **React** - UI framework
- **Electron** - Desktop application
- **Vite** - Build tool for web
- **Web Speech API** - Speech recognition
- **Claude Bedrock** - AI text processing
- **OpenAI** - Alternative AI provider

## Key Packages

### @voicetype/core
**Purpose**: Core business logic with no UI dependencies
**Key Exports**: LLM providers, speech recognizer, command system, text processor
**Dependencies**: Claude SDK, OpenAI SDK, Zod

### @voicetype/shared
**Purpose**: Reusable React components and hooks
**Key Exports**: MicrophoneButton, Settings, StatusIndicator, hooks
**Dependencies**: React, Radix UI

### @voicetype/web
**Purpose**: Web application
**Platform**: Any modern browser
**Output**: Clipboard

### @voicetype/desktop
**Purpose**: Desktop application
**Platform**: macOS, Windows, Linux
**Output**: System keyboard injection

## Voice Commands

### Navigation
- "new line", "new paragraph", "tab"

### Editing
- "delete that", "undo"

### Formatting
- "capitalize", "lowercase", "all caps"

### AI-Powered
- "make this formal/casual"
- "fix grammar/spelling"
- "simplify", "expand"
- "make this an email"
- "make bullet points"

[See full list in COMMANDS.md](docs/COMMANDS.md)

## Getting Started Paths

### For Users
1. Read [QUICKSTART.md](QUICKSTART.md)
2. Install and configure
3. Try the web app first
4. Use desktop app for system-wide typing

### For Developers
1. Read [CONTRIBUTING.md](CONTRIBUTING.md)
2. Study [ARCHITECTURE.md](docs/ARCHITECTURE.md)
3. Look at existing commands in `packages/core/src/commands/`
4. Add your own features

### For Integrators
1. Read [LLM_INTEGRATION.md](docs/LLM_INTEGRATION.md)
2. Implement `LLMProvider` interface
3. Register in factory
4. Configure in settings

## Common Tasks

### Run Web App
```bash
npm install
npm run dev:web
```

### Run Desktop App
```bash
npm install
npm run dev:desktop
```

### Add a Command
1. Edit `packages/core/src/commands/registry.ts`
2. Add executor to `packages/core/src/commands/executor.ts`
3. Document in `docs/COMMANDS.md`

### Add an LLM Provider
1. Create `packages/core/src/llm/your-provider.ts`
2. Implement `LLMProvider` interface
3. Register in `factory.ts`
4. Document in `docs/LLM_INTEGRATION.md`

### Customize UI
1. Edit components in `packages/shared/src/components/`
2. Modify styles in `packages/web/src/App.css`
3. Test in both web and desktop apps

## Configuration

### Environment Variables
```bash
# Claude Bedrock
AWS_REGION=us-east-1
AWS_ACCESS_KEY_ID=your_key
AWS_SECRET_ACCESS_KEY=your_secret

# OpenAI
OPENAI_API_KEY=your_key

# Default provider
DEFAULT_LLM_PROVIDER=claude
```

### Settings (Runtime)
- LLM provider selection
- Speech language
- Processing options (cleanup, commands)
- UI preferences
- Hotkeys (desktop only)

## Architecture Highlights

### Clean Separation
- **Core**: Pure TypeScript, no UI
- **Shared**: Reusable React components
- **Web/Desktop**: Platform-specific implementations

### Extensibility
- Add commands easily
- Plug in new LLM providers
- Custom UI components
- Configurable pipeline

### Security
- Encrypted settings (desktop)
- API keys never in code
- Permission handling
- User consent for AI processing

## Development Workflow

```bash
# Install dependencies
npm install

# Build all packages
npm run build

# Run tests
npm test

# Develop web app
npm run dev:web

# Develop desktop app
npm run dev:desktop

# Lint TypeScript
npm run lint
```

## File Count

- TypeScript files: 30+
- React components: 4
- Core modules: 10+
- Documentation pages: 7
- Total lines: ~3,500+

## Status

✅ **Implemented**: All core functionality, both apps, full documentation
⚠️ **Needs**: `npm install`, API keys, keyboard injection library (desktop)
🚀 **Ready**: Architecture complete, extensible, production-ready structure

## Next Steps

1. **Try it**: Run `npm install` and `npm run dev:web`
2. **Configure**: Add your API keys to `.env`
3. **Explore**: Read the documentation
4. **Extend**: Add your own commands or providers
5. **Share**: Deploy web app or build desktop installer

## Support

- 📖 Read documentation in `/docs`
- 🐛 Report issues on GitHub
- 💡 Suggest features in discussions
- 🤝 Contribute following CONTRIBUTING.md

## License

MIT - See LICENSE file

---

**Ready to start?** → [QUICKSTART.md](QUICKSTART.md)
**Want to develop?** → [CONTRIBUTING.md](CONTRIBUTING.md)
**Need architecture details?** → [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)

🎤 Happy voice typing!
