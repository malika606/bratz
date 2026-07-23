"use client";

import {
  useCallback,
  useMemo,
  useState,
  useSyncExternalStore
} from "react";
import {
  createEmptyLocalProgress,
  parseLocalProgress,
  recordLocalWorkout,
  toLocalDateKey,
  updateLastWorkoutProtein
} from "@/lib/local-progress";
import {
  getLocalProgressServerSnapshot,
  getLocalProgressSnapshot,
  localProgressLoadingSnapshot,
  localProgressUnavailableSnapshot,
  removeLocalProgress,
  subscribeToLocalProgress,
  writeLocalProgress
} from "@/lib/local-progress-storage";
import type {
  PersistedWorkoutInput,
  ProteinStatus,
  SavedWorkoutSummary
} from "@/types/local-progress";

export function useLocalProgress() {
  const snapshot = useSyncExternalStore(
    subscribeToLocalProgress,
    getLocalProgressSnapshot,
    getLocalProgressServerSnapshot
  );
  const [actionError, setActionError] = useState<string | null>(null);
  const hydrated = snapshot !== localProgressLoadingSnapshot;
  const storageAvailable = snapshot !== localProgressUnavailableSnapshot;
  const progress = useMemo(
    () =>
      hydrated && storageAvailable
        ? parseLocalProgress(snapshot || null)
        : createEmptyLocalProgress(),
    [hydrated, snapshot, storageAvailable]
  );

  const persist = useCallback((next: typeof progress) => {
    const saved = writeLocalProgress(next);
    setActionError(saved ? null : "Не удалось сохранить локальный прогресс.");
    return saved;
  }, []);

  const saveWorkout = useCallback(
    (workout: PersistedWorkoutInput): SavedWorkoutSummary => {
      const completedAt = new Date();
      const next = recordLocalWorkout(
        progress,
        workout,
        completedAt.toISOString(),
        toLocalDateKey(completedAt)
      );
      persist(next);
      return next.lastWorkout!;
    },
    [persist, progress]
  );

  const setProteinStatus = useCallback(
    (
      workoutId: string,
      status: ProteinStatus
    ): SavedWorkoutSummary | null => {
      const next = updateLastWorkoutProtein(
        progress,
        workoutId,
        status,
        new Date().toISOString()
      );
      persist(next);
      return next.lastWorkout;
    },
    [persist, progress]
  );

  const clearProgress = useCallback(() => {
    const cleared = removeLocalProgress();
    setActionError(
      cleared ? null : "Не удалось очистить локальные данные."
    );
    return cleared;
  }, []);

  return {
    clearProgress,
    hydrated,
    progress,
    saveWorkout,
    setProteinStatus,
    storageError: storageAvailable
      ? actionError
      : "Локальное сохранение недоступно в этом браузере."
  };
}
