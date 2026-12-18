export interface SavedCaption {
  id: string;
  productName: string;
  style: string;
  text: string;
  savedAt: number;
}

const KEY = "captionbd-saved-v1";

export function loadSaved(): SavedCaption[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as SavedCaption[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveCaption(entry: Omit<SavedCaption, "id" | "savedAt">): SavedCaption[] {
  const next: SavedCaption = {
    ...entry,
    id: `saved-${Date.now()}`,
    savedAt: Date.now(),
  };
  const all = [next, ...loadSaved()];
  window.localStorage.setItem(KEY, JSON.stringify(all));
  return all;
}

export function removeSaved(id: string): SavedCaption[] {
  const all = loadSaved().filter((item) => item.id !== id);
  window.localStorage.setItem(KEY, JSON.stringify(all));
  return all;
}
