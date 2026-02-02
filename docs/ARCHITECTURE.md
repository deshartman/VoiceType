# VoiceType Architecture

This document provides an overview of VoiceType's architecture and design decisions.

## System Architecture

```
┌─────────────────────────────────────────────────┐
│              UI Layer (React)                    │
│  - Microphone controls                          │
│  - Settings                                     │
│  - Status indicators                            │
│  - Transcription view                           │
└─────────────────────────────────────────────────┘
                        ↓
┌─────────────────────────────────────────────────┐
│         Speech Recognition Layer                 │
│  - Web Speech API wrapper                       │
│  - Event handling                               │
│  - Real-time transcription                      │
└─────────────────────────────────────────────────┘
                        ↓
┌─────────────────────────────────────────────────┐
│          Command Processing Layer                │
│  - Command parser                               │
│  - Command registry                             │
│  - Command executor                             │
└─────────────────────────────────────────────────┘
                        ↓
┌─────────────────────────────────────────────────┐
│            LLM Integration Layer                 │
│  - Provider abstraction                         │
│  - Claude Bedrock                               │
│  - OpenAI                                       │
│  - Prompt management                            │
└─────────────────────────────────────────────────┘
                        ↓
┌─────────────────────────────────────────────────┐
│            Processing Pipeline                   │
│  - Text processor                               │
│  - Transcription cleanup                        │
│  - Command execution                            │
└─────────────────────────────────────────────────┘
                        ↓
┌─────────────────────────────────────────────────┐
│            Output Layer                          │
│  - Desktop: System keyboard injection           │
│  - Web: Clipboard API                           │
└─────────────────────────────────────────────────┘
```

## Package Structure

### @voicetype/core

Core business logic with no UI dependencies.

**Key Components:**
- **LLM Providers**: Abstract provider interface with Claude and OpenAI implementations
- **Speech Recognition**: Web Speech API wrapper
- **Command System**: Parser, registry, and executor for voice commands
- **Text Processor**: Pipeline for processing transcriptions
- **Configuration**: Settings schema and validation

**Design Principles:**
- Platform-agnostic
- No React dependencies
- Testable in isolation
- Clean separation of concerns

### @voicetype/shared

Reusable React components and hooks.

**Components:**
- `MicrophoneButton`: Recording control
- `StatusIndicator`: Visual status feedback
- `Settings`: Configuration UI
- `TranscriptionView`: Display transcriptions

**Hooks:**
- `useSpeechRecognition`: React wrapper for speech recognizer
- `useLLM`: React wrapper for LLM operations

**Design Principles:**
- Headless component patterns
- Minimal styling (easy to customize)
- Accessible by default
- TypeScript-first

### @voicetype/web

Web application using Vite + React.

**Features:**
- Browser-based speech recognition
- Clipboard output
- LocalStorage settings
- Responsive design

**Limitations:**
- Cannot type into other apps
- Browser microphone permissions required
- No global hotkeys

### @voicetype/desktop

Electron desktop application.

**Features:**
- System keyboard injection
- Global hotkeys
- System tray integration
- Encrypted settings storage
- Cross-platform support

**Platform-Specific:**
- macOS: Accessibility permissions required
- Windows: May need admin for first run
- Linux: X11/Wayland keyboard injection

## Data Flow

### Voice Input Flow

```
1. User speaks
2. Web Speech API → SpeechRecognizer
3. SpeechRecognizer emits events
4. useSpeechRecognition hook updates state
5. UI shows interim/final transcriptions
```

### Command Processing Flow

```
1. Transcript received
2. CommandParser.parseFromTranscript()
   ├─ Commands detected → CommandExecutor
   └─ Plain text → Buffer
3. CommandExecutor.execute()
   ├─ Built-in commands → Direct execution
   └─ LLM commands → LLMProvider.complete()
4. Result returned
```

### Text Output Flow

**Web:**
```
1. Final text ready
2. User clicks "Copy"
3. Navigator.clipboard.writeText()
4. Text in clipboard
```

**Desktop:**
```
1. Final text ready
2. IPC: renderer → main
3. Main process → keyboard.typeText()
4. Text appears in active app
```

## Design Patterns

### Provider Pattern

