import {
  useEffect,
  useState
} from "react";

import {
  Link
} from "react-router-dom";

import API from "../api/axios";

const QuizList = () => {

  const [quizzes,
    setQuizzes] =
    useState([]);

  const [page,
    setPage] =
    useState(1);

  const [pages,
    setPages] =
    useState(1);

  const [search,
    setSearch] =
    useState("");

  const [category,
    setCategory] =
    useState("");

  useEffect(() => {

    loadQuizzes();

  }, [page, search, category]);

  const loadQuizzes =
    async () => {

      const { data } =
        await API.get(
          `/quizzes?page=${page}&search=${search}&category=${category}`
        );

      setQuizzes(
        data.quizzes
      );

      setPages(
        data.pages
      );
    };

  const deleteQuiz =
    async (id) => {

      if (
        !window.confirm(
          "Delete Quiz?"
        )
      )
        return;

      const token =
        JSON.parse(
          localStorage.getItem(
            "userInfo"
          )
        )?.token;

      await API.delete(
        `/quizzes/${id}`,
        {
          headers: {
            Authorization:
              `Bearer ${token}`
          }
        }
      );

      loadQuizzes();
    };

  return (
    <div className="quiz-list">

      <h1>
        Quizzes
      </h1>

      <input
        placeholder="Search Quiz"
        value={search}
        onChange={(e) =>
          setSearch(
            e.target.value
          )
        }
      />

      <select
        value={category}
        onChange={(e) =>
          setCategory(
            e.target.value
          )
        }
      >
        <option value="">
          All
        </option>

        <option value="Science">
          Science
        </option>

        <option value="Math">
          Math
        </option>

        <option value="Programming">
          Programming
        </option>

        <option value="GK">
          GK
        </option>
      </select>

      {quizzes.map(
        (quiz) => (

          <div
            key={quiz._id}
            className="quiz-item"
          >

            <h3>
              {quiz.title}
            </h3>

            <p>
              {
                quiz.category
              }
            </p>

            <Link
              to={`/quiz/${quiz._id}`}
            >
              View
            </Link>

            {" | "}

            <Link
              to={`/edit/${quiz._id}`}
            >
              Edit
            </Link>

            {" | "}

            <button
              onClick={() =>
                deleteQuiz(
                  quiz._id
                )
              }
            >
              Delete
            </button>

          </div>
        )
      )}

      <div>

        <button
          disabled={
            page === 1
          }
          onClick={() =>
            setPage(
              page - 1
            )
          }
        >
          Prev
        </button>

        <span>
          Page {page}
        </span>

        <button
          disabled={
            page === pages
          }
          onClick={() =>
            setPage(
              page + 1
            )
          }
        >
          Next
        </button>

      </div>

    </div>
  );
};

export default QuizList;