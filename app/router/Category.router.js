const express = require("express");
const router = express.Router();
const catgeorycontroller = require("../controller/Category.controller");
//create category
router.post("/create/category", catgeorycontroller.createCatgory);
//normal get category
router.get("/category", catgeorycontroller.getAllcategory);
// e.	List of questions for each category 
router.get("/category/:id/questions", catgeorycontroller.getCategoryQuestions);
//h .List of all categories along with total questions count of those category 
router.get(
  "/categories/with-count",catgeorycontroller.getCategoriesWithQuestionCount
);
module.exports = router;