LLM providers use the provider pattern:

```typescript
abstract class LLMProvider {
  abstract complete(request): Promise<Response>;
  abstract stream(request): AsyncGenerator<string>;
}
```

Benefits:
- Easy to add new providers
- Consistent interface
- Swappable implementations

### Command Pattern

Voice commands use the command pattern:

```typescript
interface Command {
  id: string;
  patterns: RegExp[];
  execute(context): Result;
}
```

Benefits:
- Extensible command system
- Undo/redo support
- Command history

### Factory Pattern

Provider creation uses factory pattern:

```typescript
LLMProviderFactory.createProvider(config);
```

Benefits:
- Centralized provider creation
- Configuration validation
- Instance caching

### Observer Pattern

Speech recognition uses observer pattern:

```typescript
recognizer.addEventListener(listener);
recognizer.removeEventListener(listener);
```

Benefits:
- Decoupled components
- Multiple listeners
- Easy to test

## State Management

### Web Application

React state with hooks:
- `useState` for local component state
- `useEffect` for side effects
- `useCallback` for memoized functions
- LocalStorage for persistence

### Desktop Application

React state + Electron Store:
- React state for UI
- IPC for main ↔ renderer communication
- electron-store for persistent settings
- Encrypted storage for sensitive data

## Security Architecture

### API Key Storage

**Web:**
- localStorage (unencrypted)
- Warning to users about security
- Option to use environment variables

**Desktop:**
- electron-store with encryption
- OS keychain integration (future)
- Never in plain text files

### LLM Requests

- HTTPS only
- No PII logging
- User awareness of data sent
- Optional privacy mode

### Permissions

**Web:**
- Microphone: Browser permission API
- Clipboard: User-initiated only

**Desktop:**
- Microphone: OS permission
- Accessibility: macOS System Preferences
- Keyboard injection: Limited to active app

## Performance Considerations

### Speech Recognition
- Continuous mode for better UX
- Interim results for immediate feedback
- Debouncing for command detection

### LLM Processing
- Provider instance caching
- Request batching where possible
- Streaming for long responses
- Timeout handling

### Memory Management
- Limited command history (50 items)
- Transcript buffer clearing
- Provider cleanup on unmount

## Testing Strategy

### Unit Tests
- Core logic (commands, parsing)
- LLM provider mocking
- Utility functions

### Integration Tests
- Speech → Command → Output flow
- Settings persistence
- Error handling

### E2E Tests
- Full user workflows
- Platform-specific features
- Permission handling

## Error Handling

### Graceful Degradation
- Speech recognition unavailable → Inform user
- LLM provider not configured → Disable features
- Permissions denied → Guide user

### Error Recovery
- Automatic retry for transient errors
- Fallback to raw transcript on LLM failure
- Clear error messages to user

## Extensibility

### Adding Commands

```typescript
registry.register({
  id: 'custom-command',
  type: 'formatting',
  patterns: [/^custom pattern$/i],
  description: 'My custom command',
});

executor.register('custom-command', (cmd, ctx) => {
  // Implementation
  return { success: true, text: transformedText };
});
```

### Adding LLM Providers

1. Implement `LLMProvider` interface
2. Register in `LLMProviderFactory`
3. Add to provider type enum
4. Update settings schema

### Adding UI Components

Shared components follow these principles:
- Controlled components
- TypeScript props
- Accessible HTML
- Minimal styling

## Future Improvements

### Planned Features
- Local LLM support (Ollama, local Whisper)
- Multi-language support
- Custom vocabulary
- Voice profiles
- Plugin system

### Architectural Changes
- WebSocket for desktop ↔ web sync
- Cloud sync for settings
- Mobile app using same core
- Advanced keyboard injection (nut-js)

## Deployment

### Web
- Static hosting (Vercel, Netlify, etc.)
- Environment variables for API keys
- PWA support for offline use

### Desktop
- electron-builder for packaging
- Code signing for distribution
- Auto-update support
- Platform-specific installers

## Monitoring

### Metrics to Track
- Speech recognition accuracy
- Command detection rate
- LLM response time
- Error rates by type

### Logging
- Client-side error logging
- LLM request/response logging (opt-in)
- Performance metrics
- User consent required
