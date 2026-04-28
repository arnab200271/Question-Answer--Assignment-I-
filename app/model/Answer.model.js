const mongoose = require("mongoose");
const schema = mongoose.Schema
const answerSchema = new schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "user",
    },

    questionId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Question",
    },

    answer: String,

    isCorrect: Boolean,

    submittedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Answer", answerSchema);