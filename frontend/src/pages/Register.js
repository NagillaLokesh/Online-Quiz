import {
  useState
} from "react";

import {
  useNavigate,
  Link
} from "react-router-dom";

import API from "../api/axios";

const Register = () => {

  const navigate =
    useNavigate();

  const [formData,
    setFormData] =
    useState({
      name: "",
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

        await API.post(
          "/auth/register",
          formData
        );

        alert(
          "Registration Successful"
        );

        navigate(
          "/login"
        );

      } catch (error) {

        alert(
          error.response?.data?.message ||
          "Registration Failed"
        );

      }

    };

  return (
    <div className="auth-card">

      <h2>
        Register
      </h2>

      <form
        onSubmit={
          handleSubmit
        }
      >

        <input
          type="text"
          name="name"
          placeholder="Name"
          onChange={
            handleChange
          }
          required
        />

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
          Register
        </button>

      </form>

      <p>

        Already registered?

        <Link
          to="/login"
        >
          Login
        </Link>

      </p>

    </div>
  );
};

export default Register;