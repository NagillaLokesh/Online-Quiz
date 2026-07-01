import {
  Link
} from "react-router-dom";

const Home = () => {
  return (
    <div className="home-card">

      <h1>
        🌊 Online Quiz Maker
      </h1>

      <p>
        Create and Take Interactive Quizzes
      </p>

      <div className="home-buttons">

        <Link to="/login">
          <button>
            Login
          </button>
        </Link>

        <Link to="/register">
          <button>
            Register
          </button>
        </Link>

      </div>

    </div>
  );
};

export default Home;