import { createAiSettingsStore, createSettingsClient, privacyFor, SETTINGS_KEY } from '@chirag127/oriz-ai-settings';
import { describe, expect, it, vi } from 'vitest';

function storedSettings(order: string[]) {
  const values = new Map<string, string>([
    [SETTINGS_KEY, JSON.stringify({
      schema: 2,
      order,
      keys: { groq: 'synthetic-groq-key', openrouter: 'synthetic-router-key' },
      featurePrivacy: { 'migration.private': 'local' },
      enabled: { ollama: false, puter: false },
    })],
  ]);
  const storage: Storage = {
    get length() { return values.size; },
    clear() { values.clear(); },
    getItem(key) { return values.get(key) ?? null; },
    key(index) { return [...values.keys()][index] ?? null; },
    removeItem(key) { values.delete(key); },
    setItem(key, value) { values.set(key, value); },
  };
  return createAiSettingsStore({ storage });
}

describe('AI settings schema-2 adoption', () => {
  it('preserves own-key-first intent, within-group order, private keys and privacy', () => {
    const store = storedSettings(['groq', 'ollama', 'pollinations', 'openrouter', 'g4f']);
    const settings = store.get();
    expect(settings.schema).toBe(3);
    expect(settings.keysFirst).toBe(true);
    expect(settings.order.indexOf('groq')).toBeLessThan(settings.order.indexOf('openrouter'));
    expect(settings.order.indexOf('openrouter')).toBeLessThan(settings.order.indexOf('pollinations'));
    expect(settings.order.indexOf('pollinations')).toBeLessThan(settings.order.indexOf('g4f'));
    expect(settings.order.indexOf('g4f')).toBeLessThan(settings.order.indexOf('ollama'));
    expect(settings.keys).toEqual({ groq: 'synthetic-groq-key', openrouter: 'synthetic-router-key' });
    expect(settings.featurePrivacy['migration.private']).toBe('local');
    expect(settings.enabled.ollama).toBe(false);
    expect(settings.enabled.puter).toBe(false);
    store.update({ keysFirst: false });
    expect(store.get().order.indexOf('ollama')).toBeLessThan(store.get().order.indexOf('groq'));
    store.importJson(JSON.stringify({ format: 'oz-ai-settings', settings: { schema: 3, keysFirst: true } }));
    expect(store.get().keys).toEqual(settings.keys);
    const exported = JSON.parse(store.exportJson());
    expect(exported.format).toBe('oz-ai-settings');
    expect(exported.settings.keys).toBeUndefined();
    expect(JSON.parse(store.exportJson({ includeKeys: true })).settings.keys).toEqual(settings.keys);
    expect(JSON.parse(store.storage!.getItem('oz-ai:settings')!).schema).toBe(3);
  });

  it.each(['no-log', 'local'] as const)(
    'does not send a brand brief to remote providers at the %s privacy level',
    async (level) => {
      const store = createAiSettingsStore({ storage: null });
      store.update({
        featurePrivacy: { 'design-brand-palette': level },
        enabled: { ollama: true },
        ollamaUrl: 'https://remote.example.invalid',
        models: { ollama: 'test' },
      });
      const fetch = vi.fn<typeof globalThis.fetch>();
      const client = createSettingsClient(store, { fetch, storage: null, defaultRetries: 0 });
      try {
        const privacy = privacyFor(store.get(), 'design-brand-palette');
        await expect(client.chat({ messages: [{ role: 'user', content: 'synthetic brand brief' }], privacy }).text)
          .rejects.toThrow();
        expect(fetch).not.toHaveBeenCalled();
      } finally {
        client.dispose();
      }
    },
  );

  it('keeps free providers before device, keys and opt-in groups when a free provider was first', () => {
    const settings = storedSettings(['pollinations', 'groq', 'ollama', 'g4f', 'llm7']).get();
    expect(settings.keysFirst).toBe(false);
    expect(settings.order.indexOf('pollinations')).toBeLessThan(settings.order.indexOf('g4f'));
    expect(settings.order.indexOf('g4f')).toBeLessThan(settings.order.indexOf('ollama'));
    expect(settings.order.indexOf('ollama')).toBeLessThan(settings.order.indexOf('groq'));
    expect(settings.order.indexOf('groq')).toBeLessThan(settings.order.indexOf('llm7'));
  });
});
