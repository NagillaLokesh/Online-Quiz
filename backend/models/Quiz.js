const mongoose = require("mongoose");

const questionSchema =
  new mongoose.Schema({
    question: {
      type: String,
      required: true
    },

    options: {
    type: [String],
    validate: {
      validator: function (value) {
        return value.length === 4;
      },
      message: "Each question must have exactly 4 options"
    },
    required: true
  },

    correctAnswer: {
      type: String,
      required: true
    }
  });

const quizSchema =
  new mongoose.Schema(
    {
      title: {
        type: String,
        required: true
      },

      description: {
        type: String,
        required: true
      },

      category: {
        type: String,
        enum: [
          "Science",
          "Math",
          "Programming",
          "GK",
          "History"
        ],
        default: "GK"
      },

      createdBy: {
        type:
          mongoose.Schema.Types.ObjectId,
        ref: "User"
      },

      questions: [
        questionSchema
      ]
    },
    {
      timestamps: true
    }
  );

module.exports =
  mongoose.model(
    "Quiz",
    quizSchema
  );