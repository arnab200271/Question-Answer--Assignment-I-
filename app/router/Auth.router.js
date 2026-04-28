const express = require("express");
const authController = require("../controller/Auth.controller");
const router = express.Router();
const upload = require("../utils/cloudinary.upload");
const authcheck = require("../middleware/auth");
//<======register=====>
router.post("/auth/register", upload.single("image"), authController.register);
//<==============Verification==========>
router.get("/auth/verify", authController.verification);
//<==============Login==========>
router.post("/auth/login", authController.login);
//<==============Student Dashboard==========>
router.get("/profile", authcheck, authController.Dashboard);
//<=================Profile Update=============>
router.patch("/profile-update", authcheck, authController.updateProfile);
module.exports = router;
