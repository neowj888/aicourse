import { useRouter } from 'next/router';
import Link from 'next/link';
import lessons from '../../data/lessons';
import { useProgress } from '../../components/ProgressContext';

/**
 * Dynamic route for individual lesson pages. Displays the key idea, examples,
 * analogy, and mini exercise for the given day. A completion button allows
 * users to mark the lesson as finished, unlocking the next day. Recap days
 * provide a link to the corresponding quiz instead of a completion button.
 */
export default function LessonPage({ lesson }) {
  const router = useRouter();
  const { progress, completeDay } = useProgress();

  if (!lesson) {
    return <p>Lesson not found.</p>;
  }

  const handleComplete = () => {
    completeDay(lesson.id);
    router.push('/');
  };

  const weekNumber = Math.ceil(lesson.id / 7);

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '2rem' }}>
      <h1 style={{ marginBottom: '1rem' }}>Day {lesson.id}: {lesson.title}</h1>
      <div className="card">
        <h3>Key Idea</h3>
        <p>{lesson.keyIdea}</p>
      </div>
      <div className="card">
        <h3>Real‑World Examples</h3>
        <p>{lesson.examples}</p>
      </div>
      <div className="card">
        <h3>Analogy / Mental Model</h3>
        <p>{lesson.analogy}</p>
      </div>
      <div className="card">
        <h3>Mini Exercise</h3>
        <p>{lesson.exercise}</p>
      </div>
      {lesson.isQuiz ? (
        <div style={{ marginTop: '1.5rem' }}>
          <p>This is a recap day! Test your knowledge with a short quiz.</p>
          <Link href={`/quiz/${weekNumber}`} legacyBehavior>
            <a className="button">Start Week {weekNumber} Quiz</a>
          </Link>
        </div>
      ) : (
        <button onClick={handleComplete} className="button" style={{ marginTop: '1.5rem' }}>
          Mark Complete
        </button>
      )}
    </div>
  );
}

/**
 * Generate static paths for each lesson page. Next.js pre-renders these pages
 * at build time.
 */
export async function getStaticPaths() {
  const paths = lessons.map((lesson) => ({ params: { id: lesson.id.toString() } }));
  return { paths, fallback: false };
}

/**
 * Provide lesson data as props to the page. If the lesson cannot be found,
 * return an empty result so the page shows an error message.
 */
export async function getStaticProps({ params }) {
  const id = parseInt(params.id, 10);
  const lesson = lessons.find((l) => l.id === id) || null;
  return { props: { lesson } };
}