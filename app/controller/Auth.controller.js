const Usersmodel = require("../model/Auth.model");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const cloudinary = require("../utils/clodinary.config");
const crypto = require("crypto");
const sendmail = require("../utils/Sendmail");
class Authcontroller {
  //<========register============>//
  async register(req, res) {
    try {
      const { name, email, password } = req.body;
      //console.log(req.body)
      //filed required
      if (!name || !email || !password) {
        return res.status(400).json({
          status: false,
          message: "All fields are required",
        });
      }
      //dublicate email finding
      const existemail = await Usersmodel.findOne({ email });
      if (existemail) {
        return res.status(400).json({
          status: false,
          message: "Email alredy exist",
        });
      }
      //file uplod to cloudinery
      let image_url = "";
      let public_id = "";
      if (req.file) {
        const result = await cloudinary.uploader.upload(req.file.path, {
          folder: "Assigment-1",
        });
        ((image_url = result.secure_url), (public_id = result.secure_url));
      }
      // password hasging
      const salt = await bcrypt.genSalt(10);
      const hasging = await bcrypt.hash(password, salt);
      //genarate token
      const token = crypto.randomBytes(32).toString("hex");
      //create users
      const users = await new Usersmodel({
        name,
        email,
        password: hasging,
        image: image_url,
        public_Id: public_id,
        verificationToken: token,
      });
      await users.save();
      sendmail(users, token);
      return res.status(200).json({
        status: true,
        data: users,
        message: "Registration successfully A verify link send to your email",
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        status: false,
        message: "Internel server error",
      });
    }
  }
  //verify
  async verification(req, res) {
    try {
      const { token } = req.query;
      //find users by token
      const users = await Usersmodel.findOne({ verificationToken: token });
      if (!users) {
        return res.send("Invalid or expired token");
      }
      // update user
      users.is_verifyed = true;
      users.verificationToken = null;

      await users.save();
      return res.status(201).json({
        status: true,
        message: "Verification successfully",
      });
    } catch (error) {
      return res.status(500).json({
        status: false,
        message: "Internel server error",
      });
    }
  }
  //login
  async login(req, res) {
    try {
      const { email, password } = req.body;
      //check email existing
      const user = await Usersmodel.findOne({ email });
      if (!user) {
        return res.status(404).json({
          status: false,
          message: "user not found",
        });
      }
      // pass word matching
      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        return res.status(400).json({
          status: false,
          message: "Invilid credential or user not found",
        });
      }
      //token genarate
      const token = await jwt.sign(
        {
          id:user._id,
          name: user.name,
          email: user.email,
          password: user.password,
          image: user.image,
          role: user.role,
        },
        process.env.JWT_SECRET_KEY,
        {
          expiresIn: "1h",
        },
      );

      return res.status(200).json({
        status: true,
        message: "Login successfully",
        data: {
          name: user.name,
          email: user.email,
          image: user.image,
          role: user.role,
        },
        token,
      });
    } catch (error) {
      return res.status(500).json({
        status: false,
        message: "Internel server error",
      });
    }
  }
 //dashboard/profile

  async Dashboard(req, res) {
    try {
      const user = req.user;

      return res.status(201).json({
        status: true,
        message: "welcome to your dashboard",
        data: user
      });
    } catch (error) {
      return res.status(500).json({
        status: false,
        message: "Internel server error",
      });
    }
  }
  //update profile
  async updateProfile(req, res) {
    try {
      const userId = req.user.id;
      const { name, email } = req.body;
      //console.log("User", userId);
      //find user id
      const user = await Usersmodel.findById(userId);
      if (!user) {
        return res.status(400).json({
          status: false,
          message: "Unauthorize request",
        });
      }
      //image upload
      let image_url = user.image;
      let public_id = user.public_Id;
      if (req.file) {
        if (public_id) {
          await cloudinary.uploader.destroy(public_id);
        }
        const result = await cloudinary.uploader.upload(req.file.path);
        image_url = result.secure_url;
        public_id = result.public_id;
      }
      // update
      const data = await Usersmodel.findByIdAndUpdate(
        userId,
        {
          name: name || user.name,
          email: email || user.email,
          image: image_url,
          publicId: public_id,
        },
        { new: true },
      );
      return res.status(200).json({
        status: true,
        message: "profile update successfully",
        data: data,
      });
    } catch (error) {
      console.log(error);
      return res.status(500).json({
        status: true,
        message: "internel server error",
      });
    }
  }
}

module.exports = new Authcontroller();
