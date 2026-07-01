import {
  useContext,
  useEffect,
  useState
} from "react";

import API from "../api/axios";

import {
  AuthContext
} from "../context/AuthContext";

import { Link } from "react-router-dom";

const Dashboard = () => {

  const {
    user,
    logout
  } =
    useContext(
      AuthContext
    );

  const [results,
    setResults] =
    useState([]);

  useEffect(() => {

    fetchResults();

  }, []);

  const fetchResults =
    async () => {

      const token =
        JSON.parse(
          localStorage.getItem(
            "userInfo"
          )
        )?.token;

      const { data } =
        await API.get(
          "/results/my",
          {
            headers: {
              Authorization:
                `Bearer ${token}`
            }
          }
        );

      setResults(
        data
      );
    };

  return (
    <div className="dashboard-card">

      <h1>
        Welcome
      </h1>

      <h2>
        {user?.name}
      </h2>

      <button
        onClick={
          logout
        }
      >
        Logout
      </button>

      <Link to="/create-quiz">
        <button>
          Create Quiz
        </button>
      </Link>

      <hr />

      <h2>
        Quiz History
      </h2>

      {results.map(
        (
          result
        ) => (

          <div
            key={
              result._id
            }
          >

            <p>
              {
                result.quiz
                  ?.title
              }
            </p>

            <p>
              Score:
              {" "}
              {
                result.score
              }
              /
              {
                result.totalQuestions
              }
            </p>

          </div>

        )
      )}

    </div>
  );
};

export default Dashboard;