import { useState } from "react";
import API from "../api/axios";

const CreateQuiz = () => {

  const [title, setTitle] = useState("");

  const [description, setDescription] =
    useState("");

  const [category, setCategory] =
    useState("Programming");

  const [questions, setQuestions] =
    useState([
      {
        question: "",
        options: [
          "",
          "",
          "",
          ""
        ],
        correctAnswer: ""
      }
    ]);

  const addQuestion = () => {

    setQuestions([
      ...questions,
      {
        question: "",
        options: [
          "",
          "",
          "",
          ""
        ],
        correctAnswer: ""
      }
    ]);

  };

  const updateQuestion = (
    index,
    field,
    value
  ) => {

    const updated =
      [...questions];

    updated[index][field] =
      value;

    setQuestions(updated);

  };

  const updateOption = (
    questionIndex,
    optionIndex,
    value
  ) => {

    const updated =
      [...questions];

    updated[
      questionIndex
    ].options[
      optionIndex
    ] = value;

    setQuestions(updated);

  };

  const submitQuiz =
    async (e) => {

      e.preventDefault();

      try {

        const token =
          JSON.parse(
            localStorage.getItem(
              "userInfo"
            )
          )?.token;

        await API.post(
          "/quizzes",
          {
            title,
            description,
            category,
            questions
          },
          {
            headers: {
              Authorization:
                `Bearer ${token}`
            }
          }
        );

        alert(
          "Quiz Created Successfully"
        );

        setTitle("");
        setDescription("");

        setQuestions([
          {
            question: "",
            options: [
              "",
              "",
              "",
              ""
            ],
            correctAnswer: ""
          }
        ]);

      } catch (error) {

        console.log(error);

        alert(
          "Failed To Create Quiz"
        );

      }

    };

  return (

    <div className="quiz-card">

      <h2>
        Create Quiz
      </h2>

      <form
        onSubmit={
          submitQuiz
        }
      >

        <input
          type="text"
          placeholder="Quiz Title"
          value={title}
          onChange={(e) =>
            setTitle(
              e.target.value
            )
          }
          required
        />

        <textarea
          placeholder="Quiz Description"
          value={description}
          onChange={(e) =>
            setDescription(
              e.target.value
            )
          }
          required
        />

        <select
          value={category}
          onChange={(e) =>
            setCategory(
              e.target.value
            )
          }
        >

          <option value="Programming">
            Programming
          </option>

          <option value="Science">
            Science
          </option>

          <option value="Math">
            Math
          </option>

          <option value="GK">
            General Knowledge
          </option>

          <option value="History">
            History
          </option>

        </select>

        {questions.map(
          (
            q,
            index
          ) => (

            <div
              key={index}
              className="question-box"
            >

              <h3>
                Question {index + 1}
              </h3>

              <input
                type="text"
                placeholder="Enter Question"
                value={q.question}
                onChange={(e) =>
                  updateQuestion(
                    index,
                    "question",
                    e.target.value
                  )
                }
                required
              />

              <input
                type="text"
                placeholder="Option 1"
                value={q.options[0]}
                onChange={(e) =>
                  updateOption(
                    index,
                    0,
                    e.target.value
                  )
                }
                required
              />

              <input
                type="text"
                placeholder="Option 2"
                value={q.options[1]}
                onChange={(e) =>
                  updateOption(
                    index,
                    1,
                    e.target.value
                  )
                }
                required
              />

              <input
                type="text"
                placeholder="Option 3"
                value={q.options[2]}
                onChange={(e) =>
                  updateOption(
                    index,
                    2,
                    e.target.value
                  )
                }
                required
              />

              <input
                type="text"
                placeholder="Option 4"
                value={q.options[3]}
                onChange={(e) =>
                  updateOption(
                    index,
                    3,
                    e.target.value
                  )
                }
                required
              />

              <select
                value={
                  q.correctAnswer
                }
                onChange={(e) =>
                  updateQuestion(
                    index,
                    "correctAnswer",
                    e.target.value
                  )
                }
                required
              >

                <option value="">
                  Select Correct Answer
                </option>

                <option
                  value={
                    q.options[0]
                  }
                >
                  Option 1 - {q.options[0]}
                </option>

                <option
                  value={
                    q.options[1]
                  }
                >
                  Option 2 - {q.options[1]}
                </option>

                <option
                  value={
                    q.options[2]
                  }
                >
                  Option 3 - {q.options[2]}
                </option>

                <option
                  value={
                    q.options[3]
                  }
                >
                  Option 4 - {q.options[3]}
                </option>

              </select>

            </div>

          )
        )}

        <button
          type="button"
          onClick={
            addQuestion
          }
        >
          Add Question
        </button>

        <button
          type="submit"
        >
          Save Quiz
        </button>

      </form>

    </div>

  );

};

export default CreateQuiz;