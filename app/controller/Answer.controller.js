const QuestionModel = require("../model/Question.model");
const AnswerModel = require("../model/Answer.model");
const mongoose = require('mongoose')
class AnswerController {
  async submitAnswer(req, res) {
    //f .Users will be able to submit answers to their respective questions. 
    try {
      const userId = req.user.id;
      const { questionId, answer } = req.body;

      //  validation
      if (!questionId || !answer) {
        return res.status(400).json({
          status: false,
          message: "questionId and answer required",
        });
      }
      const existing = await AnswerModel.findOne({
        userId,
        questionId,
      });

      if (existing) {
        return res.status(400).json({
          status: false,
          message: "You already submitted this answer",
        });
      }
      //  find question
      const question = await QuestionModel.findById(questionId);

      if (!question) {
        return res.status(404).json({
          status: false,
          message: "Question not found",
        });
      }

      //  check correct answer
      const isCorrect = question.correctAnswer === answer;

      // save answer
      const result = await AnswerModel.create({
        userId,
        questionId,
        answer,
        isCorrect,
        submittedAt: new Date(),
      });

      // response
      return res.status(201).json({
        status: true,
        message: "Answer submitted",
        data: {
          answerId: result._id,
          isCorrect,
        },
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        status: false,
        message: "Internal server error",
      });
    }
  }
  //g.	Search By Question with answer submitted by user with submit time based on user's time zone
  async getUserAnswers(req, res) {
    try {
      const userId = new mongoose.Types.ObjectId(req.user.id);
      const timezone = req.query.timezone || "Asia/Kolkata";

      const result = await AnswerModel.aggregate([
        //  match user
        {
          $match: {
            userId: userId,
          },
        },

        //  join with questions collection
        {
          $lookup: {
            from: "questions",
            localField: "questionId",
            foreignField: "_id",
            as: "question",
          },
        },

        // unwind question array
        {
          $unwind: "$question",
        },

        //  project final shape
        {
          $project: {
            _id: 1,
            answer: 1,
            isCorrect: 1,
            submittedAt: 1,

            question: "$question.questionText",
            options: "$question.options",
          },
        },
      ]);

      // 5 timezone formatting (JS side)
      const formatted = result.map((item) => {
        return {
          question: item.question,
          options: item.options,
          answer: item.answer,
          isCorrect: item.isCorrect,

          submittedAt: new Date(item.submittedAt).toLocaleString("en-US", {
            timeZone: timezone,
          }),
        };
      });

      return res.status(200).json({
        status: true,
        total: formatted.length,
        data: formatted,
      });

    } catch (error) {
      console.log(error);
      return res.status(500).json({
        status: false,
        message: "Internal server error",
      });
    }
  }
}

module.exports = new AnswerController();
