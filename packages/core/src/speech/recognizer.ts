import {
  SpeechRecognitionConfig,
  SpeechRecognitionEvent,
  SpeechRecognitionListener,
  SpeechRecognitionResult as AppSpeechRecognitionResult,
  ISpeechRecognizer,
} from './types.js';

interface SpeechRecognitionAlternative {
  transcript: string;
  confidence: number;
}

interface WebSpeechRecognitionResult {
  readonly [index: number]: SpeechRecognitionAlternative;
  readonly length: number;
  readonly isFinal: boolean;
}

interface SpeechRecognitionResultList {
  readonly [index: number]: WebSpeechRecognitionResult;
  readonly length: number;
}

interface WebSpeechRecognitionEvent extends Event {
  readonly resultIndex: number;
  readonly results: SpeechRecognitionResultList;
}

interface SpeechRecognitionErrorEvent extends Event {
  readonly error: string;
  readonly message: string;
}

interface SpeechRecognitionConstructor {
  new (): SpeechRecognition;
}

interface SpeechRecognition extends EventTarget {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  maxAlternatives: number;
  start(): void;
  stop(): void;
  abort(): void;
  onstart: ((ev: Event) => void) | null;
  onend: ((ev: Event) => void) | null;
  onerror: ((ev: SpeechRecognitionErrorEvent) => void) | null;
  onresult: ((ev: WebSpeechRecognitionEvent) => void) | null;
  onsoundstart: ((ev: Event) => void) | null;
  onsoundend: ((ev: Event) => void) | null;
  onspeechstart: ((ev: Event) => void) | null;
  onspeechend: ((ev: Event) => void) | null;
}

declare global {
  interface Window {
    SpeechRecognition?: SpeechRecognitionConstructor;
    webkitSpeechRecognition?: SpeechRecognitionConstructor;
  }
}

export class WebSpeechRecognizer implements ISpeechRecognizer {
  private recognition: SpeechRecognition | null = null;
  private listeners: Set<SpeechRecognitionListener> = new Set();
  private listening = false;
  private config: SpeechRecognitionConfig;

  constructor(config: SpeechRecognitionConfig = {}) {
    this.config = {
      language: config.language || 'en-US',
      continuous: config.continuous ?? true,
      interimResults: config.interimResults ?? true,
      maxAlternatives: config.maxAlternatives || 1,
    };

    console.log('WebSpeechRecognizer constructor called', this.config);
    console.log('isAvailable:', this.isAvailable());

    if (this.isAvailable()) {
      console.log('Initializing speech recognition');
      this.initializeRecognition();
    } else {
      console.warn('Speech recognition not available');
    }
  }

  private initializeRecognition(): void {
    const SpeechRecognitionClass =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    console.log('SpeechRecognitionClass:', SpeechRecognitionClass);

    if (!SpeechRecognitionClass) {
      console.error('No SpeechRecognition class found');
      return;
    }

    console.log('Creating SpeechRecognition instance');
    this.recognition = new SpeechRecognitionClass() as SpeechRecognition;
    this.recognition.lang = this.config.language!;
    this.recognition.continuous = this.config.continuous!;
    this.recognition.interimResults = this.config.interimResults!;
    this.recognition.maxAlternatives = this.config.maxAlternatives!;

    this.recognition.onstart = () => {
      console.log('Speech recognition started');
      this.listening = true;
      this.emitEvent({ type: 'start' });
    };

    this.recognition.onend = () => {
      this.listening = false;
      this.emitEvent({ type: 'end' });
    };

    this.recognition.onresult = (event: WebSpeechRecognitionEvent) => {
      console.log('Speech recognition result event', event);
      const results: AppSpeechRecognitionResult[] = [];

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const result = event.results[i];
        const alternative = result[0];

        results.push({
          transcript: alternative.transcript,
          confidence: alternative.confidence,
          isFinal: result.isFinal,
          timestamp: Date.now(),
        });
      }

      console.log('Emitting results:', results);
      results.forEach((result) => {
        this.emitEvent({
          type: 'result',
          data: result,
        });
      });
    };

    this.recognition.onerror = (event: SpeechRecognitionErrorEvent) => {
      this.emitEvent({
        type: 'error',
        data: {
          type: this.mapErrorType(event.error),
          message: event.message || event.error,
        },
      });
    };

    this.recognition.onsoundstart = () => {
      this.emitEvent({ type: 'soundstart' });
    };

    this.recognition.onsoundend = () => {
      this.emitEvent({ type: 'soundend' });
    };

    this.recognition.onspeechstart = () => {
      this.emitEvent({ type: 'speechstart' });
    };

    this.recognition.onspeechend = () => {
      this.emitEvent({ type: 'speechend' });
    };
  }

  private mapErrorType(
    error: string
  ):
    | 'no-speech'
    | 'aborted'
    | 'audio-capture'
    | 'network'
    | 'not-allowed'
    | 'service-not-allowed'
    | 'bad-grammar'
    | 'language-not-supported'
    | 'unknown' {
    const validTypes = [
      'no-speech',
      'aborted',
      'audio-capture',
      'network',
      'not-allowed',
      'service-not-allowed',
      'bad-grammar',
      'language-not-supported',
    ];

    return validTypes.includes(error)
      ? (error as
          | 'no-speech'
          | 'aborted'
          | 'audio-capture'
          | 'network'
          | 'not-allowed'
          | 'service-not-allowed'
          | 'bad-grammar'
          | 'language-not-supported')
      : 'unknown';
  }

  private emitEvent(event: SpeechRecognitionEvent): void {
    this.listeners.forEach((listener) => listener(event));
  }

  isAvailable(): boolean {
    return !!(
      typeof window !== 'undefined' &&
      ((window as any).SpeechRecognition || (window as any).webkitSpeechRecognition)
    );
  }

  isListening(): boolean {
    return this.listening;
  }

  async start(): Promise<void> {
    console.log('start() called. recognition:', !!this.recognition, 'listening:', this.listening);

    if (!this.recognition) {
      console.error('Speech recognition not available - recognition object is null');
      throw new Error('Speech recognition not available');
    }

    if (this.listening) {
      console.log('Already listening, skipping start');
      return;
    }

    try {
      console.log('Calling recognition.start()');
      this.recognition.start();
    } catch (error) {
      console.error('Error calling recognition.start():', error);
      if (
        error instanceof Error &&
        !error.message.includes('already started')
      ) {
        throw error;
      }
    }
  }

  stop(): void {
    if (this.recognition && this.listening) {
      this.recognition.stop();
    }
  }

  abort(): void {
    if (this.recognition) {
      this.recognition.abort();
      this.listening = false;
    }
  }

  addEventListener(listener: SpeechRecognitionListener): void {
    this.listeners.add(listener);
  }

  removeEventListener(listener: SpeechRecognitionListener): void {
    this.listeners.delete(listener);
  }

  updateConfig(config: Partial<SpeechRecognitionConfig>): void {
    this.config = { ...this.config, ...config };
    if (this.recognition) {
      if (config.language) this.recognition.lang = config.language;
      if (config.continuous !== undefined)
        this.recognition.continuous = config.continuous;
      if (config.interimResults !== undefined)
        this.recognition.interimResults = config.interimResults;
      if (config.maxAlternatives !== undefined)
        this.recognition.maxAlternatives = config.maxAlternatives;
    }
  }
}

export function createSpeechRecognizer(
  config?: SpeechRecognitionConfig
): ISpeechRecognizer {
  return new WebSpeechRecognizer(config);
}
