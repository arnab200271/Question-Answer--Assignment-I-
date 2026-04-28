const Categorymodel = require("../model/Category.model");
const QuestionModel = require("../model/Question.model");
const mongoose = require("mongoose");
class Categorycontroller {
    //create category
  async createCatgory(req, res) {
    try {
      const { name, description } = req.body;
      if (!name) {
        return res.status(400).json({
          status: false,
          message: "All fields are required",
        });
      }

      //name cheking
      const existingCategory = await Categorymodel.findOne({ name });
      if (existingCategory) {
        return res.status(400).json({
          status: false,
          message: "Category alredy exist",
        });
      }

      //create category
      const data = await Categorymodel.create({
        name,
        description,
      });
      return res.status(201).json({
        status: true,
        data: data,
        message: "Category Create",
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        status: false,
        message: "Internel server error",
      });
    }
  }
  //get all category
  async getAllcategory(req, res) {
    try {
      const category = await Categorymodel.find();
      return res.status(201).json({
        status: true,
        data: category,
        message: "Category found succcessfully",
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        status: false,
        message: "Internel server error",
      });
    }
  }
  // e.	List of questions for each category
  async getCategoryQuestions(req, res) {
    try {
      const { id } = req.params;

      // 1. check category exists
      const category = await Categorymodel.findById(id);

      if (!category) {
        return res.status(404).json({
          status: false,
          message: "Category not found",
        });
      }

      //  find questions by categoryId (Hide correctAnswer)
      const questions = await QuestionModel.find(
        { categoryIds: id },
        { correctAnswer: 0 },
      );

      // 3. response
      return res.status(200).json({
        status: true,
        category: category.name,
        totalQuestions: questions.length,
        data: questions,
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        status: false,
        message: "Internal server error",
      });
    }
  }
  //h.	List of all categories along with total questions count of those category 
  async getCategoriesWithQuestionCount(req, res) {
    try {
      const result = await Categorymodel.aggregate([
        //  join with questions
        {
          $lookup: {
            from: "questions",
            localField: "_id",
            foreignField: "categoryIds",
            as: "questions",
          },
        },

        //  count questions
        {
          $project: {
            _id: 1,
            name: 1,
            totalQuestions: { $size: "$questions" },
          },
        },
      ]);

      return res.status(200).json({
        status: true,
        data: result,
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

module.exports = new Categorycontroller();
