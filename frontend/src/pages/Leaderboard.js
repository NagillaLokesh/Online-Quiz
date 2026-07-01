import {
  useEffect,
  useState
} from "react";

import API from "../api/axios";

const Leaderboard = () => {

  const [leaders,
    setLeaders] =
    useState([]);

  useEffect(() => {

    loadBoard();

  }, []);

  const loadBoard =
    async () => {

      const { data } =
        await API.get(
          "/results/leaderboard"
        );

      setLeaders(
        data
      );
    };

  return (
    <div className="quiz-card">

      <h1>
        Leaderboard
      </h1>

      {leaders.map(
        (
          leader,
          index
        ) => (

          <div
            key={
              leader._id
            }
          >

            <h3>
              #{index + 1}
              {" "}
              {
                leader.user
                  ?.name
              }
            </h3>

            <p>
              {
                leader.percentage
              }
              %
            </p>

          </div>

        )
      )}

    </div>
  );
};

export default Leaderboard;