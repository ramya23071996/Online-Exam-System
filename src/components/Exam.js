import React, { useState, useEffect } from 'react';
import QuestionTimer from './QuestionTimer';

// Simulated fetch questions function
const fetchQuestions = () =>
  Promise.resolve([
    {
      id: 1,
      question: 'What is 2 + 2?',
      options: ['3', '4', '5'],
      answer: '4',
    },
    {
      id: 2,
      question: 'Capital of France?',
      options: ['Paris', 'Rome', 'Berlin'],
      answer: 'Paris',
    },
    {
      id: 3,
      question: 'React is a _____?',
      options: ['Library', 'Framework', 'Language'],
      answer: 'Library',
    },
  ]);

export default function Exam() {
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [score, setScore] = useState(null);

  useEffect(() => {
    fetchQuestions().then(setQuestions);
  }, []);

  const handleAnswerChange = (e) => {
    setAnswers({ ...answers, [questions[currentIndex].id]: e.target.value });
  };

  const nextQuestion = () => {
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex(currentIndex + 1);
    } else {
      calculateScore();
    }
  };

  const calculateScore = () => {
    let count = 0;
    questions.forEach((q) => {
      if (answers[q.id] === q.answer) count += 1;
    });
    setScore(count);
  };

  const autoSave = () => {
    const data = { answers, score };
    window.localStorage.setItem('examProgress', JSON.stringify(data));
  };

  useEffect(() => {
    const intervalId = setInterval(autoSave, 30000);
    return () => clearInterval(intervalId);
  }, [answers, score]);

  if (questions.length === 0) return <p>Loading questions...</p>;
  if (score !== null)
    return (
      <p>
        Your score is: {score} / {questions.length}
      </p>
    );

  const question = questions[currentIndex];

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', padding: '20px' }}>
      <h2>Online Exam</h2>
      <p>{question.question}</p>
      <QuestionTimer duration={30} onTimeUp={nextQuestion} />
      <div onChange={handleAnswerChange} style={{ marginTop: '10px' }}>
        {question.options.map((opt) => (
          <label key={opt} style={{ display: 'block', margin: '6px 0' }}>
            <input
              type="radio"
              value={opt}
              name="answer"
              checked={answers[question.id] === opt}
              readOnly
            />
            {opt}
          </label>
        ))}
      </div>
      <button onClick={nextQuestion} style={{ marginTop: '20px' }}>
        Next
      </button>
    </div>
  );
}
