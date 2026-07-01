import {
  useState,
  useContext
} from "react";

import {
  useNavigate,
  Link
} from "react-router-dom";

import API from "../api/axios";

import {
  AuthContext
} from "../context/AuthContext";

const Login = () => {

  const navigate =
    useNavigate();

  const { login } =
    useContext(AuthContext);

  const [formData,
    setFormData] =
    useState({
      email: "",
      password: ""
    });

  const handleChange =
    (e) => {

      setFormData({
        ...formData,
        [e.target.name]:
          e.target.value
      });

    };

  const handleSubmit =
    async (e) => {

      e.preventDefault();

      try {

        const { data } =
          await API.post(
            "/auth/login",
            formData
          );

        login(data);

        navigate(
          "/dashboard"
        );

      } catch (error) {

        alert(
          error.response?.data?.message ||
          "Login Failed"
        );

      }

    };

  return (
    <div className="auth-card">

      <h2>
        Login
      </h2>

      <form
        onSubmit={
          handleSubmit
        }
      >

        <input
          type="email"
          name="email"
          placeholder="Email"
          onChange={
            handleChange
          }
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={
            handleChange
          }
          required
        />

        <button
          type="submit"
        >
          Login
        </button>

      </form>

      <p>

        Don't have account?

        <Link
          to="/register"
        >
          Register
        </Link>

      </p>

    </div>
  );
};

export default Login;