import { useState, useEffect, useCallback, useRef } from 'react';
import {
  createSpeechRecognizer,
  ISpeechRecognizer,
  SpeechRecognitionConfig,
  SpeechRecognitionEvent,
  SpeechRecognitionResult,
  SpeechRecognitionError,
} from '@voicetype/core';

export interface UseSpeechRecognitionResult {
  transcript: string;
  interimTranscript: string;
  isListening: boolean;
  isAvailable: boolean;
  confidence: number;
  error: SpeechRecognitionError | null;
  start: () => Promise<void>;
  stop: () => void;
  reset: () => void;
}

export function useSpeechRecognition(
  config?: SpeechRecognitionConfig
): UseSpeechRecognitionResult {
  const [transcript, setTranscript] = useState('');
  const [interimTranscript, setInterimTranscript] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [confidence, setConfidence] = useState(0);
  const [error, setError] = useState<SpeechRecognitionError | null>(null);

  const recognizerRef = useRef<ISpeechRecognizer | null>(null);

  useEffect(() => {
    const recognizer = createSpeechRecognizer(config);
    recognizerRef.current = recognizer;

    const handleEvent = (event: SpeechRecognitionEvent) => {
      switch (event.type) {
        case 'start':
          setIsListening(true);
          setError(null);
          break;

        case 'end':
          setIsListening(false);
          break;

        case 'result':
          if (event.data && 'transcript' in event.data) {
            const result = event.data as SpeechRecognitionResult;
            if (result.isFinal) {
              setTranscript((prev) => prev + ' ' + result.transcript);
              setInterimTranscript('');
              setConfidence(result.confidence);
            } else {
              setInterimTranscript(result.transcript);
            }
          }
          break;

        case 'error':
          if (event.data && 'type' in event.data) {
            const errorData = event.data as SpeechRecognitionError;
            setError(errorData);
            setIsListening(false);
          }
          break;
      }
    };

    recognizer.addEventListener(handleEvent);

    return () => {
      recognizer.removeEventListener(handleEvent);
      if (recognizer.isListening()) {
        recognizer.stop();
      }
    };
  }, [config]);

  const start = useCallback(async () => {
    if (recognizerRef.current) {
      try {
        await recognizerRef.current.start();
      } catch (err) {
        setError({
          type: 'unknown',
          message: err instanceof Error ? err.message : 'Failed to start',
        });
      }
    }
  }, []);

  const stop = useCallback(() => {
    if (recognizerRef.current) {
      recognizerRef.current.stop();
    }
  }, []);

  const reset = useCallback(() => {
    setTranscript('');
    setInterimTranscript('');
    setConfidence(0);
    setError(null);
  }, []);

  return {
    transcript: transcript.trim(),
    interimTranscript,
    isListening,
    isAvailable: recognizerRef.current?.isAvailable() ?? false,
    confidence,
    error,
    start,
    stop,
    reset,
  };
}
