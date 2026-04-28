const express = require("express");
const router = express.Router();

const answerController = require("../controller/Answer.controller");
const authcheck = require("../middleware/auth");

// f.	Users will be able to submit answers to their respective 
router.post(
  "/answer",
  authcheck,
  answerController.submitAnswer
);
//g.Search By Question with answer submitted by user with submit time based on user's time zone. 
router.get(
  "/answers/history",
  authcheck,
  answerController.getUserAnswers
);

module.exports = router;