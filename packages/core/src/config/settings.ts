import { z } from 'zod';
import { LLMProviderType } from '../llm/provider.js';

export const SettingsSchema = z.object({
  llm: z.object({
    provider: LLMProviderType,
    claudeConfig: z
      .object({
        region: z.string().default('us-east-1'),
        model: z.string().optional(),
      })
      .optional(),
    openaiConfig: z
      .object({
        apiKey: z.string().optional(),
        model: z.string().optional(),
      })
      .optional(),
  }),
  speech: z.object({
    language: z.string().default('en-US'),
    continuous: z.boolean().default(true),
    interimResults: z.boolean().default(true),
  }),
  processing: z.object({
    enableTranscriptionCleanup: z.boolean().default(true),
    enableCommandProcessing: z.boolean().default(true),
    autoCapitalize: z.boolean().default(true),
    autoPunctuation: z.boolean().default(false),
  }),
  hotkeys: z
    .object({
      startStop: z.string().default('CommandOrControl+Shift+Space'),
      cancel: z.string().default('Escape'),
    })
    .optional(),
  ui: z.object({
    theme: z.enum(['light', 'dark', 'system']).default('system'),
    showTranscript: z.boolean().default(true),
    showConfidence: z.boolean().default(false),
  }),
});

export type Settings = z.infer<typeof SettingsSchema>;

export const DEFAULT_SETTINGS: Settings = {
  llm: {
    provider: 'claude',
    claudeConfig: {
      region: 'us-east-1',
    },
  },
  speech: {
    language: 'en-US',
    continuous: true,
    interimResults: true,
  },
  processing: {
    enableTranscriptionCleanup: true,
    enableCommandProcessing: true,
    autoCapitalize: true,
    autoPunctuation: false,
  },
  hotkeys: {
    startStop: 'CommandOrControl+Shift+Space',
    cancel: 'Escape',
  },
  ui: {
    theme: 'system',
    showTranscript: true,
    showConfidence: false,
  },
};

export function validateSettings(settings: unknown): Settings {
  return SettingsSchema.parse(settings);
}

export function mergeSettings(
  current: Settings,
  updates: Partial<Settings>
): Settings {
  return SettingsSchema.parse({
    ...current,
    ...updates,
    llm: { ...current.llm, ...updates.llm },
    speech: { ...current.speech, ...updates.speech },
    processing: { ...current.processing, ...updates.processing },
    hotkeys: { ...current.hotkeys, ...updates.hotkeys },
    ui: { ...current.ui, ...updates.ui },
  });
}
