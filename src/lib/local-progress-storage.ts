import {
  createEmptyLocalProgress,
  parseLocalProgress
} from "./local-progress";
import type { LocalDemoProgress } from "@/types/local-progress";

export const localProgressStorageKey = "bratz.local-demo-progress.v1";
export const localProgressLoadingSnapshot = "__loading__";
export const localProgressUnavailableSnapshot = "__unavailable__";
const localProgressChangeEvent = "bratz:local-progress-change";

export interface LocalProgressStorageResult {
  progress: LocalDemoProgress;
  available: boolean;
}

export function readLocalProgress(): LocalProgressStorageResult {
  if (typeof window === "undefined") {
    return { progress: createEmptyLocalProgress(), available: false };
  }

  try {
    return {
      progress: parseLocalProgress(
        window.localStorage.getItem(localProgressStorageKey)
      ),
      available: true
    };
  } catch {
    return { progress: createEmptyLocalProgress(), available: false };
  }
}

export function writeLocalProgress(progress: LocalDemoProgress): boolean {
  if (typeof window === "undefined") return false;

  try {
    window.localStorage.setItem(
      localProgressStorageKey,
      JSON.stringify(progress)
    );
    window.dispatchEvent(new Event(localProgressChangeEvent));
    return true;
  } catch {
    return false;
  }
}

export function removeLocalProgress(): boolean {
  if (typeof window === "undefined") return false;

  try {
    window.localStorage.removeItem(localProgressStorageKey);
    window.dispatchEvent(new Event(localProgressChangeEvent));
    return true;
  } catch {
    return false;
  }
}

export function getLocalProgressSnapshot(): string {
  if (typeof window === "undefined") return localProgressLoadingSnapshot;

  try {
    return window.localStorage.getItem(localProgressStorageKey) ?? "";
  } catch {
    return localProgressUnavailableSnapshot;
  }
}

export function getLocalProgressServerSnapshot(): string {
  return localProgressLoadingSnapshot;
}

export function subscribeToLocalProgress(onStoreChange: () => void) {
  function handleStorage(event: StorageEvent) {
    if (event.key === localProgressStorageKey) onStoreChange();
  }

  window.addEventListener("storage", handleStorage);
  window.addEventListener(localProgressChangeEvent, onStoreChange);

  return () => {
    window.removeEventListener("storage", handleStorage);
    window.removeEventListener(localProgressChangeEvent, onStoreChange);
  };
}
