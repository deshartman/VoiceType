import { useState, useCallback } from 'react';
import {
  LLMProvider,
  LLMRequest,
  LLMResponse,
  LLMProviderError,
} from '@voicetype/core';

export interface UseLLMResult {
  isLoading: boolean;
  error: string | null;
  complete: (request: LLMRequest) => Promise<LLMResponse | null>;
  stream: (
    request: LLMRequest,
    onChunk: (chunk: string) => void
  ) => Promise<void>;
}

export function useLLM(provider: LLMProvider | undefined): UseLLMResult {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const complete = useCallback(
    async (request: LLMRequest): Promise<LLMResponse | null> => {
      if (!provider) {
        setError('LLM provider not configured');
        return null;
      }

      setIsLoading(true);
      setError(null);

      try {
        const response = await provider.complete(request);
        return response;
      } catch (err) {
        const errorMessage =
          err instanceof LLMProviderError
            ? err.message
            : err instanceof Error
              ? err.message
              : 'Unknown error';
        setError(errorMessage);
        return null;
      } finally {
        setIsLoading(false);
      }
    },
    [provider]
  );

  const stream = useCallback(
    async (request: LLMRequest, onChunk: (chunk: string) => void) => {
      if (!provider) {
        setError('LLM provider not configured');
        return;
      }

      setIsLoading(true);
      setError(null);

      try {
        for await (const chunk of provider.stream(request)) {
          onChunk(chunk);
        }
      } catch (err) {
        const errorMessage =
          err instanceof LLMProviderError
            ? err.message
            : err instanceof Error
              ? err.message
              : 'Unknown error';
        setError(errorMessage);
      } finally {
        setIsLoading(false);
      }
    },
    [provider]
  );

  return {
    isLoading,
    error,
    complete,
    stream,
  };
}
