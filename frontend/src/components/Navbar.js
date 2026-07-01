import {
  Link
} from "react-router-dom";

import {
  useContext
} from "react";

import {
  AuthContext
} from "../context/AuthContext";

const Navbar = () => {

  const {
    user
  } =
    useContext(
      AuthContext
    );

  return (
    <nav className="navbar">

      <div className="logo">
        Quiz Ocean
      </div>

      <div className="nav-links">

        <Link to="/">
          Home
        </Link>

        {user ? (

          <Link
            to="/dashboard"
          >
            Dashboard
          </Link>

        ) : (

          <>
            <Link
              to="/login"
            >
              Login
            </Link>

            <Link
              to="/register"
            >
              Register
            </Link>
            <Link to="/quizzes">
                Quizzes
              </Link>

              <Link to="/create">
                Create Quiz
              </Link>
          </>
  
        )}

      </div>

    </nav>
  );
};

export default Navbar;