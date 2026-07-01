import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../api/axios";

const EditQuiz = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [quiz, setQuiz] = useState({
    title: "",
    description: "",
    category: "GK",
    questions: []
  });

  useEffect(() => {
    loadQuiz();
  }, []);

  const loadQuiz = async () => {
    const { data } = await API.get(`/quizzes/${id}`);
    setQuiz(data);
  };

  const updateQuiz = async (e) => {
    e.preventDefault();

    const token =
      JSON.parse(localStorage.getItem("userInfo"))
        ?.token;

    await API.put(
      `/quizzes/${id}`,
      quiz,
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    alert("Quiz Updated");
    navigate("/quizzes");
  };

  return (
    <div className="quiz-card">
      <h2>Edit Quiz</h2>

      <form onSubmit={updateQuiz}>
        <input
          value={quiz.title}
          onChange={(e) =>
            setQuiz({
              ...quiz,
              title: e.target.value
            })
          }
        />

        <textarea
          value={quiz.description}
          onChange={(e) =>
            setQuiz({
              ...quiz,
              description: e.target.value
            })
          }
        />

        <button type="submit">
          Update Quiz
        </button>
      </form>
    </div>
  );
};

export default EditQuiz;