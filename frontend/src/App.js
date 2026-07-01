import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import { useContext } from "react";

import { AuthContext } from "./context/AuthContext";

import Navbar from "./components/Navbar";
import SeaBackground from "./components/SeaBackground";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import EditQuiz from "./pages/EditQuiz";
import Leaderboard from "./pages/Leaderboard";
import AdminDashboard from "./pages/AdminDashboard";

import CreateQuiz from "./pages/CreateQuiz";
import QuizList from "./pages/QuizList";
import QuizDetails from "./pages/QuizDetails";
import TakeQuiz from "./pages/TakeQuiz";
import Result from "./pages/Result";

import PrivateRoute from "./routes/PrivateRoute";

function App() {

  const { user } =
    useContext(AuthContext);

  return (
    <BrowserRouter>

      <SeaBackground>

        <Navbar />

        <Routes>

          <Route
            path="/"
            element={<Home />}
          />

          <Route
            path="/login"
            element={<Login />}
          />

          <Route
            path="/register"
            element={<Register />}
          />

          <Route
            path="/dashboard"
            element={
              <PrivateRoute user={user}>
                <Dashboard />
              </PrivateRoute>
            }
          />
          <Route
            path="/quizzes"
            element={<QuizList />}
          />
          <Route
            path="/create-quiz"
            element={<CreateQuiz />}
          />

          <Route
            path="/quiz/:id"
            element={<QuizDetails />}
          />

          <Route
            path="/edit/:id"
            element={<EditQuiz />}
          />

          <Route
            path="/leaderboard"
            element={<Leaderboard />}
          />

          <Route
            path="/admin"
            element={<AdminDashboard />}
          />
        <Route
            path="/take/:id"
            element={<TakeQuiz />}
          />

          <Route
            path="/create"
            element={
              <PrivateRoute user={user}>
                <CreateQuiz />
              </PrivateRoute>
            }
          />
          <Route
            path="/result"
            element={<Result />}
          />

        </Routes>

      </SeaBackground>

    </BrowserRouter>
  );
}

export default App;