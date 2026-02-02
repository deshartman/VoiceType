export interface SpeechRecognitionConfig {
  language?: string;
  continuous?: boolean;
  interimResults?: boolean;
  maxAlternatives?: number;
}

export interface SpeechRecognitionResult {
  transcript: string;
  confidence: number;
  isFinal: boolean;
  timestamp: number;
}

export interface SpeechRecognitionError {
  type: 'no-speech' | 'aborted' | 'audio-capture' | 'network' | 'not-allowed' | 'service-not-allowed' | 'bad-grammar' | 'language-not-supported' | 'unknown';
  message: string;
}

export type SpeechRecognitionEventType = 'result' | 'end' | 'error' | 'start' | 'soundstart' | 'soundend' | 'speechstart' | 'speechend';

export interface SpeechRecognitionEvent {
  type: SpeechRecognitionEventType;
  data?: SpeechRecognitionResult | SpeechRecognitionError;
}

export type SpeechRecognitionListener = (event: SpeechRecognitionEvent) => void;

export interface ISpeechRecognizer {
  start(): Promise<void>;
  stop(): void;
  abort(): void;
  isAvailable(): boolean;
  isListening(): boolean;
  addEventListener(listener: SpeechRecognitionListener): void;
  removeEventListener(listener: SpeechRecognitionListener): void;
}
