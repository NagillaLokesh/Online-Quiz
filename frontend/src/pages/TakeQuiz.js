import React, {
  useEffect,
  useState
} from "react";

import {
  useParams,
  useNavigate
} from "react-router-dom";

import API from "../api/axios";

const TakeQuiz = () => {

  const { id } =
    useParams();

  const navigate =
    useNavigate();

  const [quiz,
    setQuiz] =
    useState(null);

  const [currentQuestion,
    setCurrentQuestion] =
    useState(0);

  const [answers,
    setAnswers] =
    useState([]);

  const [timeLeft,
    setTimeLeft] =
    useState(30);

  useEffect(() => {

    fetchQuiz();

  }, []);

  const fetchQuiz =
    async () => {

      try {

        const { data } =
          await API.get(
            `/quizzes/${id}`
          );

        setQuiz(data);

      } catch (error) {

        console.log(error);

      }

    };

  useEffect(() => {

    if (!quiz) return;

    const timer =
      setInterval(() => {

        setTimeLeft(
          prev => prev - 1
        );

      }, 1000);

    return () =>
      clearInterval(timer);

  }, [quiz, currentQuestion]);

  useEffect(() => {

    if (timeLeft === 0) {

      handleNext();

    }

  }, [timeLeft]);

  const selectAnswer =
    (answer) => {

      const updated =
        [...answers];

      updated[
        currentQuestion
      ] = answer;

      setAnswers(updated);

    };

  const handleNext =
    () => {

      if (
        currentQuestion <
        quiz.questions.length - 1
      ) {

        setCurrentQuestion(
          currentQuestion + 1
        );

        setTimeLeft(30);

      } else {

        calculateResult();

      }

    };

  const calculateResult =
    () => {

      let score = 0;

      quiz.questions.forEach(
        (question, index) => {

          if (
            answers[index] ===
            question.correctAnswer
          ) {

            score++;

          }

        }
      );

      navigate(
        "/result",
        {
          state: {
            score,
            total:
              quiz.questions.length,
            quiz
          }
        }
      );

    };

  if (!quiz) {

    return (
      <h2>
        Loading Quiz...
      </h2>
    );

  }

  const question =
    quiz.questions[
      currentQuestion
    ];

  return (

    <div className="quiz-play-card">

      <h1>
        {quiz.title}
      </h1>

      <h3>
        Question
        {" "}
        {currentQuestion + 1}
        {" / "}
        {
          quiz.questions.length
        }
      </h3>

      <div className="timer-box">

        ⏳ Time Left:
        {" "}
        {timeLeft}
        s

      </div>

      <div className="question-section">

        <h2>
          {
            question.question
          }
        </h2>

      </div>

      <div className="options-section">

        {question.options.map(
          (
            option,
            index
          ) => (

            <button
              key={index}
              className={
                answers[
                  currentQuestion
                ] === option
                  ? "option-btn selected"
                  : "option-btn"
              }
              onClick={() =>
                selectAnswer(
                  option
                )
              }
            >

              {
                String.fromCharCode(
                  65 + index
                )
              }

              . {option}

            </button>

          )
        )}

      </div>

      <button
        className="next-btn"
        disabled={
          !answers[
            currentQuestion
          ]
        }
        onClick={
          handleNext
        }
      >

        {currentQuestion ===
        quiz.questions.length - 1
          ? "Finish Quiz"
          : "Next Question"}

      </button>

    </div>

  );

};

export default TakeQuiz;