const express = require("express");
const router = express.Router();
const questionController = require("../controller/Question.controller");
//create question
router.post("/create/question", questionController.createQuestion);

module.exports = router;