const express =
  require("express");

const router =
  express.Router();

const protect =
  require(
    "../middleware/authMiddleware"
  );

const {
  createQuiz,
  getQuizzes,
  getQuizById,
  updateQuiz,
  deleteQuiz
} = require(
  "../controllers/quizController"
);

router
  .route("/")
  .get(getQuizzes)
  .post(
    protect,
    createQuiz
  );

router
  .route("/:id")
  .get(getQuizById)
  .put(
    protect,
    updateQuiz
  )
  .delete(
    protect,
    deleteQuiz
  );

module.exports =
  router;