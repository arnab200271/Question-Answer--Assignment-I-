const QuestionModel = require("../model/Question.model");
const CategoryModel = require("../model/Category.model");

class QuestionController {
  async createQuestion(req, res) {
    try {
      const { questionText, options, correctAnswer, categoryIds } = req.body;

      //  Validation
      if (!questionText || !options || !correctAnswer || !categoryIds) {
        return res.status(400).json({
          status: false,
          message: "All fields are required",
        });
      }

      // options check
      if (!Array.isArray(options) || options.length < 2) {
        return res.status(400).json({
          status: false,
          message: "Options must be an array with minimum 2 values",
        });
      }

      //  correctAnswer must be inside options
      if (!options.includes(correctAnswer)) {
        return res.status(400).json({
          status: false,
          message: "Correct answer must be one of the options",
        });
      }

      //  category validation
      const categories = await CategoryModel.find({
        _id: { $in: categoryIds },
      });

      if (categories.length !== categoryIds.length) {
        return res.status(400).json({
          status: false,
          message: "Invalid category IDs",
        });
      }

      //  create question
      const question = await QuestionModel.create({
        questionText,
        options,
        correctAnswer,
        categoryIds,
      });

      //  response
      return res.status(201).json({
        status: true,
        message: "Question created successfully",
        data: question,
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

module.exports = new QuestionController();
