const Quiz =
  require("../models/Quiz");

exports.createQuiz =
  async (
    req,
    res
  ) => {

    try {

      const quiz =
        await Quiz.create({
          title:
            req.body.title,

          description:
            req.body.description,

          category:
            req.body.category,

          questions:
            req.body.questions,

          createdBy:
            req.user._id
        });

      res
        .status(201)
        .json(quiz);

    } catch (err) {

      res
        .status(500)
        .json({
          message:
            err.message
        });

    }
  };

exports.getQuizzes =
  async (
    req,
    res
  ) => {

    try {

      const page =
        Number(
          req.query.page
        ) || 1;

      const limit = 5;

      const keyword =
        req.query.search
          ? {
              title: {
                $regex:
                  req.query.search,
                $options: "i"
              }
            }
          : {};

      const category =
        req.query.category
          ? {
              category:
                req.query.category
            }
          : {};

      const count =
        await Quiz.countDocuments(
          {
            ...keyword,
            ...category
          }
        );

      const quizzes =
        await Quiz.find({
          ...keyword,
          ...category
        })
          .populate(
            "createdBy",
            "name"
          )
          .skip(
            limit *
              (page - 1)
          )
          .limit(limit);

      res.json({
        quizzes,
        page,
        pages:
          Math.ceil(
            count / limit
          )
      });

    } catch (err) {

      res
        .status(500)
        .json({
          message:
            err.message
        });

    }
  };

exports.getQuizById =
  async (
    req,
    res
  ) => {

    try {

      const quiz =
        await Quiz.findById(
          req.params.id
        );

      if (!quiz) {
        return res
          .status(404)
          .json({
            message:
              "Quiz Not Found"
          });
      }

      res.json(
        quiz
      );

    } catch (err) {

      res
        .status(500)
        .json({
          message:
            err.message
        });

    }
  };

exports.updateQuiz =
  async (
    req,
    res
  ) => {

    try {

      const quiz =
        await Quiz.findById(
          req.params.id
        );

      if (!quiz) {
        return res
          .status(404)
          .json({
            message:
              "Quiz Not Found"
          });
      }

      quiz.title =
        req.body.title ||
        quiz.title;

      quiz.description =
        req.body.description ||
        quiz.description;

      quiz.category =
        req.body.category ||
        quiz.category;

      quiz.questions =
        req.body.questions ||
        quiz.questions;

      const updated =
        await quiz.save();

      res.json(
        updated
      );

    } catch (err) {

      res
        .status(500)
        .json({
          message:
            err.message
        });

    }
  };

exports.deleteQuiz =
  async (
    req,
    res
  ) => {

    try {

      const quiz =
        await Quiz.findById(
          req.params.id
        );

      if (!quiz) {
        return res
          .status(404)
          .json({
            message:
              "Quiz Not Found"
          });
      }

      await quiz.deleteOne();

      res.json({
        message:
          "Quiz Deleted"
      });

    } catch (err) {

      res
        .status(500)
        .json({
          message:
            err.message
        });

    }
  };