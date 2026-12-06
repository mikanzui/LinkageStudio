import { create } from 'zustand';
import { helpTopics } from './topics';
import type { HelpTopic } from './topics';

export const HELP_PREFERENCE_KEY = 'slinker:tool-help:v1';
type StoragePort = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>;
function browserStorage(): StoragePort | undefined {
  try { return typeof localStorage === 'undefined' ? undefined : localStorage; } catch { return undefined; }
}
export function readHiddenTips(storage = browserStorage()): Set<HelpTopic> {
  try {
    const data: unknown = JSON.parse(storage?.getItem(HELP_PREFERENCE_KEY) ?? '[]');
    return new Set(Array.isArray(data) ? data.filter((id): id is HelpTopic => typeof id === 'string' && Object.hasOwn(helpTopics, id)) : []);
  } catch { return new Set(); }
}

export function createHelpPreferences(storage = browserStorage()) {
  let persisted = readHiddenTips(storage);
  return create<{
    hidden: Set<HelpTopic>; dismissed: Set<HelpTopic>; requested: boolean; notice: string;
    show(): void; dismiss(topic: HelpTopic, permanently: boolean): void; restore(): void;
  }>((set, get) => ({
    hidden: new Set(persisted), dismissed: new Set(), requested: false, notice: '',
    show() { set({ requested: true, notice: '' }); },
    dismiss(topic, permanently) {
      const hidden = new Set(get().hidden), dismissed = new Set(get().dismissed);
      if (permanently) hidden.add(topic); else hidden.delete(topic);
      dismissed.add(topic);
      let saved = hidden.size === persisted.size && [...hidden].every(id => persisted.has(id));
      try { if (!saved && storage) { storage.setItem(HELP_PREFERENCE_KEY, JSON.stringify([...hidden])); persisted = new Set(hidden); saved = true; } } catch { /* Editing remains available when browser storage is blocked. */ }
      set({ hidden, dismissed, requested: false, notice: saved ? '' : permanently ? 'Tip hidden for this session. Browser storage is unavailable.' : 'Tip preference changed for this session. Browser storage is unavailable.' });
    },
    restore() {
      let saved = false;
      try { if (storage) { storage.removeItem(HELP_PREFERENCE_KEY); persisted = new Set(); saved = true; } } catch { /* The in-memory preferences can still be restored. */ }
      set({ hidden: new Set(), dismissed: new Set(), requested: true, notice: saved ? '' : 'Tips restored for this session. Browser storage is unavailable.' });
    },
  }));
}
export const useHelpPreferences = createHelpPreferences();
