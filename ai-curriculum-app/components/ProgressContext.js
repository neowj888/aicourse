import React, { createContext, useEffect, useState, useContext } from 'react';

/**
 * ProgressContext holds the user's progress through the course and whether
 * preview mode is enabled. The progress is persisted to localStorage so
 * users can return later and pick up where they left off. When preview
 * mode is enabled, all lessons and quizzes are accessible regardless of
 * progress.
 */
const ProgressContext = createContext(null);

export function ProgressProvider({ children }) {
  const [progress, setProgress] = useState({ currentDay: 1, previewMode: false });

  // Load progress from localStorage on mount
  useEffect(() => {
    if (typeof window !== 'undefined') {
      try {
        const stored = localStorage.getItem('ai_curriculum_progress');
        if (stored) {
          const parsed = JSON.parse(stored);
          setProgress({
            currentDay: parsed.currentDay ?? 1,
            previewMode: parsed.previewMode ?? false,
          });
        }
      } catch (err) {
        console.error('Failed to load progress', err);
      }
    }
  }, []);

  // Persist progress whenever it changes
  useEffect(() => {
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem('ai_curriculum_progress', JSON.stringify(progress));
      } catch (err) {
        console.error('Failed to save progress', err);
      }
    }
  }, [progress]);

  /**
   * Mark a day as completed. Advances the current day if the provided day
   * matches or exceeds the current progress. Does nothing in preview mode.
   * @param {number} day
   */
  const completeDay = (day) => {
    setProgress((prev) => {
      if (prev.previewMode) return prev; // don't update in preview
      const nextDay = day + 1;
      if (nextDay > prev.currentDay) {
        return { ...prev, currentDay: nextDay };
      }
      return prev;
    });
  };

  /**
   * Enable or disable preview mode. Preview mode allows all lessons and
   * quizzes to be accessed without unlocking sequentially.
   * @param {boolean} enabled
   */
  const setPreviewMode = (enabled) => {
    setProgress((prev) => ({ ...prev, previewMode: enabled }));
  };

  return (
    <ProgressContext.Provider value={{ progress, completeDay, setPreviewMode }}>
      {children}
    </ProgressContext.Provider>
  );
}

/**
 * Hook to access the progress context within components.
 */
export function useProgress() {
  const context = useContext(ProgressContext);
  if (!context) {
    throw new Error('useProgress must be used within a ProgressProvider');
  }
  return context;
}