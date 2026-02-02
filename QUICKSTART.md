# VoiceType Quick Start Guide

Get up and running with VoiceType in 5 minutes.

## Prerequisites

- Node.js 18 or higher
- npm (comes with Node.js)
- Either:
  - AWS account with Bedrock access (for Claude)
  - OpenAI API key (for OpenAI)

## Installation

```bash
# Clone or navigate to the project
cd VoiceType

# Install dependencies
npm install
```

This installs dependencies for all packages in the monorepo.

## Configuration

1. Copy the environment template:
```bash
cp .env.example .env
```

2. Edit `.env` and add your credentials:

### Option A: Claude Bedrock
```env
AWS_REGION=us-east-1
AWS_ACCESS_KEY_ID=your_access_key_here
AWS_SECRET_ACCESS_KEY=your_secret_key_here
DEFAULT_LLM_PROVIDER=claude
```

### Option B: OpenAI
```env
OPENAI_API_KEY=your_api_key_here
DEFAULT_LLM_PROVIDER=openai
```

## Run the Web App

```bash
npm run dev:web
```

Open your browser to http://localhost:3000

**First Time Setup:**
1. Click the settings icon (⚙️)
2. Verify your LLM provider is selected
3. Choose your language
4. Click Save

**Usage:**
1. Click the microphone button
2. Grant microphone permission if prompted
3. Speak naturally
4. View your transcription
5. Click "Copy to Clipboard" to use the text

## Run the Desktop App

```bash
npm run dev:desktop
```

**First Time Setup:**
1. Grant microphone permission when prompted
2. On macOS: Grant accessibility permission in System Preferences
3. Open settings (⚙️) and configure

**Usage:**
1. Click microphone or press `Cmd+Shift+Space` (Mac) / `Ctrl+Shift+Space` (Windows/Linux)
2. Speak naturally
3. Text will be typed into your active application

## Try Voice Commands

While speaking, try these commands:

**Formatting:**
- "new line" - Adds a line break
- "new paragraph" - Adds a paragraph break
- "capitalize" - Capitalizes last word

**Editing:**
- "delete that" - Removes last word
- "undo" - Undoes last action

**AI-Powered:**
- "fix grammar" - Corrects grammar
- "make this formal" - Makes text more formal
- "make this an email" - Formats as an email

Example: "hey team new paragraph just wanted to share an update make this formal"

## Common Issues

### Microphone not working
- **Browser:** Check permissions in browser settings
- **Desktop:** Grant permission in system settings

### LLM commands not responding
- Verify API keys are correct in `.env`
- Check internet connection
- Look for errors in console

### Desktop app won't type
- **macOS:** Grant accessibility permission in System Preferences > Security & Privacy > Accessibility
- **Windows:** Run as administrator once
- **Linux:** Ensure X11 is running

## Building for Production

### Web App
```bash
npm run build:web
```

Output: `packages/web/dist/`

Deploy to any static hosting (Vercel, Netlify, etc.)

### Desktop App
```bash
npm run build:desktop
npm run package
```

Output: `packages/desktop/release/`

Platform-specific installers will be created.

## Next Steps

- Read [COMMANDS.md](docs/COMMANDS.md) for full command list
- Check [ARCHITECTURE.md](docs/ARCHITECTURE.md) to understand the system
- See [LLM_INTEGRATION.md](docs/LLM_INTEGRATION.md) to add providers

## Getting Help

- Check [README.md](README.md) for detailed documentation
- Review troubleshooting section
- Open an issue if you find bugs

## Tips for Best Experience

1. **Speak Clearly**: Natural pace works best
2. **Pause Before Commands**: Brief pause helps detection
3. **Use Punctuation Commands**: Say "period", "comma" for punctuation
4. **Experiment**: Try different phrasings for commands
5. **Check Settings**: Adjust transcription cleanup and command processing

Enjoy VoiceType! 🎤✨
