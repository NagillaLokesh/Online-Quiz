import {
  useEffect,
  useState
} from "react";

import API from "../api/axios";

const AdminDashboard =
  () => {

    const [stats,
      setStats] =
      useState({});

    useEffect(() => {

      loadStats();

    }, []);

    const loadStats =
      async () => {

        const { data } =
          await API.get(
            "/admin/analytics"
          );

        setStats(
          data
        );
      };

    return (
      <div className="dashboard-card">

        <h1>
          Admin Analytics
        </h1>

        <h3>
          Total Quizzes:
          {" "}
          {
            stats.totalQuizzes
          }
        </h3>

        <h3>
          Total Attempts:
          {" "}
          {
            stats.totalAttempts
          }
        </h3>

        <h3>
          Average Score:
          {" "}
          {
            stats.averageScore
          }
          %
        </h3>

      </div>
    );
  };

export default
  AdminDashboard;