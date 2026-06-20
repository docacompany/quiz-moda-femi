import { useMemo, useRef, useState } from 'react';
import FloatingFruits from './components/FloatingFruits';
import QuizContainer from './components/QuizContainer';
import StartScreen from './components/StartScreen';
import ThankYouPage from './components/ThankYouPage';
import { quizConfig } from './config/quiz.config';
import { submitLead } from './services/submitLead';
import { pushDataLayerEvent } from './utils/pushDataLayerEvent';
import { validateAnswer } from './utils/validateAnswer';

const SCREENS = {
  START: 'start',
  QUIZ: 'quiz',
  THANK_YOU: 'thank-you',
};

function normalizeAnswer(step, value) {
  const trimmed = String(value || '').trim();

  if (step.normalize === 'instagram' && trimmed && !trimmed.startsWith('@')) {
    return `@${trimmed}`;
  }

  return trimmed;
}

export default function App() {
  const [screen, setScreen] = useState(SCREENS.START);
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [error, setError] = useState('');
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const eventPushedRef = useRef(false);

  const phase = useMemo(() => (screen === SCREENS.START ? 0 : stepIndex + 1), [screen, stepIndex]);
  const isLastStep = stepIndex === quizConfig.steps.length - 1;

  const goNext = () => {
    setError('');
    setSubmitError('');
    setStepIndex((current) => Math.min(current + 1, quizConfig.steps.length - 1));
  };

  const completeQuiz = async (nextAnswers) => {
    setSubmitting(true);
    setSubmitError('');

    try {
      await submitLead(quizConfig, nextAnswers);

      if (!eventPushedRef.current) {
        pushDataLayerEvent(quizConfig, nextAnswers);
        eventPushedRef.current = true;
      }

      setAnswers(nextAnswers);
      setScreen(SCREENS.THANK_YOU);
    } catch {
      setSubmitError(quizConfig.validation.submitError);
    } finally {
      setSubmitting(false);
    }
  };

  const persistAnswer = (step, value) => {
    const normalized = normalizeAnswer(step, value);
    setAnswers((current) => ({ ...current, [step.id]: normalized }));
    return normalized;
  };

  const handleSelect = (step, option) => {
    if (submitting) return;

    const normalized = persistAnswer(step, option);
    const validationMessage = validateAnswer(step, normalized, quizConfig.validation);
    setError(validationMessage);

    if (validationMessage) return;

    window.setTimeout(() => {
      const nextAnswers = { ...answers, [step.id]: normalized };

      if (isLastStep) {
        completeQuiz(nextAnswers);
      } else {
        goNext();
      }
    }, 350);
  };

  const handleTextChange = (step, value) => {
    persistAnswer(step, value);
    if (error) setError('');
  };

  const handleTextSubmit = (event, step) => {
    event.preventDefault();
    if (submitting) return;

    const normalized = persistAnswer(step, answers[step.id]);
    const validationMessage = validateAnswer(step, normalized, quizConfig.validation);
    setError(validationMessage);

    if (validationMessage) return;

    const nextAnswers = { ...answers, [step.id]: normalized };

    if (isLastStep) {
      completeQuiz(nextAnswers);
    } else {
      goNext();
    }
  };

  const handleBack = () => {
    setError('');
    setSubmitError('');
    setStepIndex((current) => Math.max(current - 1, 0));
  };

  return (
    <div className="relative min-h-dvh overflow-hidden bg-doca-black text-doca-gray">
      <FloatingFruits phase={phase} />
      <div className="relative z-10">
        {screen === SCREENS.START ? (
          <StartScreen config={quizConfig} onStart={() => setScreen(SCREENS.QUIZ)} />
        ) : null}
        {screen === SCREENS.QUIZ ? (
          <QuizContainer
            config={quizConfig}
            stepIndex={stepIndex}
            answers={answers}
            error={error}
            submitError={submitError}
            submitting={submitting}
            onSelect={handleSelect}
            onTextChange={handleTextChange}
            onTextSubmit={handleTextSubmit}
            onBack={handleBack}
          />
        ) : null}
        {screen === SCREENS.THANK_YOU ? <ThankYouPage config={quizConfig} answers={answers} /> : null}
      </div>
    </div>
  );
}
