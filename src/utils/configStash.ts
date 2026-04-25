import type { NotIRCConfig } from '../types';

const STASH_KEY = 'notirc_waaghConfig';

export function loadConfig(): NotIRCConfig | null {
  try {
    const raw = localStorage.getItem(STASH_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as unknown;
    if (
      typeof parsed === 'object' &&
      parsed !== null &&
      'waaghHost' in parsed &&
      'sekritToken' in parsed &&
      typeof (parsed as Record<string, unknown>).waaghHost === 'string' &&
      typeof (parsed as Record<string, unknown>).sekritToken === 'string' &&
      (parsed as NotIRCConfig).waaghHost.trim().length > 0 &&
      (parsed as NotIRCConfig).sekritToken.trim().length > 0
    ) {
      return parsed as NotIRCConfig;
    }
    return null;
  } catch {
    return null;
  }
}

export function saveConfig(config: NotIRCConfig): void {
  localStorage.setItem(STASH_KEY, JSON.stringify(config));
}

export function wipeConfig(): void {
  localStorage.removeItem(STASH_KEY);
}
