import Link from 'next/link';
import { useEffect } from 'react';
import lessons from '../data/lessons';
import { useProgress } from '../components/ProgressContext';

/**
 * The home page lists all 30 lessons and shows which ones are unlocked based on
 * the user’s progress. A preview mode can be toggled to view all lessons for
 * testing or exploration. Each lesson card links to the appropriate day page
 * when unlocked.
 */
export default function Home() {
  const { progress, setPreviewMode } = useProgress();

  const { currentDay, previewMode } = progress;

  // Toggle preview mode via button
  const togglePreview = () => {
    setPreviewMode(!previewMode);
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '2rem' }}>
      <h1 style={{ marginBottom: '1rem' }}>AI 30‑Day Curriculum</h1>
      <p style={{ marginBottom: '1rem' }}>
        Progress: Day {currentDay} of {lessons.length}
      </p>
      <button
        className="button"
        onClick={togglePreview}
        style={{ marginBottom: '1.5rem' }}
      >
        {previewMode ? 'Disable Preview Mode' : 'Enable Preview Mode'}
      </button>
      <div>
        {lessons.map((lesson) => {
          const isUnlocked = previewMode || lesson.id <= currentDay;
          const isCompleted = lesson.id < currentDay;
          const cardClasses = ['card'];
          if (!isUnlocked) cardClasses.push('locked');
          return (
            <div
              key={lesson.id}
              className={cardClasses.join(' ')}
              style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
            >
              <div>
                <h3 style={{ margin: '0 0 0.25rem 0' }}>Day {lesson.id}: {lesson.title}</h3>
                {lesson.isQuiz && (
                  <small style={{ color: '#0070f3' }}>(Recap & Quiz)</small>
                )}
              </div>
              {isUnlocked ? (
                <Link href={lesson.isQuiz ? `/quiz/${Math.ceil(lesson.id / 7)}` : `/day/${lesson.id}` } legacyBehavior>
                  <a className="button" style={{ minWidth: '80px' }}>
                    {isCompleted ? 'Review' : 'Start'}
                  </a>
                </Link>
              ) : (
                <span className="button locked" style={{ minWidth: '80px' }}>Locked</span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}