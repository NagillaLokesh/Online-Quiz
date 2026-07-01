const Result =
  require("../models/Result");

exports.saveResult =
  async (
    req,
    res
  ) => {

    try {

      const result =
        await Result.create({
          user:
            req.user._id,

          quiz:
            req.body.quizId,

          score:
            req.body.score,

          totalQuestions:
            req.body.totalQuestions,

          percentage:
            (
              req.body.score /
              req.body
                .totalQuestions
            ) * 100
        });

      res
        .status(201)
        .json(result);

    } catch (err) {

      res
        .status(500)
        .json({
          message:
            err.message
        });

    }
  };

exports.getLeaderboard =
  async (
    req,
    res
  ) => {

    try {

      const leaders =
        await Result.find()
          .populate(
            "user",
            "name"
          )
          .sort({
            percentage:
              -1
          })
          .limit(10);

      res.json(
        leaders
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

exports.getMyResults =
  async (
    req,
    res
  ) => {

    const results =
      await Result.find({
        user:
          req.user._id
      })
        .populate(
          "quiz",
          "title"
        );

    res.json(
      results
    );
  };