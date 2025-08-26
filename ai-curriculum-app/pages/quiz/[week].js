import { useState } from 'react';
import { useRouter } from 'next/router';
import quizzes from '../../data/quizzes';
import { useProgress } from '../../components/ProgressContext';

/**
 * Quiz page for weekly recap. Presents multiple‑choice questions and shows
 * feedback after submission. Once complete, marks the corresponding recap
 * lesson as finished and returns the user to the home page.
 */
export default function QuizPage({ quiz }) {
  const router = useRouter();
  const { completeDay } = useProgress();
  const [answers, setAnswers] = useState(() => Array(quiz.questions.length).fill(null));
  const [submitted, setSubmitted] = useState(false);

  if (!quiz) {
    return <p>Quiz not found.</p>;
  }

  const handleSelect = (qIndex, optionIndex) => {
    if (submitted) return;
    setAnswers((prev) => {
      const next = [...prev];
      next[qIndex] = optionIndex;
      return next;
    });
  };

  const handleSubmit = () => {
    setSubmitted(true);
  };

  const handleFinish = () => {
    const dayToComplete = quiz.week * 7;
    completeDay(dayToComplete);
    router.push('/');
  };

  // Calculate score
  const correctCount = answers.reduce((count, ans, idx) => {
    if (ans === quiz.questions[idx].answer) {
      return count + 1;
    }
    return count;
  }, 0);

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '2rem' }}>
      <h1 style={{ marginBottom: '1rem' }}>{quiz.title}</h1>
      {quiz.questions.map((q, qIndex) => (
        <div key={qIndex} className="card">
          <p style={{ marginBottom: '0.5rem' }}>
            <strong>Q{qIndex + 1}:</strong> {q.question}
          </p>
          <div>
            {q.options.map((option, oIndex) => {
              const selected = answers[qIndex] === oIndex;
              // Determine style based on correctness after submission
              let optionStyle = {
                padding: '0.25rem 0.5rem',
                borderRadius: '4px',
                marginBottom: '0.25rem',
                cursor: submitted ? 'default' : 'pointer',
                border: '1px solid #ccc',
              };
              if (submitted) {
                if (oIndex === q.answer) {
                  optionStyle.backgroundColor = '#d4edda'; // green for correct answer
                  optionStyle.borderColor = '#28a745';
                } else if (selected && oIndex !== q.answer) {
                  optionStyle.backgroundColor = '#f8d7da'; // red for wrong selection
                  optionStyle.borderColor = '#dc3545';
                }
              } else if (selected) {
                optionStyle.backgroundColor = '#e0f3ff';
                optionStyle.borderColor = '#0070f3';
              }
              return (
                <div
                  key={oIndex}
                  style={optionStyle}
                  onClick={() => handleSelect(qIndex, oIndex)}
                >
                  {option}
                </div>
              );
            })}
          </div>
        </div>
      ))}
      {!submitted ? (
        <button
          className="button"
          onClick={handleSubmit}
          style={{ marginTop: '1.5rem' }}
          disabled={answers.some((a) => a === null)}
        >
          Submit Quiz
        </button>
      ) : (
        <div style={{ marginTop: '1.5rem' }}>
          <p>
            You scored {correctCount} out of {quiz.questions.length}.
          </p>
          <button className="button" onClick={handleFinish}>Finish Quiz</button>
        </div>
      )}
    </div>
  );
}

/**
 * Generate static paths for each quiz page based on the number of quizzes.
 */
export async function getStaticPaths() {
  const paths = quizzes.map((quiz) => ({ params: { week: quiz.week.toString() } }));
  return { paths, fallback: false };
}

/**
 * Provide the quiz data as props. Falls back to null if no quiz matches.
 */
export async function getStaticProps({ params }) {
  const week = parseInt(params.week, 10);
  const quiz = quizzes.find((q) => q.week === week) || null;
  return { props: { quiz } };
}