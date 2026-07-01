import {
  useLocation
} from "react-router-dom";

import {
  useEffect
} from "react";

import API from "../api/axios";

const Result = () => {

  const { state } =
    useLocation();

  const {
    score,
    total,
    quiz
  } = state;

  useEffect(() => {

    saveResult();

  }, []);

  const saveResult =
    async () => {

      try {

        const token =
          JSON.parse(
            localStorage.getItem(
              "userInfo"
            )
          )?.token;

        await API.post(
          "/results",
          {
            quizId:
              quiz._id,
            score,
            totalQuestions:
              total
          },
          {
            headers: {
              Authorization:
                `Bearer ${token}`
            }
          }
        );

      } catch (err) {
        console.log(err);
      }
    };

  return (
    <div className="result-card">

      <h1>
        Quiz Finished
      </h1>

      <h2>
        Score:
        {" "}
        {score}
        /
        {total}
      </h2>

      <h3>
        Percentage:
        {" "}
        {(
          (score /
            total) *
          100
        ).toFixed(2)}
        %
      </h3>

      <hr />

      <h2>
        Correct Answers
      </h2>

      {quiz.questions.map(
        (
          q,
          index
        ) => (

          <div
            key={index}
            className="answer-box"
          >

            <h4>
              {q.question}
            </h4>

            <p>
              Correct:
              {" "}
              {
                q.correctAnswer
              }
            </p>

          </div>

        )
      )}

    </div>
  );
};

export default Result;