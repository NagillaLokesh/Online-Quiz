import {
  useEffect,
  useState
} from "react";

import {
  useParams,
  Link
} from "react-router-dom";

import API from "../api/axios";

const QuizDetails = () => {

  const { id } =
    useParams();

  const [quiz,
    setQuiz] =
    useState(null);

  useEffect(() => {

    fetchQuiz();

  }, []);

  const fetchQuiz =
    async () => {

      const { data } =
        await API.get(
          `/quizzes/${id}`
        );

      setQuiz(
        data
      );
    };

  if (!quiz)
    return <h2>Loading...</h2>;

  return (
    <div className="quiz-card">

      <h1>
        {quiz.title}
      </h1>

      <p>
        {
          quiz.description
        }
      </p>

      <p>
        Questions:
        {" "}
        {
          quiz.questions
            .length
        }
      </p>

      <Link
        to={`/take/${quiz._id}`}
      >
        <button>
          Start Quiz
        </button>
      </Link>

    </div>
  );
};

export default QuizDetails;