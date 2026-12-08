import { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import qatarQuestions from '../data/quizQuestions';
import '../styles/quiz.css';

const QUESTIONS_PER_ROUND = 10;
const TIME_OPTIONS = [10, 15, 20];

const categories = [
  {
    id: 'history',
    name: 'Qatar history',
    image: 'https://newindoha.com/wp-content/uploads/2024/02/20231218_144355-1050x591.jpg',
  },
  {
    id: 'landmarks',
    name: 'Famous landmarks',
    image: 'https://upload.wikimedia.org/wikipedia/commons/d/d5/Fisherman_on_the_Doha_Corniche_next_to_the_Islamic_Museum.jpg',
  },
  {
    id: 'rulers',
    name: 'Rulers of Qatar',
    image: 'https://visitqatar.com/content/dam/visitqatar/about-qatar/history-of-qatar-sheikh-faisal-bin-qassim-al-thani-museum.jpg/_jcr_content/renditions/medium-1280px.jpeg',
  },
  {
    id: 'time-periods',
    name: 'Through the decades',
    image: 'https://www.nedapidentification.com/wp-content/uploads/2023/01/Msheireb-Downtown-Doha-scaled-1.jpg',
  },
];

const defaultBackground = 'https://medomed.org/wp-content/uploads/2017/06/al-zubarah-qatar-e1505205651158.jpg';

const shuffle = (list) => {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

const buildRound = (categoryId) =>
  shuffle(qatarQuestions[categoryId])
    .slice(0, QUESTIONS_PER_ROUND)
    .map((q) => ({ ...q, answers: shuffle([q.correct, ...q.incorrect]) }));

const resultMessage = (score, total) => {
  const ratio = score / total;
  if (ratio === 1) return 'A perfect round. You know Qatar inside out.';
  if (ratio >= 0.7) return 'Great work. You clearly know your way around Qatar.';
  if (ratio >= 0.4) return 'Not bad. Another round will sharpen it up.';
  return 'A tough round. Read the explanations and give it another go.';
};

const Quiz = ({ onBackClick }) => {
  const [phase, setPhase] = useState('start'); // start | question | end
  const [categoryId, setCategoryId] = useState('history');
  const [seconds, setSeconds] = useState(15);
  const [round, setRound] = useState([]);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [revealed, setRevealed] = useState(false);
  const [timeLeft, setTimeLeft] = useState(seconds);
  const [log, setLog] = useState([]);

  const question = round[index];
  const score = log.filter((entry) => entry.isCorrect).length;
  const category = categories.find((c) => c.id === categoryId);
  const isLast = index === round.length - 1;

  const reveal = (choice) => {
    setRevealed(true);
    setLog((prev) => [...prev, { question, choice, isCorrect: choice === question.correct }]);
  };

  // Countdown. Stops as soon as the answer is revealed.
  useEffect(() => {
    if (phase !== 'question' || revealed) return undefined;
    if (timeLeft <= 0) {
      reveal(null);
      return undefined;
    }
    const id = setTimeout(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, revealed, timeLeft]);

  const start = (id = categoryId) => {
    setRound(buildRound(id));
    setIndex(0);
    setSelected(null);
    setRevealed(false);
    setLog([]);
    setTimeLeft(seconds);
    setPhase('question');
  };

  const next = () => {
    if (isLast) {
      setPhase('end');
      return;
    }
    setIndex((i) => i + 1);
    setSelected(null);
    setRevealed(false);
    setTimeLeft(seconds);
  };

  const answerState = (answer) => {
    if (!revealed) return selected === answer ? 'is-selected' : '';
    if (answer === question.correct) return 'is-correct';
    if (answer === selected) return 'is-wrong';
    return 'is-dimmed';
  };

  const lastEntry = log[log.length - 1];
  const background = phase === 'start' ? defaultBackground : category.image;

  return (
    <div
      className="page-container qz-page"
      style={{ backgroundImage: `linear-gradient(180deg, rgba(38, 20, 26, 0.55), rgba(38, 20, 26, 0.85)), url(${background})` }}
    >

      <header className="qz-top">
        <a href="#" className="qz-back" onClick={(e) => { e.preventDefault(); onBackClick(); }}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
          Home
        </a>
        {phase === 'question' && (
          <button type="button" className="qz-quit" onClick={() => setPhase('end')}>
            End quiz
          </button>
        )}
      </header>

      <main className="qz-stage">
        {phase === 'start' && (
          <section className="qz-panel" aria-labelledby="qz-title">
            <div className="qz-band">
              <h1 id="qz-title">Test your knowledge of Qatar</h1>
              <p>{QUESTIONS_PER_ROUND} questions, one clock. Pick a topic to begin.</p>
            </div>

            <div className="qz-body">
              <h2 className="qz-label">Topic</h2>
              <div className="qz-topics" role="radiogroup" aria-label="Topic">
                {categories.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    role="radio"
                    aria-checked={categoryId === c.id}
                    className="qz-topic"
                    onClick={() => setCategoryId(c.id)}
                  >
                    <img src={c.image} alt="" loading="lazy" onError={(e) => (e.currentTarget.style.visibility = 'hidden')} />
                    <span className="qz-topic__name">{c.name}</span>
                    <span className="qz-topic__count">{qatarQuestions[c.id].length} in the bank</span>
                  </button>
                ))}
              </div>

              <h2 className="qz-label">Time per question</h2>
              <div className="qz-segmented" role="radiogroup" aria-label="Time per question">
                {TIME_OPTIONS.map((t) => (
                  <button
                    key={t}
                    type="button"
                    role="radio"
                    aria-checked={seconds === t}
                    onClick={() => setSeconds(t)}
                  >
                    {t} seconds
                  </button>
                ))}
              </div>

              <button type="button" className="qz-btn qz-btn--primary qz-btn--wide" onClick={() => start()}>
                Start quiz
              </button>
            </div>
          </section>
        )}

        {phase === 'question' && question && (
          <section className="qz-panel" aria-live="polite">
            <div className="qz-band qz-band--compact">
              <div className="qz-status">
                <span>{category.name}</span>
                <span>Question {index + 1} of {round.length}</span>
              </div>
              <div
                className={`qz-timer ${timeLeft <= 3 && !revealed ? 'is-low' : ''}`}
                role="timer"
                aria-label={`${timeLeft} seconds left`}
              >
                <div className="qz-timer__track">
                  <div className="qz-timer__fill" style={{ width: `${(timeLeft / seconds) * 100}%` }} />
                </div>
                <span className="qz-timer__num">{timeLeft}s</span>
              </div>
            </div>

            <div className="qz-body">
              <h2 className="qz-question" key={index}>{question.question}</h2>

              <div className="qz-answers">
                {question.answers.map((answer) => (
                  <button
                    key={answer}
                    type="button"
                    className={`qz-answer ${answerState(answer)}`}
                    onClick={() => setSelected(answer)}
                    disabled={revealed}
                    aria-pressed={selected === answer}
                  >
                    {answer}
                  </button>
                ))}
              </div>

              {revealed && lastEntry && (
                <div className={`qz-feedback ${lastEntry.isCorrect ? 'is-correct' : 'is-wrong'}`}>
                  <strong>
                    {lastEntry.isCorrect ? 'Correct.' : lastEntry.choice ? `Not quite. The answer is ${question.correct}.` : `Time's up. The answer is ${question.correct}.`}
                  </strong>
                  <p>{question.explanation}</p>
                </div>
              )}

              <div className="qz-actions">
                <span className="qz-score">Score {score}</span>
                {revealed ? (
                  <button type="button" className="qz-btn qz-btn--primary" onClick={next} autoFocus>
                    {isLast ? 'See results' : 'Next question'}
                  </button>
                ) : (
                  <button type="button" className="qz-btn qz-btn--primary" onClick={() => reveal(selected)} disabled={!selected}>
                    Check answer
                  </button>
                )}
              </div>
            </div>
          </section>
        )}

        {phase === 'end' && (
          <section className="qz-panel" aria-labelledby="qz-result">
            <div className="qz-band">
              <p className="qz-band__kicker">{category.name}</p>
              <h1 id="qz-result" className="qz-result">
                {score}<small>/{log.length || round.length}</small>
              </h1>
              <p>{resultMessage(score, log.length || round.length)}</p>
            </div>

            <div className="qz-body">
              {log.length > 0 && (
                <ol className="qz-review">
                  {log.map((entry, i) => (
                    <li key={i} className={entry.isCorrect ? 'is-correct' : 'is-wrong'}>
                      <p className="qz-review__q">{entry.question.question}</p>
                      <p className="qz-review__a">
                        {entry.isCorrect
                          ? entry.choice
                          : <>{entry.choice ? `You said ${entry.choice}` : 'No answer'}. Correct: <strong>{entry.question.correct}</strong></>}
                      </p>
                    </li>
                  ))}
                </ol>
              )}

              <div className="qz-actions qz-actions--end">
                <button type="button" className="qz-btn qz-btn--ghost" onClick={() => setPhase('start')}>
                  Choose another topic
                </button>
                <button type="button" className="qz-btn qz-btn--primary" onClick={() => start()}>
                  Play again
                </button>
              </div>
            </div>
          </section>
        )}
      </main>
    </div>
  );
};

Quiz.propTypes = {
  onBackClick: PropTypes.func.isRequired,
};

export default Quiz;
