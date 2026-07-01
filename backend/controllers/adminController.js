const Quiz =
  require("../models/Quiz");

const Result =
  require("../models/Result");

exports.analytics =
  async (
    req,
    res
  ) => {

    try {

      const totalQuizzes =
        await Quiz.countDocuments();

      const totalAttempts =
        await Result.countDocuments();

      const avgScore =
        await Result.aggregate([
          {
            $group: {
              _id: null,
              average: {
                $avg:
                  "$percentage"
              }
            }
          }
        ]);

      res.json({
        totalQuizzes,
        totalAttempts,
        averageScore:
          avgScore[0]
            ?.average || 0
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